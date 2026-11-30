# Submission retention and deletion

Ali Emre Özen owns deletion requests and newsletter withdrawals. Use the contact inbox listed on the Privacy page. Verify the requester's control of the address, narrow the request to the right records, stop newsletter sending immediately on withdrawal, and tell the requester the outcome. Acknowledge and handle requests promptly. The usual response deadline is one month. [European Data Protection Board guidance](https://www.edpb.europa.eu/sme/find-practical-info/faq_en)

| Record | Operating rule |
| --- | --- |
| Routine contact, including inbox and sent copies | Mark the case resolved when the enquiry closes. Delete it 90 days later. Delivery of a notification does not resolve a case. |
| Visitor practice report | Review within 90 days of receipt. Delete the raw report after review or at the deadline. Retain only a practice-level outcome and review date without identifying the reporter. An unreviewed submission cannot establish English-language evidence. |
| Newsletter | Keep the active address while subscribed. Remove it from the active list on withdrawal. Keep a restricted suppression digest to prevent accidental resubscription. A verified new request for subscription can clear that hold. |
| Backups of private data | Expire every copy at 30 days, measured from snapshot creation. Reapply current decisions to a quarantined restore before reading from it, starting workers or using mailing lists. |

## Operator procedure

Run the tools as the private submission data owner. Supply the actual storage directory and a separately protected decisions journal. The journal holds case IDs, one-way email digests and timestamps. Treat those as personal data. Back up the current journal separately from the submission snapshots and never replace it with an older copy during a restore. Restrict both directories to the operator. Never put the journal, submission stores or backups under the public web root.

1. Quiesce API writes, retry workers, confirmation import and any newsletter sending. Account for in-flight delivery and wait for processes to finish. Keep private directories on a local filesystem. For a request that arrives during maintenance, hold any manual or provider mailing until the withdrawal is applied.
2. Set up the journal once with `python privacy_operator.py --data "$data_dir" --journal "$journal" init`. If an existing journal is missing during recovery, recover the current protected copy. The remaining commands refuse to initialize a substitute.
3. Start with `python privacy_operator.py --data "$data_dir" --journal "$journal" plan`. The tool prints counts. Use a private, read-only inspection of the submission store to identify the exact case ID. Confirm ownership before acting. An email address is entered at a hidden prompt.
4. Use the action below with the same two path options. Each action writes a durable decision and applies it. A failed run leaves the decision available for retry. Keep the store offline until `apply` succeeds and a following `plan` reports zero due records. Run due expiry daily and mark resolved and reviewed cases promptly.

| Action | Use |
| --- | --- |
| `resolve CASE_ID` | Start the 90-day clock for a closed contact enquiry. Review older enquiries individually at first adoption. |
| `review REPORT_ID` | After human review, store any non-identifying practice-level finding and review date separately, then remove the raw submission. The tool never promotes a listing. |
| `unsubscribe` | Immediately remove the verified address from the active newsletter list and suppress repeat signup or notification. |
| `erase` | Delete the requester's matching contact and newsletter records existing at the time of the request. Prior subscriptions get a suppression record. Unrelated or later contact enquiries survive replay. |
| `erase-id CASE_ID` | Remove an additional individually matched record, for example a contact made by another person that includes the requester. Verify the record manually. For newsletter withdrawal, use the address action so the list and older address-only copies are covered. |
| `permit` | After separately verified fresh consent, lift the newsletter hold. The requester can submit a new signup. Releasing a hold never reimports the deleted address. |
| `apply` | Enforce recorded decisions and age limits in the active store or an isolated restored copy. |

A rejected database commit leaves both original logs and their indexes intact. The canonical deletion saves the affected IDs in the same transaction. If file replacement or the SQLite checkpoint is interrupted afterward, the tool reports that the database committed and retains the IDs so a retry can finish without the erased personal fields. A follow-up plan must also show zero pending projection IDs.

The operator covers SQLite payloads, subjects, bodies, reply-to fields, both compatibility logs, their derived lookup indexes and outstanding notification data. Deletion preserves anonymous attempt counts used for rate limiting. Close and review actions depend on the operator recording the actual event. For a legacy button confirmation with only practice and calendar date, the 90-day rule handles the raw projection. Earlier review of a legacy record can use the existing locked confirmation import, which projects only the practice, date and button source. A button confirmation has no reporter email. Never assign it to someone by guesswork.

Ali must also remove matched inbox, sent, trash, exported-list and mail-provider copies when applicable, and review unstructured text and any private legacy archives. Check the current mailing list and suppression records before the next send. Document completion without keeping the original message. Keep a case or erasure receipt only while it is needed to finish the request and safely replay deletion across the backup window. During periodic journal review, retire obsolete case decisions only after verifying all restorable copies and the live store are clean. Keep any still-needed newsletter suppression.

## Backup expiry and recovery

For private local archives managed using UTC names such as `esv-submissions-20261130T120000Z.tar.gz`, run `python privacy_operator.py expire-backups "$private_archives"` to list the count due. Add `--apply` to expire precisely the managed archives aged at least 30 days. The timestamp in the name must be the original creation instant. The tool leaves independent backups and other filenames alone. Set and verify the same 30-day expiry on provider backups, replicas, versions, trash and legacy archives before enabling this policy in production. An online database backup must use SQLite's backup interface.

Restore an eligible snapshot to an isolated private directory while service and outbound delivery are paused. Use the current journal from outside the snapshot. Run `apply` and then `plan`. Check the remaining active subscribers and the deleted records against the original request. Repeat the equivalent mailbox or provider actions on any restored external copy. Reopen only after these checks pass. If code rollback is needed, keep private data offline or keep the suppression-aware submission code. Reverting code must never resurrect erased records or reactivate withdrawn subscribers.
