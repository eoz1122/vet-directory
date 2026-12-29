import csv
import json
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
CATALOG = Path("web-app/src/data/vets.json")
MANIFEST = Path("api/valid_vet_ids.json")
RETIRED_IDS = {"Frankfurt-95", "Frankfurt-127", "Frankfurt-129", "Hamburg-101", "Munich-Tiermed-Tierschutz"}
NAMES = {"Flynn Family Medicine", "Tierhotel Rhein-Main", "Tiermedizinische GmbH - Tierschutz München",
         "ProPferd Hamburg Pferdeosteopathie & mobiler Reitunterricht", "Deutsche Gesellschaft für Mauersegler e. V."}


def test_removed_businesses_are_absent_from_catalogue_and_confirmation_ids():
    rows = json.loads((ROOT / CATALOG).read_text())
    assert not {row["id"] for row in rows} & RETIRED_IDS
    assert not {row["practice_name"] for row in rows} & NAMES
    assert not set(json.loads((ROOT / MANIFEST).read_text())) & RETIRED_IDS


@pytest.mark.parametrize("legacy", [False, True], ids=["main-import", "frankfurt-import"])
def test_import_excludes_old_identities_before_matching_or_allocating_ids(tmp_path, legacy):
    seed = {"id": "Frankfurt-126", "practice_name": "Existing vet",
            "contact": {}, "verification": {"english_signals": []}}
    catalog = tmp_path / CATALOG
    catalog.parent.mkdir(parents=True)
    catalog.write_text(json.dumps([seed]))
    candidates = [
        {"name": "FLYNN Family-Medicine"},
        {"name": "Tierhotel Rhein Main"},
        {"name": "Renamed business", "website": "https://www.flynnsmedical.com/contact"},
        {"name": "Boarding kennels", "google_maps": "https://www.google.com/maps/search/?api=1&query_place_id=ChIJD5VI_PpyvUcRKBT7j3sZ4nA"},
        {"name": "ProPferd Hamburg"},
        {"name": "Renamed horse business", "website": "https://propferdhamburg.com/leistungen-preise/"},
        {"name": "Tiermedizinische GmbH - Tierschutz München"},
        {"name": "Shelter department", "google_maps": "https://www.google.com/maps/search/?query_place_id=ChIJiUEGp7AKnkcROHd4xpuiGaE"},
        {"name": "Mauerseglerklinik Frankfurt"},
        {"name": "Renamed wildlife rescue", "website": "https://apus-apus.com/"},
        {"name": "Rescue centre", "google_maps": "https://www.google.com/maps/search/?query_place_id=ChIJxXw-ezQKvUcR8UwBhjNRM1U"},
        {"name": "Frankfurt neighbourhood vet"},
        {"name": "Another Frankfurt vet"},
    ]
    for held in json.loads((ROOT / "data/held_practices.json").read_text()):
        candidates.append({"name": held["practice_name"]})
    if legacy:
        script = "scripts/legacy/process_frankfurt_csvs.py"
        with (tmp_path / "frankfurt.csv").open("w", newline="") as out:
            writer = csv.writer(out)
            writer.writerow(["hfpxzc href", "qBF1Pd"] + [""] * 11 + ["lcr4fd href", "review", "extra link"])
            for row in candidates:
                writer.writerow([row.get("google_maps", ""), row["name"], "", "", "Veterinarian", "",
                                 "Clinic 1, Frankfurt", "", "", "", "", "", "", row.get("website", ""), "English",
                                 "https://flynnsmedical.com/" if row["name"] == "Another Frankfurt vet" else ""])
        (tmp_path / "frankfurt2.csv").touch()
    else:
        script = "scripts/ingestion/ingest_vets.py"
        csv_file = tmp_path / "data/input/reimport.csv"
        csv_file.parent.mkdir(parents=True)
        with csv_file.open("w", newline="") as out:
            writer = csv.DictWriter(out, fieldnames=["id", "name", "city_hint", "website", "google_maps"])
            writer.writeheader()
            writer.writerows(dict(row, city_hint="Frankfurt") for row in candidates)
            writer.writerow({"id": "Frankfurt-127", "name": "Renamed record", "city_hint": "Landstuhl"})

    subprocess.run([sys.executable, str(ROOT / script)], cwd=tmp_path, check=True)
    rows = json.loads(catalog.read_text())
    assert rows[0] == seed
    assert [(row["id"], row["practice_name"]) for row in rows[1:]] == [
        ("Frankfurt-128", "Frankfurt neighbourhood vet"), ("Frankfurt-130", "Another Frankfurt vet")]


def test_no_excluded_identity_can_ship_even_after_a_direct_catalogue_restore():
    sys.path.insert(0, str(ROOT / "scripts"))
    try:
        from directory_exclusions import is_excluded
    finally:
        sys.path.pop(0)
    rows = json.loads((ROOT / CATALOG).read_text())
    for row in rows:
        contact = row.get("contact") or {}
        assert not is_excluded(listing_id=row["id"], name=row["practice_name"],
                               website=contact.get("website"), google_maps=contact.get("google_maps")), row["id"]


@pytest.mark.parametrize("filename", ["frankfurt_vet_audit.json", "missing_urls_audit.json"])
def test_removed_businesses_are_absent_from_source_review_lists(filename):
    rows = json.loads((ROOT / CATALOG.parent / filename).read_text())
    assert not {row["practice_name"] for row in rows} & NAMES


@pytest.mark.parametrize(("script", "infile"), [
    ("process_hamburg_csv.py", "hamburg english speaking.csv"),
    ("process_hamburg_new.py", "hamburg.csv"),
    ("process_review_csv.py", "english speaking search.csv"),
])
def test_other_city_imports_cannot_relabel_excluded_businesses(tmp_path, script, infile):
    catalog = tmp_path / CATALOG
    catalog.parent.mkdir(parents=True)
    catalog.write_text("[]")
    candidates = [
        {"practice_name": "Flynn Family Medicine"},
        {"practice_name": "Renamed hotel", "contact": {"website": "https://tierhotel-rhein-main.de/"}},
        {"practice_name": "Eligible local practice"},
    ]
    with (tmp_path / infile).open("w", newline="") as out:
        writer = csv.writer(out)
        writer.writerow(["hfpxzc href", "qBF1Pd"] + [""] * 11 + ["lcr4fd href", "", "Review"])
        for row in candidates:
            writer.writerow(["", row["practice_name"], "", "", "Veterinarian", "", "Clinic 1, Hamburg",
                             "", "", "", "", "", "", row.get("contact", {}).get("website", ""), "", "English spoken"])
    (tmp_path / "processed_berlin_potential.json").write_text(json.dumps(candidates))
    subprocess.run([sys.executable, str(ROOT / "scripts/legacy" / script)], cwd=tmp_path, check=True)
    assert [row["practice_name"] for row in json.loads(catalog.read_text())] == ["Eligible local practice"]


def test_import_fails_before_writing_if_the_input_catalogue_is_stale(tmp_path):
    catalog = tmp_path / CATALOG
    catalog.parent.mkdir(parents=True)
    original = '[{"id": "Frankfurt-129", "practice_name": "Old snapshot", "contact": {}}]'
    catalog.write_text(original)
    csv_file = tmp_path / "data/input/new.csv"
    csv_file.parent.mkdir(parents=True)
    csv_file.write_text("name,city_hint\nA legitimate practice,Berlin\n")
    result = subprocess.run([sys.executable, str(ROOT / "scripts/ingestion/ingest_vets.py")],
                            cwd=tmp_path, capture_output=True, text=True)
    assert result.returncode != 0
    assert "Frankfurt-129" in result.stderr
    assert catalog.read_text() == original


def test_temporary_holds_stay_out_of_public_data_and_imports():
    sys.path.insert(0, str(ROOT / "scripts"))
    try:
        from directory_exclusions import is_excluded_record, next_available_number
    finally:
        sys.path.pop(0)
    held = json.loads((ROOT / "data/held_practices.json").read_text())
    public = json.loads((ROOT / CATALOG).read_text())
    valid_ids = set(json.loads((ROOT / MANIFEST).read_text()))
    public_ids = {row["id"] for row in public}
    held_ids = {row["id"] for row in held}
    assert len(held_ids) == len(held)
    assert held_ids.isdisjoint(public_ids | valid_ids)
    assert "Frankfurt-55" in held_ids
    assert "Frankfurt-69" in held_ids
    assert not any(is_excluded_record(row) for row in public)
    for row in held:
        assert is_excluded_record({"id": row["id"]})
        assert is_excluded_record(dict(row, id="New-import-id", contact={}))
        assert is_excluded_record({"practice_name": row["practice_name"]})
        assert is_excluded_record(dict(row, id="New-import-id", address="Different street 872", contact={}))
        city, _, number = row["id"].rpartition("-")
        if number.isdecimal():
            assert next_available_number(city, int(number)) > int(number)
