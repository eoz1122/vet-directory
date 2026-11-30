# Submission acceptance and notification recovery

## Local implementation, not activated

The HTTP API commits validated submissions and pending notifications together in
`api/submissions.sqlite3`, using SQLite FULL synchronous transactions. The file
is private (0600) and ignored by Git. This introduces no third-party package or
network service. It must stay on the VPS's local filesystem, not an NFS share.

The SQLite store is authoritative for submissions accepted by this version.
Existing newsletter and confirmation JSONL records are not imported, replayed,
deleted or promoted into verified directory data. New newsletter and confirmation
records are also projected into the existing JSONL files under exclusive file
locks and fsync before the API reports success. `submission_id` is an additive
field that lets projection retries recognize their own previously written line.
The existing manual-review consumer tolerates this additional field.

Contact records preserve all sanitized form fields, including practice-owner
details, even during an SMTP outage. Successful responses mean saved/received,
not necessarily email-delivered. A storage or projection failure returns a generic
503 and sends no email. The canonical record may already exist after a projection
failure; subsequent request/worker retries finish it without creating a second
record. An incomplete legacy JSONL tail requires manual repair; it is not deleted.

## Delivery controls

Confirmation mail is off by default for incoming requests and the retry worker.
Set `CONFIRMATION_EMAILS_ENABLED` to `1`, `true`, `yes` or `on` to enable it.
The setting ignores case and surrounding whitespace. A missing, blank or
unrecognised value keeps confirmation mail off.

- Public contact/newsletter attempts share `MAX_PUBLIC_EMAILS_PER_HOUR` (default 10).
- Confirmations use `MAX_CONFIRMATION_EMAILS_PER_HOUR` (default 5).
- Budgets count attempts, including failed attempts, before SMTP is called.
- Obsolete attempt receipts older than 24 hours are pruned transactionally in
  batches of at most 1,000 during claims, preserving the current hourly budget.
- SQLite leases prevent concurrent Gunicorn/worker delivery of the same record.
- SMTP is outside the database transaction, so slow mail does not block new saves.
- Retry delays are 60, 120, 240 and 480 seconds, with at most five SMTP attempts.
- Failed JSONL projection attempts are deferred for ten minutes. Due work is
  ordered by its next-attempt timestamp so broken projections cannot permanently
  starve later healthy notifications. Projection failures consume no SMTP budget.
- A crashed worker's lease becomes available after at least 120 seconds.
- After five failures the record remains `failed` for human investigation.
- At most 500 pending/leased submissions are admitted at once. Existing retries
  still work at capacity, but new submissions receive 503 without an email send.
- Confirmation retries obey `CONFIRMATION_EMAILS_ENABLED`; never enable it merely
  to empty the queue. While disabled, new and previously pending confirmation
  notifications become `suppressed`, without deleting their evidence or consuming
  delivery capacity. Expired leases can be suppressed, but active leases are not
  stolen. JSONL projection repair remains possible without sending email.
  Re-enabling mail does not replay these suppressed notifications.
  Existing honeypot, validation, Origin and HTTP rate limits
  remain unchanged. No confirmation automatically changes listing verification.
- Contacts deduplicate identical sanitized payloads within a UTC hour;
  newsletters deduplicate by normalized email; confirmations by practice/UTC day.
- Legacy duplicate newsletter/confirmation records are not notified again.
- Exactly-once SMTP is not possible: a crash after remote acceptance but before
  saving the receipt can cause one retry. Submission storage is still deduplicated.

The CLI prints status counts only and never prints emails or message bodies:

```sh
cd /home/englishspeaking/englishspeakinggermany.online/api
venv/bin/flask --app main retry-notifications --limit 10
venv/bin/flask --app main retry-notifications --dry-run
```

The limit must be 1-100. Dry-run prints counts without projecting records or
attempting email. Do not run delivery against production while testing locally.

## Future deployment checklist

1. Obtain deployment approval and back up the API environment and existing private
   JSONL logs. Record the deployed commit and current confirmation kill switch.
2. Deploy the reviewed code. Allow the old notification budget's one-hour window
   to expire before serving new writes, or retain a write-endpoint maintenance
   gate during the transition. Old JSONL delivery-budget receipts are not migrated
   into SQLite, so an immediate cutover otherwise resets the hourly counters.
3. Verify that `englishspeaking` can create the private database and journal under
   the existing API `ReadWritePaths`. Do not make that directory public or add it
   to the static release. The existing Nginx private API-path denial must remain.
4. Install the reviewed `vet-notifications.service` and `.timer` into systemd,
   reload units and enable the timer only after approval. These files reuse the
   API environment and do not override the confirmation kill switch. No unit is
   installed, started or enabled by these local source changes or `deploy.sh`.
5. Verify the timer and aggregate pending/failed counts. Test delivery only with
   an explicitly approved synthetic submission, never replay historical users.
   Timer installation, a successful count-only dry-run and an approved synthetic
   delivery check are hard gates before declaring the production rollout complete.

Back up the SQLite database using SQLite's online backup API rather than copying
an open database without its journal. The database contains private contact data;
restrict backups and include it in access, deletion and retention procedures.
Deleting only a JSONL row is no longer sufficient to remove a person's data.

## M15: rebuildable JSONL duplicate index

The canonical submission/outbox database above is unchanged. Each compatibility
log now has two private sibling files: `<log>.lock` and `<log>.index.sqlite3`.
The lock is acquired before opening the log, then the existing data-file lock
is acquired. Never remove or replace the stable lock while any writer may run.
The SQLite index is derived from the current log, not a second authoritative
submission store. No existing records are imported into the canonical outbox.

Warm string-identity lookups use a SHA-256 key and indexed byte offset/length.
Every duplicate hit is checked against the actual JSONL line before returning
success. Keys and offsets are not anonymized data: keep the files and backups
private even though the index omits plaintext payloads. Log, lock, index and
SQLite journals use 0600. Symlinks and multi-link/nonregular files are refused;
an unsafe/unavailable index falls back to the locked log scan. An unsafe log or
lock fails closed. Static publishing rejects SQLite sidecars and JSONL locks.

The receipt includes identity-field definitions and the log's device, inode,
size, nanosecond modification time and change time. Unexpected appends, rewrites,
truncation or replacement invalidate it. First use/invalidation still requires
an O(N) scan under the lock, with 64 KiB buffered reads and batches of 1,000
index rows. Memory also includes the current parsed JSONL line. Warm lookups use
SQLite B-tree searches rather than decoding N records. Non-string identities
retain the original Python equality semantics through the safe full-scan path.

Writes retain partial-write handling and rollback on caught write/sync failure.
The log and parent directory are synced before the new receipt is committed.
If indexing then fails, the durable log still counts as saved; a later request
rebuilds the stale receipt rather than appending again. SQLite FULL transactions
keep index entries and state together. A process killed mid-line can still leave
an unterminated tail: subsequent writes fail closed for manual repair. This does
not claim that an arbitrary power failure or hostile local process is harmless.
The runtime directory must remain trusted, local and non-public; 0600 is not a
defense against another process with the same OS identity or administrator access.

Maintenance must acquire `submission_logs.projection_lock(log_path)` across log
replacement and new-file creation, or pause **all** writers, including retry
workers. Do not truncate/rename logs outside that protocol while requests run.
Restart all old API/retry workers onto the new version before using this stable
lock for maintenance. A healthy index rebuilds after replacement. Deduplication
is scoped to the active JSONL file, as before; archives are not silently searched
or replayed. The canonical store still owns accepted-submission deduplication.
Follow the approved [retention and deletion procedure](privacy-operations.md) for expiry, opt-outs and recovery. It runs as an offline operator action. Keep disk monitoring separate.

Corrupt/unknown-format indexes are not deleted automatically. They retain safe
scan fallback and a payload-free warning. For repair, pause writers, preserve a
private diagnostic copy if needed, remove only the explicitly identified derived
index and its SQLite journal files, and allow a rebuild. Never remove the log,
canonical database or active lock as part of that repair. A first-use scan may
need an approved maintenance window for very large legacy logs.

Local synthetic verification command, which accepts no record path and imports
neither Flask nor dotenv:

```sh
api/venv/bin/python api/benchmarks/benchmark_submission_logs.py --sizes 1000 50000 --repeats 5
api/venv/bin/python -m pytest api/tests deploy scripts/maintenance -q --tb=short
```

These checks use temporary synthetic records, mocked SMTP and no production data.
The benchmark deletes its temporary directory automatically. Timing is local
median wall time, not a production latency/throughput SLA.

### Importing confirmations for human review

From the repository root, preview a local JSONL fixture with
`python3 scripts/maintenance/sweep_confirmations.py --dry-run --input FILE`.
This runs the snapshot reader locally, validates the records against the local
catalog and exits before acknowledgement. A missing or unreadable file is an
error. The local input option requires `--dry-run`.

Remote maintenance uses a dedicated SSH key at `~/.ssh/esv-confirmations`
for the non-root `englishspeaking` service account. Before enabling the key,
an administrator must verify the server host key out of band and the operator
must have that verified key in their known-hosts file. Install the matching
helper and authorize the dedicated public key with this forced-command entry,
replacing `<DEDICATED_PUBLIC_KEY>` with the public key's encoded value.

```text
restrict,command="/usr/bin/timeout 90s /usr/bin/python3 -E -S -B -u /home/englishspeaking/englishspeakinggermany.online/api/confirmation_sweep.py --ssh" ssh-ed25519 <DEDICATED_PUBLIC_KEY> esv-confirmations
```

Use the key exclusively for this entry. The helper, its imported modules and
the key restriction need to be managed through a trusted administrative path.
The server must support restricted keys and permit the forced command for this
account. The key accepts only the exact requests `inspect` and `sweep`. Both
use the service account's existing access to the fixed confirmation queue.
Remote preview uses `python3 scripts/maintenance/sweep_confirmations.py --dry-run`.
After reviewing the preview, the same command without `--dry-run` imports known
records. For access rollback, pause remote imports and revoke the dedicated key.
Offline inspection remains available. [OpenSSH authorized key restrictions](https://man.openbsd.org/sshd.8#AUTHORIZED_KEYS_FILE_FORMAT)

The operator script and the API-side `confirmation_sweep.py` helper must use the
same protocol. The helper runs as `englishspeaking` against the existing private
confirmation projection. A writing session takes an exclusive, nonblocking
lock on the API directory for the duration of one batch. A second operator can
retry after the first session ends. The API and retry worker can append while
the operator updates the review catalog.

The operator saves each known practice's dated evidence and syncs the catalog
before returning its positions in that session's snapshot. The helper takes
the API writer's stable projection lock and checks the original file identity
and bytes. It atomically replaces the queue with the unacknowledged rows and
any later arrivals, then syncs the directory before confirming completion.
Unknown practice IDs stay queued. Dry runs read the snapshot and preview the
changes without creating locks on disk or writing either file.

The importer reports an empty queue only after a successful read of a zero-byte
file and a successful helper exit. A missing file, denied read or interrupted
snapshot stops the import before catalog review or acknowledgement. Check the
queue path and the service account’s access before retrying. Preserve the
existing queue while investigating.

If the connection or completion reply is lost, keep the saved review catalog
and retry from that checkout. The same practice and date produce one review
entry. After a rollback, pause sweeps until the matching client and helper are
available together. The older count-based importer can discard new arrivals.


## Rollback

For M15 alone, local pre-change head is
`958accb9e970d31b650140c13467b3b704e23c6f`, not a verified production release.
Pause all writers before restoring the prior projection modules. Preserve private
records, the stable lock and the canonical database. Older code ignores derived
indexes, so they can remain private; retain the new static-publication guard.
Do not replace logs while old workers are running. Resume only after testing
storage/idempotence and reviewing queued work. Record the actual deployed rollback
release during the separately approved rollout.

Stop/disable the retry timer first. Back up `submissions.sqlite3` using SQLite's
backup API and preserve the JSONL files. Restore the last working API code
(`31861644ad814bd7104f78d06d20202b6c7c44b6` is the local starting baseline).
Do not delete the database: pending contact records have no equivalent JSONL
copy, and reverting code does not deliver them. Review/reconcile pending records
privately before any later replay or re-enable. A rollback to old code also
restores the old reliability limitations; it is not the preferred recovery.
