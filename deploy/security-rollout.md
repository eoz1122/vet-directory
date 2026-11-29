# Security release gate

## Status and rollback baseline

Approved for operator rollout on 2026-11-09. The previous working
application commit is `e4dbb4726a05aa8f4f7e874e33d43a9c2cdb210e`.
Record successful activation only after the live gates below pass.

## One-time migration, after preview approval

1. Pause `esv-deploy.timer` and verify no deploy is running. Retain the current
   active Nginx configuration as a timestamped backup outside the public root.
2. On the VPS, prepare the approved checkout. Before any npm command,
   use the site-only Node 22.23.4 installation. Install
   `deploy/esv-node-runtime.conf` as the root-owned
   `/etc/systemd/system/esv-deploy.service.d/runtime.conf`, then run
   `systemctl daemon-reload`. Use the same PATH for manual build commands;
   do not change the global Node binary or other services. Confirm `node --version`
   resolves to v22.23.4 in that manual environment, then run the frontend tests,
   lint, production build and API tests. Install the matching Puppeteer browser
   if the build runtime requests it. Check the prerender and sitemap totals.
3. Run `api/venv/bin/python deploy/publish-static.py` from the repository root.
   Verify `public-site/index.html` and representative generated routes exist.
   Verify the public `esv-release-id.txt` identity is present too.
   This publishes build output only; it does not copy source or runtime logs.
4. As the operator, install `deploy/validate-public-root.py` as root-owned,
   non-deploy-user-writable `/usr/local/sbin/esv-validate-public-root` (mode 0755).
   Permit the deploy user to sudo only this helper, alongside the existing narrow
   `systemctl restart vet-api` permission. The helper runs `nginx -T`, validates
   the target TLS blocks and included locations, and never prints the config dump.
   Install the reviewed `web-app/nginx_site.conf` as the root-owned server config.
   Copy the approved committed `api/nginx_vet_api.conf` into root-owned
   `/etc/nginx/snippets/esv-api.conf` (mode 0644, not deploy-user-writable).
   Do not point Nginx at a mutable checkout file or copy unreviewed working-tree
   changes into the privileged control plane. Both the snippet and its parent
   directory must be operator-owned and non-writable by the deploy account.
   Confirm certificate paths and other local settings
   match the saved live configuration. Run `sudo nginx -t` before reloading.
5. Reload Nginx, run the validation helper, then verify the homepage, hashed assets,
   sitemap, `/api/health`, directory filters and consent controls.
   Check that the live `/esv-release-id.txt` equals the identity in `public-site`;
   this catches configuration edits that have not actually been reloaded.
   The deployment pipeline now publishes successfully before restarting `vet-api`.
6. Confirm GET and HEAD both return 404 for `/.git/config`, `/.env`,
   `/web-app/vets-database-internal.csv`, `/api/newsletter_subscribers.jsonl`,
   `/api/confirmations.jsonl`, source scripts and unknown API routes. Do not
   download or print private contents while checking.
7. Verify enforcing CSP and HSTS headers, inspect real CSP errors, and check
   Maps and allowed analytics without generating affiliate clicks or test mail.
   Check access logs for prior requests to exposed paths. Rotate credentials
   only if investigation establishes exposure, using the operator's secret store.
8. Record the deployed commit only after these checks. Resume the deploy timer.

## Rollback

Before each static switch the publisher retains `previous-public-site`. An
operator can select that release if a frontend
regression appears and the running API supports that frontend. Under the
existing deployment lock, use `python3 deploy/publish-static.py --restore-previous`
so delayed requests from the outgoing page can still load its bundles. Keep the
public-only document root and private-path blocks
in place. Do not roll back to serving the source checkout.

The publisher carries fingerprinted JavaScript and CSS at their original
URLs for at least 24 hours after their release leaves service. The next new
publication after the deadline omits expired bundles. Repeated releases do not
extend that deadline. A previously retained release keeps its original files.
Published bundles share hard links within the releases filesystem. Treat them as
read-only and publish a new build for a correction. Keep the matching
hidden asset-expiry record beside each retained release during maintenance and
remove it when removing that release. Old HTML and unversioned assets are
excluded from the carryover.

For the automated deploy path, the deploy lock protects a private checkpoint at
`.esv-deploy-recovery`. Before replacing serving files, the deploy checks the
current public identity and API health, records the last successful revision
and copies the service virtual environment. A missing or invalid success marker
blocks the switch until the operator identifies the known working revision. Allow
space for two additional copies of that environment during recovery. A failed restart or readiness check
reselects the retained frontend, restores the tracked API runtime and catalog,
reinstates the saved dependencies and restarts the service. Recovery checks
both the served static identity and the worker's startup identity. A legacy
worker without a release tag is checked for readiness after its restart.

For the first rollout, the protected deploy launcher must already be in use
before it switches the checkout. An older launcher cannot protect its own
upgrade.

A recovered candidate still counts as a failed deployment. If recovery itself
fails, keep the checkpoint and inspect the service error. The next locked
deployment resumes recovery before building. Install the matching poller
through the existing operator rollout so it can also resume a checkpoint when the remote
revision already equals the success marker. Preserve the submission database,
its sidecars, JSONL files, credentials and delivery state throughout. Releases
with incompatible database migrations require a separate migration plan.

For an Nginx syntax/configuration failure, restore the saved config,
run `nginx -t`, and reload only after validation. HSTS is cached by browsers;
reverting its header does not immediately remove an already cached policy.

## Operational boundaries

- IndexNow submission is disabled by default. Only the exact process environment
  value `ESV_SUBMIT_INDEXNOW=1` opts an approved deployment into submission after
  live checks pass. Unset, empty and other values skip it. Do not add the opt-in
  to the deployment service or timer as part of a no-indexing rollout. Set
  `ESV_SUBMIT_INDEXNOW=0` explicitly in an approved manual no-indexing invocation
  if the calling environment may contain a previous opt-in. IndexNow failure is
  non-fatal; build/publication/health failure still prevents success recording.
  Directly running `web-app/scripts/indexnow-submit.js` is a separate provider
  action and is not authorized by deployment approval alone.
- Nginx is the shared per-IP rate limiter; Flask's memory limiter is a second,
  worker-local layer. The audit candidate's canonical SQLite store transactionally
  coordinates notification budgets, deduplication and leases across workers.
  Compatibility JSONL projections use data-file and stable sidecar locks, with a
  rebuildable private SQLite index. Follow api/notification-reliability.md for
  budget transition and worker rollout; do not replay legacy receipts or remove
  active lock files. Do not treat Origin or honeypots as bot proof.
- Newsletter records remain admin-managed opt-ins, not verified mailbox ownership.
  No automatic campaigns or double-opt-in mail are introduced by this release.
- Release directories are intentionally retained for rollback. Monitor disk use;
  remove only explicitly identified superseded releases through maintenance.
- The minimatch override is limited to the lint toolchain and can be removed
  when typescript-eslint adopts the patched dependency upstream.

## Approved cutover design, awaiting live execution approval

On 29 November, Ali selected available forms with public notification emails
queued for at least one hour, rather than an hour of submission maintenance.
Confirmation emails and IndexNow remain disabled. The API changeover can briefly
make submissions unavailable; the existing static site stays available during
the build. Queue admission is bounded at 500 pending/leased records, not unlimited.
The following is an operator plan, not a script to run automatically.

### Freeze and prepare

1. Use only the exact reviewed release commit recorded in docs/AUDIT_BACKLOG.md.
   Exclude the separately owned, uncommitted article/affiliate work. Never deploy
   a dirty working directory or substitute a newer branch tip without review.
2. After final rollout approval, stop esv-deploy.timer and confirm no deployment
   is in flight before pushing/fetching that commit. Do not stop an active deploy
   mid-publication. Before staging anything, if the retry timer is loaded, run
   `systemctl stop vet-notifications.timer`; if its service is active, drain its
   current bounded batch and verify vet-notifications.service is inactive.
   Do not kill it mid-SMTP or proceed while it remains active. A not-found unit
   is acceptable on this first rollout, but an unknown/failed state requires
   investigation. Recheck both remain inactive before the old API is stopped
   and before T0 is recorded. Retain the current a1f9323 source, public release-h13yl4en,
   success marker, environment, private data and installed Nginx snippet/config.
   Recheck/refresh the verified private backup if any live data changed.
   Prepare root-owned0700 `/var/backups/esv/release-staging-20261129` from the
   pinned commit's five assets: api/nginx_vet_api.conf, the two
   deploy/esv-notification-hold files and the two deploy/esv-confirmation-disabled
   files. Verify
   their pinned checksums before installation. This staging step must not change
   the running API checkout, its environment or its dependencies.
3. Install the new reviewed API snippet as root-owned0644, using its pinned
   artifact checksum; do not change the already-matching site configuration or
   unrelated hosted sites. Run nginx -t and the public-root gate before reload.
   If validation fails, restore only the saved snippet and do not reload.

### Hold delivery without rejecting saved forms

Use the four non-secret committed policy assets, never edit or display SMTP credentials.
Install the environment file root-owned0600 and the drop-ins root-owned0644.
First assert these three exact destinations do not already exist (including
symlinks); if they exist, stop and reconcile rather than overwrite an unknown
operator configuration. Parent directories must be root-owned and not writable
by the application account. The paths below are the complete install targets:

```sh
set -eu
umask 077
test ! -e /etc/esv/notification-hold.env && test ! -L /etc/esv/notification-hold.env
test ! -e /etc/esv/confirmation-disabled.env && test ! -L /etc/esv/confirmation-disabled.env
test ! -e /etc/systemd/system/vet-api.service.d/99-esv-notification-hold.conf
test ! -L /etc/systemd/system/vet-api.service.d/99-esv-notification-hold.conf
test ! -e /etc/systemd/system/vet-notifications.service.d/99-esv-notification-hold.conf
test ! -L /etc/systemd/system/vet-notifications.service.d/99-esv-notification-hold.conf
test ! -e /etc/systemd/system/vet-api.service.d/zz-esv-confirmation-disabled.conf
test ! -L /etc/systemd/system/vet-api.service.d/zz-esv-confirmation-disabled.conf
test ! -e /etc/systemd/system/vet-notifications.service.d/zz-esv-confirmation-disabled.conf
test ! -L /etc/systemd/system/vet-notifications.service.d/zz-esv-confirmation-disabled.conf
# Create missing parent directories without altering existing directory modes.
mkdir -p /etc/esv /etc/systemd/system/vet-api.service.d /etc/systemd/system/vet-notifications.service.d
install -o root -g root -m 0600 /var/backups/esv/release-staging-20261129/esv-notification-hold.env /etc/esv/notification-hold.env
install -o root -g root -m 0644 /var/backups/esv/release-staging-20261129/esv-notification-hold.conf /etc/systemd/system/vet-api.service.d/99-esv-notification-hold.conf
install -o root -g root -m 0644 /var/backups/esv/release-staging-20261129/esv-notification-hold.conf /etc/systemd/system/vet-notifications.service.d/99-esv-notification-hold.conf
install -o root -g root -m 0600 /var/backups/esv/release-staging-20261129/esv-confirmation-disabled.env /etc/esv/confirmation-disabled.env
install -o root -g root -m 0644 /var/backups/esv/release-staging-20261129/esv-confirmation-disabled.conf /etc/systemd/system/vet-api.service.d/zz-esv-confirmation-disabled.conf
install -o root -g root -m 0644 /var/backups/esv/release-staging-20261129/esv-confirmation-disabled.conf /etc/systemd/system/vet-notifications.service.d/zz-esv-confirmation-disabled.conf
systemctl daemon-reload
```

Execute guarded commands only in a fail-fast operator shell, after pinned source
and destination checks. Verify installed checksums and loaded drop-in ordering.
The later EnvironmentFile sets MAX_PUBLIC_EMAILS_PER_HOUR=0 and
CONFIRMATION_EMAILS_ENABLED=false without clearing the original API .env.
The last required confirmation-disabled file is persistent and remains installed
after the temporary public hold is removed. EnvironmentFile assignments override Environment assignments, and later files
override earlier ones, per [systemd.exec](https://www.freedesktop.org/software/systemd/man/255/systemd.exec.html).
Stop if any later override changes either hold value. A missing hold file must
fail service startup; do not prefix its path with the optional-file '-' marker.

Stop/drain the old API before changing its checkout/dependencies. Record the UTC
time T0 only after all old API and retry workers have exited, so no old SMTP attempt can outlive
the start of the quiet window. Keep retry workers stopped. Stage all reviewed
API modules together, then invoke the reviewed deployment path as englishspeaking
with site-only Node22.23.4 and ESV_SUBMIT_INDEXNOW=0. Do not run the old VPS copy
of deploy.sh or build as root. Validate the exact source revision before running;
its fetch/reset must resolve to the same approved origin/main revision.

After the new API starts with the hold, valid forms commit records and compatible
JSONL projections. Public notification rows stay pending with zero SMTP attempts;
confirmation notifications stay suppressed. Count-only dry-run can initialize
the new private database and reports aggregate statuses, not delivery proof:

```sh
cd /home/englishspeaking/englishspeakinggermany.online/api
runuser -u englishspeaking -- env MAX_PUBLIC_EMAILS_PER_HOUR=0 CONFIRMATION_EMAILS_ENABLED=false venv/bin/flask --app main retry-notifications --dry-run
```

Confirm database/journal/projection/lock/index permissions, API health, live
release identity, private-path denials and the UI. Install the reviewed retry
unit/timer only under approved operator authority, but leave its timer disabled
while mail delivery is unapproved. Do not generate real submissions as smoke
tests without explicit synthetic-record scope and a designated recipient.

### Resume delivery and rollback

Do not remove the hold or enable retries merely because an hour has passed.
Require current UTC >= T0+3600, healthy storage, preserved budgets, an explicitly
approved synthetic recipient/delivery check, and separate mail-activation approval.
Then remove only the two exact hold drop-ins installed above, reload systemd and
check the resolved policy before restarting the API coherently. Do not remove the persistent confirmation-disabled policy
files/drop-ins. Keep confirmation emails disabled in the original environment too,
and preserve all deferred timestamps, attempts and suppression states.
The post-resume effective confirmation policy is false only when the required
persistent file is last and no final UnsetEnvironment removes its assignment.
Run this fail-closed metadata/non-secret-policy guard after daemon-reload and
before restart or retry activation; repeat it after restart. It rejects extra
later environment files rather than guessing which policy wins:

```sh
python3 - <<'PY'
from pathlib import Path
import re
import stat
import subprocess
policy = Path('/etc/esv/confirmation-disabled.env')
assert not policy.is_symlink()
info = policy.stat()
assert info.st_uid == 0 and stat.S_IMODE(info.st_mode) == 0o600
lines = [line for line in policy.read_text().splitlines()
         if line.strip() and not line.lstrip().startswith('#')]
assert lines == ['CONFIRMATION_EMAILS_ENABLED=false']
expected = [
    ('/home/englishspeaking/englishspeakinggermany.online/api/.env', 'no'),
    ('/etc/esv/confirmation-disabled.env', 'no'),
]
for unit in ['vet-api.service', 'vet-notifications.service']:
    def property_value(name):
        return subprocess.check_output(
            ['systemctl', 'show', unit, '--property=' + name, '--value'],
            text=True).strip()
    assert property_value('LoadState') == 'loaded'
    files = re.findall(r'(\S+) \(ignore_errors=(yes|no)\)', property_value('EnvironmentFiles'))
    assert files == expected
    assert not property_value('UnsetEnvironment')
    print(unit + ': required persistent confirmation-disable policy verified')
PY
```

If this guard fails, retain/restore the public hold and keep retry workers stopped;
do not restart onto an unverified configuration or enable notification delivery.
Do not clear the queue or force every next_attempt_at to zero. Only after both
units no longer reference it may the exact temporary hold environment file be
removed. Recheck effective policy before enabling the retry timer. Pending rows
may wait longer than the minimum quiet hour because their own retry timestamps
remain authoritative.

If the rollout fails, retain/restore the hold and leave automatic deployment and
retry timers stopped while investigating. Repoint only the public static symlink
to the saved public release and restore the prior approved API code if needed;
keep Nginx public-root isolation, the repaired log ownership and all new SQLite/
JSONL records. Never copy an old database over accepted new records or replay
historical confirmations. Stop on an unknown release identity or a failed restore
validation rather than resuming automation. Completion still requires live checks;
mail activation remains a distinct gate if no delivery test is authorized.
