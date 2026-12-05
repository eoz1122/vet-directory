"""Identities that must stay out of the veterinary practice catalogue."""
import json
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit

_registry = Path(__file__).resolve().parents[1] / "data/excluded_practices.json"
_entries = json.loads(_registry.read_text(encoding="utf-8"))


def _name_key(name):
    return "".join(char for char in name.casefold() if char.isalnum())


def _street_key(address):
    street = (address or "").split(",", 1)[0].casefold().replace("str.", "strasse")
    return _name_key(street)


def _held_site(name, address):
    name = _name_key(name or "")
    street = _street_key(address)
    if not street:
        return name in _held_names
    return (name, street) in _held_sites


def _host(url):
    try:
        parts = urlsplit(url if "://" in url else "//" + url)
        return (parts.hostname or "").removeprefix("www.").rstrip(".")
    except ValueError:
        return ""


_held = json.loads(_registry.with_name("held_practices.json").read_text(encoding="utf-8"))
_held_sites = {(_name_key(row["practice_name"]), _street_key(row["address"])) for row in _held}
_held_names = {name for name, _ in _held_sites}
_ids = {row["id"].casefold() for row in [*_entries, *_held]}
_names = {_name_key(name) for row in _entries for name in (row["name"], *row.get("aliases", []))}
_hosts = {row["website_host"] for row in _entries}
_places = {row["google_place_id"] for row in _entries}


def is_excluded(*, listing_id="", name="", address="", website="", google_maps=""):
    if (listing_id or "").strip().casefold() in _ids or _name_key(name or "") in _names:
        return True
    if _held_site(name, address) or _host(website or "") in _hosts:
        return True
    for url in (google_maps or "", website or ""):
        place_ids = re.findall(r"(?:!19s|!1s|[?&](?:query_place_id|place_id)=)([\w-]+)", unquote(url))
        if _places.intersection(place_ids):
            return True
    return False


def next_available_number(city, number):
    while f"{city}-{number}".casefold() in _ids:
        number += 1
    return number


def is_excluded_record(record):
    contact = record.get("contact") or {}
    return is_excluded(listing_id=record.get("id"), name=record.get("practice_name"),
                       address=record.get("address"), website=contact.get("website"), google_maps=contact.get("google_maps"))


def eligible_maps_rows(rows):
    """The two historical Maps CSV formats put the website in different columns."""
    header = rows[0] if rows else []
    website_columns = [header.index("lcr4fd href")] if "lcr4fd href" in header else [11, 12, 13]
    for row in rows:
        if len(row) < 2:
            continue
        addresses = [field for field in row[6:10] if any(char.isdigit() for char in field)]
        if any(is_excluded(name=row[1], address=address, google_maps=row[0]) for address in addresses or [""]):
            continue
        website = next((row[i] for i in website_columns
                        if i < len(row) and row[i].startswith(("http://", "https://"))), None)
        if not is_excluded(website=website):
            yield row, website


def validate_catalogue(records):
    for record in records:
        if is_excluded_record(record):
            raise ValueError(f"Excluded practice in catalogue: {record.get('id')} {record.get('practice_name')}")
