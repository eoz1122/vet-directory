import csv
import json
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
CATALOG = Path("web-app/src/data/vets.json")
MANIFEST = Path("api/valid_vet_ids.json")
RETIRED_IDS = {"Frankfurt-127", "Frankfurt-129"}
NAMES = {"Flynn Family Medicine", "Tierhotel Rhein-Main"}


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
        {"name": "Frankfurt neighbourhood vet"},
        {"name": "Another Frankfurt vet"},
    ]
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
