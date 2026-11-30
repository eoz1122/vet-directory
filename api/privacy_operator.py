"""Operate a quiesced submission store. Run with --help for available actions."""

import argparse
from contextlib import closing
from getpass import getpass
import json
from pathlib import Path
import sqlite3
import sys
import time

from privacy_maintenance import (
    PrivacyJournal,
    PrivacyRecoveryRequired,
    apply_policy,
    expire_backups,
    plan_policy,
    safe_file,
)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, help="offline API storage directory")
    parser.add_argument(
        "--journal", type=Path, help="current private decisions outside backup scope"
    )
    commands = parser.add_subparsers(dest="action", required=True)
    for action in ("init", "plan", "apply", "unsubscribe", "erase", "permit"):
        commands.add_parser(action)
    for action in ("resolve", "review", "erase-id"):
        commands.add_parser(action).add_argument("submission_id")
    expiry = commands.add_parser("expire-backups")
    expiry.add_argument("directory", type=Path)
    expiry.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    now = time.time()
    if args.action == "expire-backups":
        print(
            json.dumps(
                {
                    "expired_backups": expire_backups(
                        args.directory, now, apply=args.apply
                    )
                }
            )
        )
        return
    if args.journal is None:
        parser.error("--journal is required")
    if args.action == "init":
        if args.data and args.journal.resolve().is_relative_to(args.data.resolve()):
            parser.error("place the privacy journal outside the active data directory")
        PrivacyJournal.initialize(args.journal)
        print("Private decisions journal initialized.")
        return
    if args.data is None:
        parser.error("--data is required")
    journal = PrivacyJournal(args.journal)
    if args.action == "plan":
        print(json.dumps(plan_policy(args.data, journal, now)))
        return
    if args.action != "apply":
        if args.action in ("resolve", "review", "erase-id"):
            reference = args.submission_id
            db_path = args.data / "submissions.sqlite3"
            safe_file(db_path)
            with closing(
                sqlite3.connect(db_path.absolute().as_uri() + "?mode=ro", uri=True)
            ) as db:
                row = db.execute(
                    "SELECT kind FROM submissions WHERE id=?", (reference,)
                ).fetchone()
            kind = {"resolve": "contact", "review": "confirmation"}.get(args.action)
            if not row or (kind and row[0] != kind):
                raise ValueError("No matching submission for that action")
        else:
            reference = getpass("Verified email address: ")
        journal.record(args.action, reference, now)
    print(json.dumps(apply_policy(args.data, journal, now)))


if __name__ == "__main__":
    try:
        main()
    except PrivacyRecoveryRequired as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
    except (OSError, sqlite3.Error, ValueError, RuntimeError, EOFError) as error:
        print(
            f"Privacy operation incomplete ({type(error).__name__}). Check paths, storage and file formats. "
            "Keep writers and sending paused. Correct the cause and rerun apply.",
            file=sys.stderr,
        )
        sys.exit(1)
