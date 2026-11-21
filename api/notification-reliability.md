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

## Rollback

Stop/disable the retry timer first. Back up `submissions.sqlite3` using SQLite's
backup API and preserve the JSONL files. Restore the last working API code
(`31861644ad814bd7104f78d06d20202b6c7c44b6` is the local starting baseline).
Do not delete the database: pending contact records have no equivalent JSONL
copy, and reverting code does not deliver them. Review/reconcile pending records
privately before any later replay or re-enable. A rollback to old code also
restores the old reliability limitations; it is not the preferred recovery.
