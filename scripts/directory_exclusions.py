"""Identities that must stay out of the veterinary practice catalogue."""
import json
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit

_registry = Path(__file__).resolve().parents[1] / "data/excluded_practices.json"
_entries = json.loads(_registry.read_text(encoding="utf-8"))


def _name_key(name):
    return "".join(char for char in name.casefold() if char.isalnum())


def _host(url):
    try:
        parts = urlsplit(url if "://" in url else "//" + url)
        return (parts.hostname or "").removeprefix("www.").rstrip(".")
    except ValueError:
        return ""


_ids = {row["id"].casefold() for row in _entries}
_names = {_name_key(row["name"]) for row in _entries}
_hosts = {row["website_host"] for row in _entries}
_places = {row["google_place_id"] for row in _entries}


def is_excluded(*, listing_id="", name="", website="", google_maps=""):
    if (listing_id or "").strip().casefold() in _ids or _name_key(name or "") in _names:
        return True
    if _host(website or "") in _hosts:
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
