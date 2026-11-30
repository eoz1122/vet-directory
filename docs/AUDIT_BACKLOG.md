# Audit remediation backlog

Created and reconciled: 2026-11-23T01:41:00+01:00.
Last status update: 2026-11-29T18:02:13+01:00.

## Current live release - 2026-11-29T18:02:13+01:00

Ali approved the A3 local preview and authorized deployment with all delivery
holds unchanged. Exact `0881ad5894d3632fddd6c84da639a2b1e388bef7` is VPS source,
origin/main and successful deployment marker. Static `release-e3gyvqkc` has public
identity `b60d720b9fc54e85a81f175edc235638`. Rollback is A1/A2 source `9461ffd`
and retained `release-7cb2ap4a`, public identity `b49a12afc6bc4a2bb08634a71bbaf7da`.
The verified root-only online SQLite backup and rollout receipts are under
`/var/backups/esv/a3-release-0881ad5-20261129`; directory0700/files0600. Preserve
all newer submissions and notification controls on any UI rollback.

The VPS pipeline passed898 frontend tests/134 files, lint, TypeScript/Vite,
316 prerenders,153 sitemap URLs,176 API tests and81 deployment/maintenance tests.
No implementation bytes changed after Ali's approval; reuse the bounded A3
review/self-review evidence recorded below. Deployment used site-only Node22.23.4,
concurrency2 and explicit `ESV_SUBMIT_INDEXNOW=0`; the script confirmed it skipped
submission. API/catalog/policy/deployment code remains unchanged from A1/A2.

Live checks verify matching source/remote/marker/public identity, homepage/API/
sitemap/city200, private/source/log/SQLite HEAD404, native Nginx syntax, isolated
public root and private0600 storage. Browser smoke checks cover30 homepage cards
across1440/390/360px and26 city-grid cards across768/390px: new hierarchy present,
2026 metadata retained, no horizontal overflow, long official evidence preserved,
source tooltip/Escape/Tab-to-call correct and measured principal city actions at
least44px. Desktop Maps is healthy; the compact List view intentionally does not
boot a map. Temporary viewport overrides cleared; requested live tab retained.
No real forms, confirmation submissions, external contacts or affiliate clicks.

Restarted API master and workers all retain public budget0 and confirmationsfalse.
Mandatory non-optional policy file order and root0600 ownership remain intact.
Canonical SQLite integrity is good; status counts are empty and email attempts0.
Retry timer remains disabled/inactive and retry service inactive. Normal deploy
polling was restored only after exact identity checks. Email delivery remains a
separate approval gate; no elapsed-time activation or indexing request. A3 is now
deployed; L1-L4 retain their separate/partial statuses. Keep this documentation
follow-up local, not pushed into an unnecessary second automatic deployment.

## Earlier A1/A2 live release - 2026-11-29T17:19:59+01:00

Ali approved the local A1/A2 preview and authorized deployment while keeping
public notification emails held, confirmation emails disabled and IndexNow off.
Exact `9461ffdd295113f5ae913484a31b7ca502a4174f` is now VPS source, origin/main and
successful deployment marker. Public release `release-7cb2ap4a` has UUID
`b49a12afc6bc4a2bb08634a71bbaf7da`. Immediate rollback is source `fcff71f` and
`release-67bvnws_`, UUID `1e64504eefda4907a1586d8fa5a9da2d`. Preserve private data
and all notification policies on rollback; do not restore old submissions over
new ones. The canonical SQLite online backup and private rollout receipts are
root-only under `/var/backups/esv/a1-a2-release-9461ffd-20261129` on the VPS.

The VPS pipeline passed887 frontend tests/133 files, lint, TypeScript/Vite,
316 prerenders,153 sitemap URLs,176 API tests and81 deployment/maintenance tests.
Previously CLEAN A1/A2 runtime bytes are unchanged by the documentation-only
release head; no duplicate review was run. Live verification confirmed source/
marker/public identity, homepage/API200, private/source/log/SQLite paths404,
native Nginx syntax, private0600 storage and mandatory policy order after restart.
Browser verification at1460px and390px confirms Last checked:2026 on all displayed
confirmed cards, healthy Maps, no horizontal overflow,65 active city options plus
Other, direct Leipzig selection and conditional Other input. No real form,
confirmation, affiliate link or email was submitted during live verification.

Public mail budget0 and confirmationfalse remain effective in the restarted API;
the retry timer stays disabled/inactive. The notification store remains empty
with zero email attempts. These holds concern site-generated administrator alerts
from contact/recommendation/correction/newsletter submissions and English-support
confirmation buttons, not Ali's personal inbox or Awin mail. The normal deployment
watcher was restored after final identity checks. IndexNow was explicitly0 and
skipped. Real-email delivery/activation remains a separately authorized open gate,
even though the earlier one-hour minimum has elapsed. This release supersedes
the older local-only A1/A2 deployment statuses below. A3 and L1-L4 remain as tracked.

## Earlier live releases - 2026-11-29T16:39:09+01:00

Ali authorized and completed two sequential releases: reviewed audit candidate
`4665fd3532b6d1f6c85e04e029c02ac00e884e9d`, then the other chat's approved
affiliate/content work incorporated at `fcff71fc3d0d5bdf5bc27d79e35d6634881e92e3`.
The latter is now the VPS source, origin/main and successful deployment marker.
Public release `release-67bvnws_` has UUID `1e64504eefda4907a1586d8fa5a9da2d`.
The immediate static rollback is `release-yl7aromd`, UUID
`92c757ee43bf4c688d7299590b02c025`, with source `4665fd3`.

Both VPS pipelines completed frontend tests/lint, TypeScript/Vite, 316 prerenders,
153 sitemap URLs and 257 backend/deployment/maintenance tests. The final frontend
suite passed 868 tests in 132 files. The focused independent custom review of
exact follow-up head `fcff71f` returned CLEAN; API/deployment/policy bytes are
identical to the already-reviewed first candidate.

Live checks verified matching source/public identity, homepage/API HTTP200,
private/source/JSONL/SQLite paths404, native Nginx syntax and reviewed API snippet,
private SQLite and confirmation log0600, count-only storage inspection and zero
notification attempts. Browser checks covered desktop map rendering, compact
900px List/Map switching, 390px layout without horizontal overflow, city URL
filtering, footer scrolling without the former blank tail, mobile guide rendering,
affiliate destinations/attributes without clicking them, and analytics denial
without breaking the map or affiliate links. No real form or email was sent.

The audited H/M implementation is deployed, not universally certified closed.
Historical checkpoint narratives and unchecked preparation lists below describe
their state at recording time; this section supersedes their blanket
not-deployed statements. Healthy live Places/GPS and every SDK/assistive-tech
interaction have not been certified by this bounded rollout check.

Notification delivery remains an explicit open gate: public budget0 and
confirmationfalse are enforced through mandatory, ordered root-only policy files
on both API/retry units. The retry timer is installed but disabled/inactive.
Do not remove the public hold or send mail without Ali's separate delivery
approval. The one-hour minimum began after old writers drained at
`2026-11-29T15:19:53.003766+00:00`; elapsed time alone is not approval. IndexNow
was explicitly0 and skipped in both deployments. The normal deployment watcher
was restored only after final source/marker/main agreement and live checks.

The verified private backup and fresh drained-writer snapshot remain root-only
on the VPS. This is not off-host disaster recovery. Preserve all new SQLite/JSONL
data, budgets, policies, repaired log ownership and public-root isolation on any
rollback. Do not replay historical submissions. L/A items and unproven integration
or delivery checks remain open; this rollout does not establish AdSense approval,
traffic growth, mail delivery or a whole-site security/WCAG certification.

This is the single working backlog for the four recent frontend performance, local-discovery/maps, forms/reliability, and accessibility/design-system audits. It preserves the original **H1-H9, M1-M15 and L1-L4** IDs recovered from the original consolidated chat response. There are no original H10-H12 items.

The original audits inspected baseline `31861644ad814bd7104f78d06d20202b6c7c44b6`. The implementation evidence below is recorded against runtime head `6ca006006ff3077546762d276559905a8a462c99`, followed by documentation-only head `90d30db`. These are local verification records, not a new production audit.

The subsequent M1-M2 runtime is `db86ac04b4ee046319eeb688a71c73beca12b7be`, with a CLEAN focused independent review, 628 passing frontend tests and the live Maps limitation recorded below.

M3 runtime `dd8ad09f8be175e7f8bc213f06099e42a95dca46` passed its permitted post-P1 delta review, with 660 passing frontend tests and 145 backend/operations tests. This is local evidence only; edge configuration still requires operator validation and installation.

X1's reproduced Maps failure path is contained locally in `c8fa2aab50b1ca5d94bcdb7246699dc6a253e2fe`, with a CLEAN independent review and 669 passing frontend tests. The original one-off cold-load cause and successful authorized live Maps integration are not claimed as resolved.

M4 runtime `cc0f68407d5f11b3f454aed9f40472855a0b0d15` passes 705 frontend tests and 177 backend/operations tests. The single independent review of `706e866` found a P2 email-format gap; the final correction was regression-tested and browser-verified, not independently re-reviewed. Nothing is deployed.

M5 runtime `79f4a1ef9c516328715328b35eb92cf63030a4ba` passes 734 frontend tests. Its single independent review of `65d7de6` identified a generic guide-report compatibility P2; the focused correction was regression-tested without a duplicate review. Final preview/build handoff is recorded below.

M6 runtime `e5ce80257371fff8feaf25f88d09e6217312cddb` passes 740 frontend tests and received a CLEAN independent exact-head review. Both local hostnames and bundled production-style form routing were browser-checked with intercepted responses, not real submissions or upstream delivery.

Ali subsequently approved replacing the homepage desktop inner scroll with document flow as an H8 UX refinement before M7. Final runtime `e266bf772ab985aee48e7a27d62086c1220e51db` passes 748 frontend tests, lint, TypeScript and all 316 prerenders. Its initial layout review and the permitted post-P1 readiness delta review are recorded below. This is not a deployment.

M7-M9 are now implemented and previewed locally. Their respective frozen runtime heads `5615c2c`, `94bd6f8` and `7a3113d` each received one CLEAN independent review. The final M9 runtime passes 771 frontend tests, lint, TypeScript and 316/316 prerenders, with 153 sitemap URLs. Backend/operations remain unchanged at M4's 177-test checkpoint; no new backend run is claimed. Live authorized Maps/Places integration and existing operational release gates remain open. No push or deployment occurred.

M10 runtime `f68a853af0e7f4844ebb44edda188773f987033c` is also fixed/previewed locally with one CLEAN exact-head independent review, 779 frontend tests, lint, TypeScript and a successful 316-page/153-URL production build. On 24 November, remote origin/main still points to `a1f932380ccc45d99f05b37abbab27e10f0faf12`. The public site returns release UUID `df24bdb2fd834cb29123d7ef881a68bc`; this opaque identity is not a source SHA. None of the audit batches was pushed/deployed through this workflow, and no independent VPS commit attribution is claimed.

M11 runtime `ce2a6905f742f47b698ed1d6a3d4ed1259616bc1` is fixed/previewed locally with one CLEAN exact-head independent review, all 802 frontend tests, lint, TypeScript and 316/316 prerenders plus 153 sitemap URLs. Maps requests were blocked during browser tests; successful authorized live Google Maps/Places integration remains an explicit gate, not established by these checks. No deployment.

M12 final runtime `07f20fd16f983d6f83dd7c5613e3b00889a47126` passes 823 frontend tests, 35 focused autocomplete cases, lint and TypeScript. Its single independent review of `8f352ee` found one P2 stale-feedback case; the bounded correction is regression-tested, not independently re-reviewed. Local failure-state preview and final production-build evidence are recorded below. Healthy authorized SDK and actual GPS device validation remain distinct gates. No deployment.

M13 final runtime `cef90d448e09a9c595e221ec309eb055b3f5c455` passes 841 frontend tests, 30 focused map/group/algorithm/camera cases, lint, TypeScript and 316/316 prerenders with 153 sitemap URLs. The single independent review of `a75a326` identified one P2 selection-focus gap; its bounded correction is self-verified and regression-tested, not independently re-reviewed. The visible synthetic component preview is distinct from the actual directory, whose localhost Maps integration remains referrer-blocked. No deployment or provider-restriction change.

M14 and the authorized factual About rewrite are fixed/previewed locally at `2a919437d60d3d1d3a5373918d841c70ad8948ab`, with one CLEAN exact-head independent review, all 848 frontend tests, lint, TypeScript and 316/316 prerenders plus 153 sitemap URLs. Controlled delayed-asset lab checks measure the stated About/Quality improvements below, not live-user or Lighthouse scores. No personal biography was added; Ali asked to skip it for now. Nothing deployed.

Ali authorized M15 with synthetic records only and no deployment. Runtime `c9a6dc9c689ca6cc1ee75bcb10342205efc14b22` passes 214 backend/deployment/maintenance tests and one CLEAN independent exact-head review. Warm JSONL duplicate checks no longer parse all historical rows. Frontend bytes and the user-owned catalog remain unchanged. After M15, prepare a release candidate using the explicit plan below instead of automatically starting more polish. This is preparation only, not authorization to push or deploy.

## Status rules

- **Open:** not remediated, or no closure evidence has been recorded.
- **Partial:** some subproblems were fixed in another batch; remaining acceptance checks must still be completed.
- **Fixed locally:** implemented and regression-tested locally. This does not mean deployed.
- **Previewed:** browser-checked only for the stated scope; mocks do not establish successful live third-party integration.
- **Deployed:** requires explicit deployment approval and recorded live verification. H/M runtime fixes shipped in the releases above; operational activation and broader integration limits remain separate.
- **Investigation:** an observation with incomplete root-cause/closure evidence, not an invented confirmed defect.

Original severities are retained: no Critical/P0 issue was confirmed in these four audits; H items were High/P1, M items Medium/P2, and L items lower-priority polish. This is not a security certification or a claim that production has no critical vulnerabilities. Some individual source audits ranked map/error subproblems higher than the consolidated table; any reprioritization must be recorded explicitly.

## High-priority original issues

| ID | Original finding | Implementation status | Automated tests | Local preview | Deployed |
|---|---|---|---|---|---|
| H1 | Practice-owner structured fields missing from notifications | Implemented; mail delivery held | Yes | Not end-to-end | Yes, runtime |
| H2 | Newsletter can acknowledge an unsaved subscriber | Implemented; live synthetic submission not performed | Yes | Not end-to-end | Yes, runtime |
| H3 | Transient email failure can permanently lose notification | Implemented; delivery activation gate open | Yes | N/A: worker | Yes, runtime |
| H4 | URL filters lock controls or leak district state between cities | Implemented | Yes | Yes | Yes |
| H5 | Typed location does not reliably apply without a Places selection | Implemented; live SDK validation limited | Yes | Native fallback: yes; live Places: limited | Yes, runtime |
| H6 | Zero-result reset leaves restrictive filters active | Implemented | Yes | Yes | Yes |
| H7 | Useful prerendered HTML flashes into loading UI | Implemented | Yes | Yes, production build | Yes |
| H8 | Nested scrolling, tall header and dock obscure small-screen controls | Implemented; approved desktop-flow refinement | Yes | Yes, 360-1920px | Yes |
| H9 | Selected controls and small text fail surface contrast | Implemented in the audited shared controls | Yes | Yes | Yes |

### H1: Practice-owner structured fields missing from notifications

Files: [Contact.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Contact.tsx>); [main.py](</Users/aliemreozen/Documents/Vet Directory/api/main.py>).

Preserve practice name, city, address and website in durable submissions and owner/suggestion notifications. Covered by isolated reliability tests; no real notification was sent.

### H2: Newsletter can acknowledge an unsaved subscriber

Files: [main.py](</Users/aliemreozen/Documents/Vet Directory/api/main.py>); [submission_store.py](</Users/aliemreozen/Documents/Vet Directory/api/submission_store.py>).

Acknowledge only after durable storage; a storage failure must not be masked by successful SMTP. Email delivery and enrollment persistence remain separate outcomes.

### H3: Transient email failure can permanently lose notification

Files: [submission_store.py](</Users/aliemreozen/Documents/Vet Directory/api/submission_store.py>); [submission_logs.py](</Users/aliemreozen/Documents/Vet Directory/api/submission_logs.py>); [operations guide](</Users/aliemreozen/Documents/Vet Directory/api/notification-reliability.md>).

Stable submission IDs, durable outbox, bounded retries/leases/budgets, synced retry-safe projections, kill-switch suppression and projection-failure isolation are implemented. The retry service/timer is not installed or enabled. See release gates.

### H4: URL filters lock controls or leak district state between cities

Files: [Home.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Home.tsx>); [CityVetFinder.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/CityVetFinder.tsx>); [directoryFilters.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/directoryFilters.ts>).

Use validated URL state for filters and atomic updates; preserve unrelated query parameters, city-specific district validity, pagination and Back/Forward scroll context.

### H5: Typed location does not reliably apply without a Places selection

Files: [PlaceAutocomplete.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/PlaceAutocomplete.tsx>); [VetFilters.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetFilters.tsx>).

Draft/applied separation, explicit Search and Enter fallback, stable widget callbacks, preserved drafts, stale-response cancellation and bounded GPS/detail waits. Manual recovery is browser-verified; authorized live Places selection is not.

### H6: Zero-result reset leaves restrictive filters active

Files: [Home.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Home.tsx>); [CityVetFinder.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/CityVetFinder.tsx>).

Put recovery beside results. Clear all known filters and unapplied drafts, offer distance-limit removal and city alternatives. Initial verified-only browsing stays unchanged; explicit complete reset includes all active listings without changing their evidence labels.

### H7: Useful prerendered HTML flashes into loading UI

Files: [main.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/main.tsx>); [App.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/App.tsx>); [routes.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/routes.tsx>); [clientStartup.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/clientStartup.ts>); [prerender.js](</Users/aliemreozen/Documents/Vet Directory/web-app/scripts/prerender.js>).

Prepare the matched module before createRoot; preserve snapshots, conceal generic cards on filtered links, retain content during transitions, require explicit content/metadata readiness, bound startup to 20 seconds and recover on Back after route errors. This is not an SSR/hydrateRoot migration.

### H8: Nested scrolling, tall header and dock obscure small-screen controls

Files: [Home.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Home.tsx>); [scroll restoration](</Users/aliemreozen/Documents/Vet Directory/web-app/src/hooks/useDirectoryScrollRestore.ts>); [Maps activation](</Users/aliemreozen/Documents/Vet Directory/web-app/src/hooks/useGoogleMapsActivation.ts>); [Map.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Map.tsx>); [prerender readiness](</Users/aliemreozen/Documents/Vet Directory/web-app/scripts/prerender-readiness.js>); [document-scroll regressions](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Home.documentScroll.test.tsx>).

Original implementation used document flow below xl and a viewport list/map split above it, compacted the header and reserved dock/safe-area clearance. Hidden newsletter labels no longer inflate document height. Ali's 2026-11-23 approved desktop refinement supersedes that inner-pane layout: normal document scrolling at every width, a slimmer full-width desktop header, approximately 55/45 results/map columns, a bounded sticky map and a footer outside main at full width. Compact VetCard code/mobile dock behavior, catalog evidence, URL filters and map selection contracts are unchanged. Home uses the existing history hook in document mode; explicit pagination reveals new results without resetting an inner scroller. The embedded map uses cooperative gestures; healthy live SDK interaction remains a separate key-restricted integration gate. Site-wide touch-target work stays in L2.

Verification: Four initial RED cases reproduced the constrained layout/gestures/history/pagination gaps. Root checks pass 748 frontend tests across 121 files, lint and TypeScript. The first production run caught a P1 readiness regression after the header moved outside main and failed 315/316 pages. Two additional RED assertions reproduced it; Home now explicitly labels main with its H1, and the self-contained readiness predicate accepts that same-route relationship while rejecting unrelated/missing/non-H1 labels, loading-status mains and pending snapshots. Final build completes 316/316 prerenders and the unchanged 153-URL sitemap. Backend/operations bytes remain unchanged at M4's 177-test checkpoint; no rerun is claimed.

Review record: Initial runtime `57255c3` received CLEAN with 21 focused tests, but that did not establish production-build success. After the concrete P1 correction, the one permitted focused delta review of final runtime `e266bf7` returned CLEAN with 29 readiness/schema tests and no actionable findings. Unchanged layout controls reuse their earlier green evidence; no further independent review is needed for a documentation-only handoff.

Browser evidence: At 1440x900 the header is about 108px instead of 248px; results are about 752px wide instead of 547px. The final production preview has ten listings, visible results overflow, no inner list scroll, document scrolling over the map fallback and a sticky map top of 16px. Final responsive checks show no horizontal document overflow at 360/390/768/1280/1440/1920px, with the map hidden below xl. Development checks verify pagination reveals the new results, the footer spans 1440px and bounds the map, and Back from a fully committed correction page restores page=2 and the exact tested mid-page offset. A small transient bottom-of-page clamp remains part of M14 loading/font investigation, not claimed fixed. Native map-failure scrolling and API prop tests do not establish authorized healthy live Maps behavior.

Handoff: Visible local homepage preview is 127.0.0.1:4173/. Temporary test tab/viewport overrides are cleared; the development preview and original city tab are retained. No real submissions, notifications, affiliate clicks, indexing, credential changes, API/port/VPS mutations, push or deployment occurred. Catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb. Rollback this refinement to `4fa2725f3df7896e46db794546ee89efad4913a9` and rebuild, preserving private records and catalog edits. M7-M15 and the existing operational/SDK gates remain open.

### H9: Selected controls and small text fail surface contrast

Files: [index.css](</Users/aliemreozen/Documents/Vet Directory/web-app/src/index.css>); [VetFilters.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetFilters.tsx>); [Footer.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Footer.tsx>); [CookieConsent.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/CookieConsent.tsx>); [VerificationBadge.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VerificationBadge.tsx>).

Surface-aware helper/accent colours; accessible selected fills; readable footer, newsletter and cookie text; preserve focus rings. This does not certify every route/state as WCAG AA compliant.


## Medium-priority original issues

All remaining fixes require regression tests before production code, browser checks for affected UI, and a local preview before deployment. A partial status is not a closure.

| ID | Original finding | Current status | Deployed |
|---|---|---|---|
| M1 | Map, search and paginated list selection disagree | Implemented; broader live map interactions remain bounded | Yes, runtime |
| M2 | Map trust labels overgeneralize evidence; emergency signal is conditional | Implemented; exhaustive live InfoWindow validation not claimed | Yes, runtime |
| M3 | HTML/non-JSON errors become parser errors; confirmation hides server feedback | Implemented; reviewed edge snippet installed and validated | Yes |
| M4 | Frontend/server constraints diverge; successful old requests can clear newer edits | Implemented; previewed | Yes |
| M5 | Copied correction links lose listing identity | Implemented; previewed | Yes |
| M6 | Forms use inconsistent local API origins | Implemented; previewed | Yes |
| M7 | Filter selected state and panel/input relationships are incomplete | Implemented; previewed | Yes |
| M8 | Tooltip hover/focus CSS can defeat Escape dismissal | Implemented; previewed | Yes |
| M9 | More Cities dismissal can strand keyboard focus | Implemented; previewed | Yes |
| M10 | Contents links hide headings behind the header and omit URL hashes | Implemented; previewed | Yes |
| M11 | Maps loads while hidden; prerendered search can retain SDK-specific markup | Implemented; healthy live map smoke passed | Yes |
| M12 | Autocomplete failure recovery and narrow-layout messages are incomplete | Implemented; live Places/GPS gate remains | Yes, runtime |
| M13 | Dense/co-located markers overlap | Implemented; component preview; exhaustive live overlap checks not claimed | Yes, runtime |
| M14 | Large images and unmeasured font swaps increase loading/CLS risk | Implemented; measured and previewed | Yes |
| M15 | JSONL deduplication scans grow while locks are held | Implemented/tested/reviewed; live indexed writes not exercised | Yes, runtime |

### M1: Map, search and paginated list selection disagree

Files: [Home.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Home.tsx>); [Map.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Map.tsx>); [mapCamera.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/mapCamera.ts>); [MapCameraController.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/map/MapCameraController.tsx>).

Implemented locally in `19ac215`: camera targets use applied city/location/radius and active catalog geometry. Explicit marker selection reveals its matching list page/card while retaining URL filters. Selection is resolved against filtered results, and filter edits clear it. Stable search/selection keys prevent ordinary rerenders or closing a window from resetting manual map movement. Once-only card reveal requests preserve manual list position during draft edits.

Verification: geometry, initial/late map availability, explicit camera requests, same-card reselection, off-page selection, filter removal, URL preservation and draft-edit scroll stability pass automated tests. Browser checks confirm selection highlighting is removed after filtering and no horizontal overflow at 360/390/768/1280px. Live camera/marker behavior is not browser-verified because localhost is rejected by the current Maps key; retain that integration gate before release. Frozen batch `db86ac0` passed independent review.

### M2: Map trust labels overgeneralize evidence; emergency signal is conditional

Files: [Map.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Map.tsx>); [MapPracticeDetails.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/map/MapPracticeDetails.tsx>); [VetCard.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetCard.tsx>); [verifiedLabel.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/verifiedLabel.ts>).

Implemented locally in `db86ac0`: map windows reuse getVerificationPresentation instead of inferring verified English from signal-array length. Recorded strict 24h clinic availability renders independently of English text in map details and cards. Map details include a native phone action, readable evidence badges and touch-sized navigation links with new-tab announcements. Catalog evidence and verification dates are unchanged; A1 remains open.

Verification: shared official/practice/government/community/unconfirmed labels, nonempty unconfirmed signals, true 24h availability without English text, telephone-only exclusions and phone hrefs pass regression tests. Browser preview shows the recorded emergency labels without increasing approved card padding. The actual third-party InfoWindow cannot be exercised locally under the current key restriction, so keep that live integration gate. Frozen batch `db86ac0` passed independent review.

### M3: HTML/non-JSON errors become parser errors; confirmation hides server feedback

Files: [postJson.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/postJson.ts>); [ConfirmEnglish.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/ConfirmEnglish.tsx>); [main.py](</Users/aliemreozen/Documents/Vet Directory/api/main.py>); [API Nginx blueprint](</Users/aliemreozen/Documents/Vet Directory/api/nginx_vet_api.conf>).

Implemented locally in `338aa96` and corrected in `dd8ad09`: typed safe public errors preserve HTTP status and validated Retry-After timing without retaining raw bodies, URLs or payloads. Only fixed known validation messages cross the response boundary. The whole connection/body-read lifecycle is bounded; uncertain writes are not retried automatically or falsely described as unsaved. Only an explicit boolean success acknowledgement can clear a draft or show confirmation success. Confirmation cards show visible, announced retry guidance while preserving keyboard focus. Flask framework/rate-limit failures use safe JSON and actual retry windows; operator-owned Nginx source handlers cover edge failures without intercepting valid upstream responses.

Verification: 660 frontend tests, lint and TypeScript pass; all 145 backend/operations tests pass. Tests cover JSON/HTML 429/502/503, empty/malformed/nonobject bodies, message-only and error-shaped 200 bodies, untrusted diagnostics, Retry-After seconds/date/invalid hints, network failure, stalled connections/body reads, preserved contact/newsletter drafts and visible confirmation errors. Synthetic browser responses were intercepted before reaching the API; contact/newsletter drafts remained present, card retry guidance was visible at 390px, and final contact error states had no horizontal overflow at 360/390/1280px. A message-only 200 was also browser-tested against the final build and retained the contact draft instead of showing success. No real submission, notification or analytics conversion was created. Final runtime `dd8ad09` passed a CLEAN independent delta review after the initial P1 acknowledgement issue was fixed. Its production build completed 316/316 prerenders and the unchanged 153-URL sitemap. The initial Nginx P2 claim was retracted after source-path analysis, not silently marked fixed.

Release gate: Native Nginx syntax and isolated unavailable-upstream tests were not run because no local Nginx binary is available. Validate and deliberately install the root-owned snippet before a future reload. Source-parser tests and intercepted browser responses do not prove a live edge rollout. M4 and M6 are addressed separately below.

### M4: Frontend/server constraints diverge; successful old requests can clear newer edits

Files: [Contact.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Contact.tsx>); [NewsletterSignup.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/NewsletterSignup.tsx>); [useEditableDraft.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/hooks/useEditableDraft.ts>); [formValidation.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/formValidation.ts>); [postJson.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/postJson.ts>); [formRules.json](</Users/aliemreozen/Documents/Vet Directory/web-app/src/config/formRules.json>); [form_validation.py](</Users/aliemreozen/Documents/Vet Directory/api/form_validation.py>); [main.py](</Users/aliemreozen/Documents/Vet Directory/api/main.py>).

Implemented in `706e866`, with the email correction in `cc0f684`: contact/newsletter limits, trimming, topic-specific requirements, email/domain formatting and optional HTTP(S) website checks agree across client and server. Tests enforce the public limit contract and UTF-16 length semantics before HTML escaping. Fixed field/code errors are associated through aria-invalid/aria-describedby; untrusted server messages are not rendered. Fields stay editable while submitting, synchronous pending guards prevent double clicks, and only an unchanged submitted revision is cleared or hidden. A successful older revision leaves newer edits with an explicit unsent-draft receipt. Stale errors preserve current validation and focus. No persistent draft storage or automatic POST retry was added.

Verification: 705 frontend tests across 117 files, lint, TypeScript and all 177 backend/deployment/maintenance tests pass. RED cases covered whitespace, boundary lengths, malformed domain labels, conditional practice requirements, URL/type validation, safe metadata, double clicks, edit/revert during pending requests, stale success/failure, repeat invalid-submit focus and explicit retry. The production build completed 316/316 prerenders and the unchanged 153-URL sitemap. Browser checks used intercepted requests only: invalid contact/practice/newsletter fields blocked API requests, valid older synthetic successes retained newer contact/newsletter drafts, and the corrected malformed contact email was rejected. The final contact receipt remained usable without horizontal document overflow at 360/390/768/1280px. No real submission, lead, email or analytics conversion was created. Test drafts, interception and viewport overrides are cleared; the local production-style preview is 127.0.0.1:4173/contact.

Review and release limits: The single independent review of `706e866` found one P2 malformed-email issue and no other actionable P0/P1/P2 findings. Its correction in `cc0f684` was self-verified with failing-first regressions and the final browser/build checks; do not label that delta independently CLEAN. Ship api/form_validation.py with api/main.py before any future authorized worker restart. Real delivery, Nginx rollout, M6 origins and A2 city choices remain separate gates. Rollback for M4 is `381245c159b68b64d9c47e3b1883c941abdc7c3d`, preserving private records and the user's catalog changes.

### M5: Copied correction links lose listing identity

Files: [ReportIssueLink.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/ReportIssueLink.tsx>); [reportIssue.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/reportIssue.ts>); [Contact.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Contact.tsx>).

Implemented at `65d7de6e12a55aa3bfe75a1de7699a771081c451` with a focused correction in `79f4a1e`: report links include only the public practice ID and a fixed reason code, while retaining legacy router state. Contact resolves names from the catalog, ignoring URL/state names. Existing reason labels remain compatible. Canonical/reviewed aliases resolve to the current identity; missing targets and bounded/cyclic alias chains fail safely. Closed practices stay reportable with explicit human-review guidance. Unknown IDs, invalid reasons and repeated identity fields show directory recovery rather than fabricated prefill. Intentionally generic guide-report links open a neutral blank correction form without warnings; partial identity links remain invalid. Ordinary field edits do not rerun the navigation prefill. No catalog, evidence, backend or ownership-confirmation changes were made.

Verification: Initial focused tests produced 24 RED failures. All 734 frontend tests across 119 files, lint and TypeScript pass after the review correction; the earlier frozen runtime also passed 54 root focused tests and 39 reviewer focused tests. Backend/operations files are unchanged at the M4 177-test checkpoint; no rerun is claimed. The final production build completed 316/316 prerenders and the same 153-URL sitemap. Browser verification followed a real card's report action, then opened its URL without router state in the production preview, in a fresh tab and after reload. The correct practice/reason remained present. Unknown-ID recovery retained an empty editable message and a directory link. Ready/recovery states have no horizontal document overflow at 360/390/768/1280px. Alias/closed/malformed/cycle behavior is covered by synthetic automated fixtures, not a claim of exhaustive live catalog review. The actual GuideDisclaimer generic link was followed in the development browser and opened a blank report-topic form with no broken-link notice. The final production build also verified that neutral generic form and retained the correct specific report after reload. The earlier responsive ready/recovery checks are unchanged by the generic-only correction and their evidence is reused.

Review and handoff: The single pinned independent review of `65d7de6` found the generic guide-report regression as P2 and no P0/P1 findings. Root reproduced it with two failing tests and corrected it in `79f4a1e`. This P2-only delta is self-verified, not independently CLEAN, with no duplicate review requested. The visible local preview is 127.0.0.1:4173/contact?topic=report_issue&vetId=Berlin-81&reason=data_incorrect, with blank reporter fields and no test submission. Viewport overrides are cleared and both temporary browser-test tabs are closed. No API/SMTP, affiliate, indexing or deployment action occurred. Rollback M5 to `34d74bb`, preserving private records and the user's dirty catalog.

### M6: Forms use inconsistent local API origins

Files: [Contact.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Contact.tsx>); [ConfirmEnglish.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/ConfirmEnglish.tsx>); [publicFormEndpoints.test.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/publicFormEndpoints.test.tsx>); unchanged routing configuration: [vite.config.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/vite.config.ts>).

Implemented at `e5ce80257371fff8feaf25f88d09e6217312cddb`: contact uses /api/contact and patient confirmation uses /api/confirm-vet in every environment, matching the existing /api/newsletter path. The browser stays on its page's origin; existing Vite proxy and production Nginx routing remain unchanged. No new endpoint abstraction, environment variable, dependency, CORS/CSP change, credentials option, payload or retry behavior was introduced.

Verification: Three initial RED failures reproduced direct localhost:5000 calls. All 740 frontend tests across 120 files, 53 root focused tests, lint and TypeScript pass. Six isolated endpoint cases cover the three forms under development/production flags and exact relative paths resolving on localhost, 127.0.0.1 and production origins. The independent exact-head review returned CLEAN with 34 focused tests across three files and no actionable P0/P1/P2 findings. The final production build completed 316/316 prerenders and the unchanged 153-URL sitemap. Backend/operations bytes are unchanged at M4's 177-test checkpoint; no rerun is claimed.

Browser evidence: Localhost:5173 and 127.0.0.1:5173 each issued same-origin contact and confirmation requests. Intercepted localhost HTML 429 responses showed the one-minute retry guidance; contact drafts remained present after intercepted failures on both hosts. The final production-style 127.0.0.1:4173 build issued same-origin confirmation/contact requests; an HTML 503 confirmation response showed readable unconfirmed guidance, and an HTML 429 contact response retained the draft with visible retry guidance. The final contact error state fits at 360/390/1280px without horizontal document overflow. No request was forwarded to the API, macOS Control Center on port 5000 or SMTP; no real submission, evidence record or conversion was created. This verifies browser destination and UI recovery, not actual upstream proxy forwarding or production delivery.

Handoff: The visible local preview is 127.0.0.1:4173/contact, reloaded with blank fields and no simulated alerts. The temporary test tab is closed, request interception and viewport overrides are cleared, and existing services/ports are unchanged. Rollback M6 to `bbb1ed9` and rebuild while preserving private records and the user's catalog changes. Not deployed; the existing notification/edge/SDK release gates still apply.

### M7: Filter selected state and panel/input relationships are incomplete

Files: [VetFilters.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetFilters.tsx>); [PlaceAutocomplete.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/PlaceAutocomplete.tsx>); [filter accessibility tests](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetFilters.accessibility.test.tsx>).

Fixed locally in `5615c2cfdb125a2e2fe48a3ee39dfc166f620bac`: stable per-instance label/input IDs, matching visible and accessible names, named city/distance groups, explicit aria-pressed states and a persistent refine panel connected with aria-controls. The Places host receives the same IDs as its native fallback; ordinary edits do not recreate it.

Verification: Seven new cases failed before implementation. All 755 frontend tests across 122 files, lint and TypeScript pass; the focused set contains 26 tests. The single exact-head independent review returned CLEAN. Final generated output contains 316 prerendered route HTML files and 153 sitemap URLs. Browser checks confirmed label activation, Enter opening/closing, selected city/distance state and URL updates, and no horizontal overflow at 360/390/768/1280/1440px. Production-style 390px checks confirmed labels, panel relationships and Hamburg selection after React committed. Temporary tab and viewport override cleared. Live authorized SDK shadow-DOM/screen-reader validation remains limited; this is not whole-site WCAG certification. No deployment or external submission. Rollback to `56252b1858c699858608e9d6d199cf1934371aef` and rebuild, preserving the user's catalog edits.

### M8: Tooltip hover/focus CSS can defeat Escape dismissal

Files: [VerificationBadge.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VerificationBadge.tsx>); [tooltip accessibility tests](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VerificationBadge.accessibility.test.tsx>).

Fixed locally in `94bd6f8c8467983d442d83fe8d474aa6bddf0f69`: one controlled visibility model replaces CSS hover/focus overrides. Escape remains dismissed until hover/focus resets; clicks can pin/toggle the explanation, outside pointer interaction dismisses it and a cancellable 120ms transfer interval makes its content hoverable. A fixed body portal avoids transformed-card clipping and clamps within viewport bounds on open/scroll/resize.

Verification: Five initial RED failures, eight focused cases, all 762 frontend tests, lint and TypeScript pass. The single exact-head review returned CLEAN. Production build completed 316/316 prerenders and 153 sitemap URLs. Browser checks at 390px and 1440px confirm bounded placement, Escape with focus/pointer remaining on the badge and pointer transfer into the actual tooltip content. Click/touch toggle lifecycle and cleanup are covered by tests; no physical touch-device or screen-reader certification is claimed. No data/evidence/provider changes, external submissions or deployment. Rollback to `eef5d27` and rebuild while preserving the user catalog.

### M9: More Cities dismissal can strand keyboard focus

Files: [MoreCitiesDropdown.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/MoreCitiesDropdown.tsx>); [menu regression tests](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/MoreCitiesDropdown.test.tsx>).

Fixed locally in `7a3113d06f97141d7dd4257c880a72cd9687cdb6`: native Tab/Shift+Tab starts from the trigger's DOM position, options use tabIndex=-1, Escape/selection restore trigger focus, and outside-click/scroll/resize dismissals recover only focus stranded by the menu. A pointer-start record covers blur-before-click while preserving another control's focus. Window scroll targets are type-guarded. ArrowUp starts at the last option, arrow/Home/End navigation keeps options visible, and portal placement clamps/flips within available viewport space.

Verification: Eight initial RED cases plus a ninth blur-order RED regression preceded implementation. Ten focused menu cases and all 771 frontend tests across 122 files, lint and TypeScript pass. The single exact-head independent review returned CLEAN. Final build completed 316/316 prerenders and the unchanged 153-URL sitemap. Browser checks cover actual native Tab/Shift+Tab destinations, last-option/Home/Escape, actual pointer blur/click recovery, page-scroll and resize restoration, and 360px/390px portal bounds. Final production-style preview verifies mobile Tab destinations and M7 labels/M8 dismissal at measured 390px, desktop Tab to the refine input at 1440px, and no document overflow at 360/768/1440px. A background tab did not inherit the responsive override; final responsive checks were rerun in the active production-preview tab with dimensions explicitly measured, not inferred from the requested override.

Handoff: Visible local production preview is http://127.0.0.1:4173/?city=Berlin&emergency=1, menu/tooltip left closed. The duplicate preview tab was closed, temporary viewport overrides cleared, and the existing city development tab retained. Evidence screenshot is outside the workspace in a private temporary delivery directory. No real submissions, SMTP, affiliate clicks, analytics conversions, indexing, catalog changes, credentials/consent changes, push or deployment occurred. Catalog hash remains `7bf308af1795fcba9dcb26f48460243d4909c5bb`. Rollback M9 to `f14e71f` and rebuild while preserving private records and catalog changes. Site-wide WCAG and authorized live Maps integration are not certified by these checks.

### M10: Contents links hide headings behind the header and omit URL hashes

Files: [TableOfContents.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/TableOfContents.tsx>); [Header.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Header.tsx>); [ScrollToTop.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/ScrollToTop.tsx>); [shared anchor CSS](</Users/aliemreozen/Documents/Vet Directory/web-app/src/index.css>); [contents regressions](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/TableOfContents.test.tsx>); [header regressions](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Header.test.tsx>); [history and initial-hash regressions](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/ScrollToTop.test.tsx>).

Fixed locally in `f68a853af0e7f4844ebb44edda188773f987033c`: native encoded fragments replace cancelled/smooth manual clicks. Header height is measured into an owned CSS property with resize/observer cleanup; shared target margins use measured height plus 1rem instead of legacy fixed utilities. Initial/lazy and React Router PUSH targets use measured geometry; same-document POP history retains native scroll restoration. Native jumps remain immediate, including explicit reduced-motion handling. No content, routes, evidence, provider or API changes.

Verification: Failing-first regressions reproduced click cancellation, fragment encoding, missing CSS/header measurement, hardcoded offset and unwanted history scrolling. Final suite passes 779 frontend tests in 123 files, including 13 focused contents/header/scroll cases, lint and TypeScript. Wrapped-height observer cleanup, StrictMode initial bookmarks, lazy targets, larger explicit margins and same-page Router PUSH are tested. The single exact-head independent review returned CLEAN. Final production build completed 316/316 prerenders and 153 sitemap URLs. Backend/operations are unchanged at M4's 177-test checkpoint, not rerun here.

Browser evidence: Development and production-style guide links update the hash; Back restores the contents-list scroll position and Forward restores the section. Direct/reloaded bookmarks and keyboard Enter activation clear the header. Final production checks at measured 360/390px show an 85px header with about 101px target top; 768/1440px show a 113px header with about 129px target top. No horizontal document overflow. Reduced-motion emulation confirms auto behavior and immediate section placement. 720x450 CSS pixels at device scale 2 test zoom-equivalent reflow, not literal browser-toolbar zoom; arbitrary device/assistive-technology certification is not claimed.

Handoff: Local preview remains open at http://127.0.0.1:4173/blog/vet-costs-germany#got-basics. Viewport and reduced-motion/device emulation overrides are cleared; current delivery screenshot is outside the workspace. No real submission, SMTP, affiliate click, analytics conversion, indexing, credential/consent change, push or deployment occurred. User catalog hash remains `7bf308af1795fcba9dcb26f48460243d4909c5bb`. Rollback to `781ba49` and rebuild while preserving catalog/private records. The existing release gates and M11-M15 remain open.

### M11: Maps loads while hidden; prerendered search can retain SDK-specific markup

Files: [Maps activation](</Users/aliemreozen/Documents/Vet Directory/web-app/src/hooks/useGoogleMapsActivation.ts>); [Home.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Home.tsx>); [prerender.js](</Users/aliemreozen/Documents/Vet Directory/web-app/scripts/prerender.js>); [snapshot readiness](</Users/aliemreozen/Documents/Vet Directory/web-app/scripts/prerender-readiness.js>); [native search fallback](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetFilters.tsx>); [activation tests](</Users/aliemreozen/Documents/Vet Directory/web-app/src/hooks/useGoogleMapsActivation.test.tsx>); [provider integration tests](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Home.sdkLoading.test.tsx>); [snapshot regression tests](</Users/aliemreozen/Documents/Vet Directory/web-app/scripts/prerender-directory.test.js>).

Fixed locally in `ce2a6905f742f47b698ed1d6a3d4ed1259616bc1`: separate explicit Places activation from the automatic 1280px desktop provider/map trigger. Native search remains available during lazy loading and reserves a 48px row. Prerender injects a build-context-only flag before scripts execute, prevents provider activation, retains native search/real cards and reserves the map region. A self-contained readiness gate rejects missing homepage search/cards and SDK-specific elements/scripts. Existing query/draft/evidence/consent/key settings remain unchanged.

Verification: Nine activation/UI and seven build-contract cases failed before implementation; an additional root-readiness RED assertion preceded its correction. All 802 frontend tests across 125 files, 26 focused cases, lint and TypeScript pass. One exact-head independent review returned CLEAN. Final build completed 316/316 prerenders and 153 sitemap URLs. Raw saved homepage contains ten real cards, native search, the reserved map placeholder, zero SDK elements, zero Google scripts/Maps-Places preloads and no serialized prerender flag. Backend/operations remain unchanged at M4's 177-test checkpoint, not rerun.

Browser evidence: Fresh development loads at 768/960/1024/1279px made zero Maps requests; the latter three also showed zero Places module requests. At 1280px Maps activation was observed with its upstream request blocked, while Places remained off and ten cards stayed usable. The production-style 960px preview has ten cards, a 48px input, no persisted build flag and zero Maps requests. Explicit 390px activation preserves the public postal draft and city query in both development and production-style previews, without horizontal overflow. Desktop failure containment is verified with blocked requests, not healthy authorized markers or predictions. That live SDK gate remains open alongside M12.

Handoff: Local preview is http://127.0.0.1:4173/?city=Berlin. Temporary Network blocking and viewport override were cleared, the older guide preview was closed, and the city/Oasy result tabs retained. The final desktop view may show the map fallback from the deliberately blocked request; this is not proof of a live provider outage. Delivery image remains outside the workspace. No real forms, SMTP, affiliate clicks, conversions, indexing, credential/DNS/provider changes, push or deployment occurred. User catalog hash remains `7bf308af1795fcba9dcb26f48460243d4909c5bb`. Rollback M11 to `7a981a4` and rebuild, preserving private records/catalog edits.

### M12: Autocomplete failure recovery and narrow-layout messages are incomplete

Files: [PlaceAutocomplete.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/PlaceAutocomplete.tsx>); [request timers](</Users/aliemreozen/Documents/Vet Directory/web-app/src/hooks/useRequestTimers.ts>); [recovery regressions](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/PlaceAutocomplete.recovery.test.tsx>); [VetFilters.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetFilters.tsx>).

Runtime `07f20fd16f983d6f83dd7c5613e3b00889a47126` adds ten-second owned deadlines for Places-library loading, zero-size widget startup, selected-place details and GPS. A stable library bridge preserves the internal draft across provider errors. Edits, text search, manual recovery, applied URL changes and unmount invalidate stale work. GPS has clear denial/unavailable/timeout copy, synchronous exception handling and an immediate duplicate guard. A local widget retry is offered only when its library remains available; shared provider failure stays in usable text mode. The mobile field uses a full-width row above 44px Search/GPS controls, with a reserved status row and wrapped error text.

Verification: 823 frontend tests across 126 files, 35 focused autocomplete cases, lint and TypeScript pass. The final production build completes 316/316 prerenders and 153 sitemap URLs. Blocked-provider browser checks confirm draft retention, native text search, URL Back recovery and no horizontal overflow at 360/390/768/1440px; the built preview rechecks 360/390/1440px and 44px mobile controls. After the P2 correction, the rebuilt 390px preview again confirms the fallback message, Berlin query/input and no horizontal overflow; unchanged layout checks reuse their earlier evidence. Temporary request blocking and viewport overrides were cleared, and the local preview remains at http://127.0.0.1:4173/?city=Berlin.

Review: The single independent exact-head review of `8f352ee` found one P2 stale-error issue after applied URL value changes. Two failing regressions reproduced both selected-place and GPS errors. The guarded synchronization microtask now clears stale feedback when a new applied value arrives. Final runtime `07f20fd` passes the full checks above; the P2-only delta is self-verified, not independently re-reviewed or declared CLEAN.

Limits: The Google element has no documented reliable ready event, so the startup timer checks host geometry rather than closed internals. It cannot identify every rendered-but-blank widget; the manual escape remains available. GPS permission/device cases and SDK selection/error races use isolated simulations because browser geolocation injection is unsupported; no actual location was requested. Healthy authorized Google predictions remain a separate release gate. Backend/operations reuse M4's unchanged 177-test checkpoint, not a new run. No submission, provider restriction, catalog/evidence change, push or deployment. Rollback to `ba92d13` and rebuild, preserving private records and user-owned catalog changes.

### M13: Dense/co-located markers overlap

Files: [Map.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Map.tsx>); [grouping](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/mapGroups.ts>); [marker renderer](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/map/PracticeMarker.tsx>); [cluster lifecycle](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/map/usePracticeClusters.ts>); [clustered markers](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/map/ClusteredPracticeMarkers.tsx>); [practice picker](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/map/MapPracticePicker.tsx>); [interaction tests](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Map.clustering.test.tsx>); [algorithm tests](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/mapClusterAlgorithm.test.ts>).

Ali approved option 1 before implementation. Final runtime `cef90d448e09a9c595e221ec309eb055b3f5c455` uses pinned @googlemaps/markerclusterer 2.6.2 for nearby locations and one React marker per exact coordinate. Numbered badges count practices, including all members at shared locations. Clicking a group opens a compact nonmodal, scrollable picker with real listing identity, existing evidence labels and recorded emergency availability; area groups also offer explicit zoom. Selection flows through the unchanged parent/list pagination and reveal callbacks, while grouped selected membership stays highlighted. Keep cooperative map gestures. Snapshot zoom bounds before cluster recalculation, invalidate scoped pickers on filter/external selection changes and history restoration, keep latest callbacks without unnecessary cluster rebuilds, detach owned markers on cleanup and reject late cluster events. Use published Maps types rather than the incomplete hand-written Places stub. No catalog or verification changes.

Verification: all 841 frontend tests across 129 files, 30 focused grouping/map/algorithm/camera cases, lint and TypeScript pass. Initial RED cases preceded the new behavior; follow-up failing regressions covered stale picker resurrection, late events, selection highlighting, mutable zoom bounds and clickable cluster configuration. The real clustering algorithm is exercised with isolated Maps primitives for wide/district zoom, reconsolidation and filtered membership. The final P2 correction build passes 316/316 prerenders and 153 sitemap URLs. Raw homepage HTML retains ten real cards, no Maps scripts and no synthetic fixture content. The built actual directory at measured 390px and 1280px retains ten cards and has no horizontal overflow; the freshly rebuilt correction repeats the measured 390px check. Unchanged component-layout checks reuse the recorded earlier evidence.

Review: The single independent exact-head review of `a75a326` found one P2 keyboard-focus gap when choosing a practice. A controlled-parent RED test reproduced the missing assignment. Final `cef90d4` focuses the stable named map container before removing the picker and explicitly sets InfoWindow shouldFocus, avoiding document-body focus while the SDK mounts selected details. The test verifies the deterministic fallback and SDK focus request, not successful real Google DOM focus. The P2-only delta is regression-tested and self-verified, not independently re-reviewed or declared CLEAN.

Preview and limitations: the actual localhost app returns RefererNotAllowedMapError. Do not weaken key restrictions or declare healthy live clustering, marker focus or geographic placement verified. A loopback-only temporary component preview at http://127.0.0.1:4175/ uses synthetic examples and the actual picker/details components, clearly labelled as not a street map or live integration test. Browser checks at measured 360/390/768/default 1280px verify bounded layout, minimum 44px controls, native Tab/Enter selection, Escape and the simulated zoom control. These checks do not establish the actual list/map pagination callback in a live Google map; that integration is unit-tested and remains a release gate. The fixture is outside the workspace, routes and production build. Viewport overrides are cleared. Actual built preview is http://127.0.0.1:4173/?city=Berlin. User preview approval is pending.

Safety and rollback: exact-version dependency installation with lifecycle scripts disabled reported zero known vulnerabilities at install time, not a security certification. No real submissions, notifications, affiliate clicks, GPS permissions, indexing, provider/security configuration, push or deployment. Backend/operations reuse the unchanged M4 177-test checkpoint without a new run. Roll back to `8ed0e58`, restore dependencies using npm ci and rebuild, preserving private records and the user-owned catalog. Remove the temporary fixture after preview approval; no proof media is stored in the repository.

### M14: Large images and unmeasured font swaps increase loading/CLS risk

Files: [About.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/About.tsx>); [About regressions](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/About.test.tsx>); [QualityPromise.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/QualityPromise.tsx>); [hero regressions](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/QualityPromise.assets.test.tsx>); [index.html](</Users/aliemreozen/Documents/Vet Directory/web-app/index.html>); [font CSS](</Users/aliemreozen/Documents/Vet Directory/web-app/public/fonts/fonts-v1.css>); [font source/hash manifest](</Users/aliemreozen/Documents/Vet Directory/web-app/public/fonts/sources.json>); [asset regressions](</Users/aliemreozen/Documents/Vet Directory/web-app/src/performanceAssets.test.ts>).

Final runtime `2a919437d60d3d1d3a5373918d841c70ad8948ab` removes the About hero/team imagery from its current requests, keeps the original PNG URLs for backwards compatibility, and serves Quality's remaining hero as responsive 480/768/1024px WebP with explicit dimensions, eager loading, high fetch priority and asynchronous decoding. Its 400px CSS crop stays unchanged. The observed selected hero transfers 107,440 rather than 902,151 bytes; About no longer requests its two eager PNGs totalling 1,309,116 bytes. This is a targeted asset/copy change, not a general image pipeline or a claim that every existing site image was re-encoded.

Inter and Work Sans remain the brand families. Same-origin, versioned CSS and unchanged official WOFF2 binaries preserve the original font scripts and weight/style coverage. Two normal Latin preloads total 98,956 bytes; other subsets/styles load as needed. The 13-font source/byte/SHA-256 manifest and both OFL licenses are included. Optional display avoids late metric swaps: very slow cold loads keep readable fallback text for that document; fast/cached fonts use the brand faces. This tradeoff was explained before implementation. No npm dependency, provider restriction, CSP or consent changes. Versioned font/CSS filenames must be bumped when changing bytes for long-lived caches. These are application-brand fonts, not a claim to control fonts inside third-party Maps/advertising widgets.

Ali additionally asked to replace About's AI-like copy and then explicitly chose to skip personal background. The rewritten text explains directory search, evidence sources, limitations, funding and corrections without the unconfirmed dramatic vet visit, sofa-origin story, team biography or purported real-location photo caption. The /about URL, canonical/Open Graph metadata and AboutPage/Organization schema remain coherent. No personal story or medical/legal expertise is invented. Local copy approval remains with Ali.

Measurement: an external-to-workspace loopback-only proxy injects an early PerformanceObserver into test responses, disables the test tab's cache, and applies the same artificial 1,500ms delay to images/fonts. Original Google font assets are proxied through fixed allowlisted font origins for that baseline; brand fonts are local after the change. CLS excludes recent-input shifts and uses the 1s-gap/5s-session maximum. No input/scroll during each load. These are limited browser lab observations on CSS viewports, not field p75, CrUX, Lighthouse, CPU-throttled or physical-device results. About includes the authorized copy/layout simplification, so its comparison is not an isolated image-only experiment. Quality's copy stays unchanged.

| Page | CSS viewport | Baseline CLS | Updated CLS |
|---|---|---|---|
| About | 390x844 | 0.213477 | 0 |
| About | 1440x900 | 0.155050 | 0 |
| Quality | 390x844 | 0.019593 | 0 |
| Quality | 1440x900 | 0.012279 | 0 |

The earlier H8 near-footer clamp did not reproduce in the checked current case: page=2/Berlin returns from About at the exact 4,999px offset with 6,002px document height. This is one successful navigation case, not a universal history/CLS guarantee. LCP telemetry is not used for comparative claims because async image presentation may outlast the measurement snapshot.

Verification: seven initial RED failures preceded production changes. All 848 frontend tests in 131 files, ten focused About/hero/font tests, lint and TypeScript pass. One CLEAN independent exact-head review confirms runtime `2a91943`, font hashes/licenses, image dimensions/encoding, metadata, links and the scoped behavior. Final exact-head build completes 316/316 prerenders and 153 sitemap URLs. Browser checks show one H1 and no horizontal overflow for About/Quality at 360/390/768/1440px, vet-costs at 390/1440px and Home at 390px. Blocked-brand-font and blocked-hero tests keep About readable and Quality's 400px layout reservation/alt text available. No real form submission, external conversion or GPS permission was used.

Handoff: normal built previews are http://127.0.0.1:4173/about and http://127.0.0.1:4173/quality-promise, with About visibly selected. The measurement server, generator and raw reports were removed after recording evidence; no probe enters production HTML. Temporary blocking/cache/viewport overrides are cleared. Only current delivery screenshots live outside the workspace. Unchanged backend/operations reuse M4's 177-test checkpoint, not a new run. No push/deployment. Existing live Maps and operational gates remain open; verify static font/image delivery and cache behavior on release. Roll back M14/About to `b124c38` and rebuild, preserving private records and the user-owned catalog.

### M15: JSONL deduplication scans grow while locks are held

Files: [submission_logs.py](</Users/aliemreozen/Documents/Vet Directory/api/submission_logs.py>); [submission_index.py](</Users/aliemreozen/Documents/Vet Directory/api/submission_index.py>); [storage regressions](</Users/aliemreozen/Documents/Vet Directory/api/tests/test_submission_index.py>); [synthetic benchmark](</Users/aliemreozen/Documents/Vet Directory/api/benchmarks/benchmark_submission_logs.py>); [static publisher](</Users/aliemreozen/Documents/Vet Directory/deploy/publish-static.py>); [publisher regressions](</Users/aliemreozen/Documents/Vet Directory/deploy/test_publish_static.py>); [storage operations](</Users/aliemreozen/Documents/Vet Directory/api/notification-reliability.md>).

Root cause: every projection append used an unbuffered full-file JSON parse while holding the data-file lock. H1-H3's canonical transactional outbox/budget database already solved different acceptance/delivery problems and remains unchanged. M15 adds a rebuildable per-log SQLite index of hashed string identities and JSONL byte receipts, with FULL transactions and a stable sidecar lock acquired before opening the data file. Every indexed duplicate is verified against the real line. New data and its parent directory are synced before saving a receipt. Unexpected file identity/size/time changes or identity-field changes force a rebuild; unavailable/corrupt indexes fall back to a buffered locked scan. Non-string identities preserve legacy Python matching. No notification or verification policy changes.

Private log/lock/index/journals use 0600; unsafe links are refused and diagnostics omit identities/payloads. Git ignores the sidecars, and static publication refuses them before changing the active release. The cache is not anonymized and is not protection against a hostile same-UID local process. The runtime directory must remain trusted and local. First use/invalidation still costs O(N) under lock; warm SQLite lookups avoid N JSON decodes. Rebuild reads use a 64 KiB buffer, 1,000-row SQL batches and memory for the current parsed line. No automatic deletion or retention/archiving policy is introduced without a separate decision.

Synthetic local benchmark, Python 3.14.2, five repeats, median wall milliseconds. Baseline is pre-M15 head `958accb`; first operation includes cache construction in the updated version. These are not live-user/p95/throughput or power-loss guarantees.

| Synthetic rows | Baseline duplicate | Indexed duplicate | Baseline append | Indexed append | Indexed bootstrap |
|---|---|---|---|---|---|
| 1,000 | 24.823 ms | 0.624 ms | 24.394 ms | 0.808 ms | 5.868 ms |
| 50,000 | 1,290.526 ms | 0.688 ms | 1,294.594 ms | 0.869 ms | 215.483 ms |
| 200,000 | Not measured | 0.560 ms | Not measured | 0.823 ms | 1,017.666 ms |

Warm duplicate parsing is one JSON line and new append parsing is zero, versus 50,000 and about 50,002 respectively at the larger baseline. The standalone benchmark accepts no private log path, imports neither Flask nor dotenv, uses example.test records and deletes its temporary directory. It never reads real evidence or sends mail.

Verification: six initial RED cases preceded storage implementation; seven publication-guard cases reproduced sidecar publication before its correction. All 214 backend/deployment/maintenance tests pass, including 30 new index cases and seven new publication cases. Coverage includes multi-process/thread contention, hard death after durable write or during a receipt transaction, partial/zero writes, file/directory sync failure, bootstrap/receipt failure, cache corruption/permission failure, stale/misdirected hits, external append/truncate/rewrite/replace, malformed history, first-match legacy classification, typed fallback, private journals, descriptor cleanup and coordinated replacement. A hard death mid-line preserves the tail and fails closed rather than claiming automatic repair. SMTP is mocked and accepted data remains untrusted pending review. The one independent read-only review of exact runtime `c9a6dc9c689ca6cc1ee75bcb10342205efc14b22` returned CLEAN with no actionable P0/P1/P2. The reviewer ran 40 focused index/publisher cases and confirmed the green 214-test suite. Root additionally verified all 44 index/existing-log/publisher cases on the frozen runtime.

Safety/handoff: no UI change or new visual preview is needed for this backend-only item; the M14 local previews remain the current frontend. Byte-identical frontend evidence remains 848 tests, lint, TypeScript, 316 prerenders and 153 sitemap URLs, not rerun here. Existing ports/services, catalog and private records are untouched. No new package, migration, timer activation, provider call, API submission, push or deployment. Follow the coordinated-lock protocol in the operations guide; pause/restart all old writers before any future replacement. Archives do not silently become part of active-file deduplication. Rollback M15's projection modules to local baseline `958accb`, preserving private records and retaining the publication guard; this is not a verified live rollback identity.


## Lower-priority original issues

| ID | Original item | Current status | Deployed |
|---|---|---|---|
| L1 | Shared design system and semantic heading consistency | Partial | No |
| L2 | Site-wide touch targets, external-link cues and landmark names | Partial | No |
| L3 | Newsletter capture versus actual delivery/unsubscribe operations | Open | No |
| L4 | Admin local save/export workflow and dialog/draft safety | Open | No |

### L1: Shared design system and semantic heading consistency

Files: [index.css](</Users/aliemreozen/Documents/Vet Directory/web-app/src/index.css>); [VetCard.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetCard.tsx>); [ArticleHeader.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/ArticleHeader.tsx>); [Contact.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Contact.tsx>).

Remaining work: H9 introduced surface/status colour tokens. Finish consistent spacing, radii, heading/button variants and semantic heading order across directory, city, district and guide templates. Preserve approved compact cards; see A3 for decision-signal hierarchy.

Closure checks: Compare representative templates at 360/390px and desktop; check one meaningful h1, appropriate section nesting, focus styling and unchanged approved structure. Tiny text or skipped heading levels are not automatically AA failures.

### L2: Site-wide touch targets, external-link cues and landmark names

Files: [Header.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Header.tsx>); [Footer.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Footer.tsx>); [TableOfContents.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/TableOfContents.tsx>); [ConfirmEnglish.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/ConfirmEnglish.tsx>); [AffiliateCallout.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/AffiliateCallout.tsx>); [AffiliateBanner.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/AffiliateBanner.tsx>).

Remaining work: H8 fixed primary directory navigation, radius/service and pagination targets; H9 improved footer text. Finish small inline contribution/TOC/refine targets, clear navigation names and new-tab indicators. Keep appropriate rel attributes and the directory session.

Closure checks: Measure real target boxes and check keyboard/screen-reader names. Validate affiliate links without following them or creating test clicks. 44x44px is the project target and WCAG 2.1 AAA guidance, not a blanket AA requirement.

### L3: Newsletter capture versus actual delivery/unsubscribe operations

Files: [NewsletterSignup.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/NewsletterSignup.tsx>); [main.py](</Users/aliemreozen/Documents/Vet Directory/api/main.py>); [notification operations](</Users/aliemreozen/Documents/Vet Directory/api/notification-reliability.md>).

Remaining work: Document what subscribing currently does, how periodic updates will be produced/sent, and how manual unsubscribe requests are processed. Add confirmation/subscription management before scaling campaigns if that workflow is approved.

Closure checks: Keep the agreed wording periodic. Verify clear consent, retention/deletion and unsubscribe expectations without claiming an existing automated newsletter platform, self-service unsubscribe endpoint or automatic double-opt-in.

### L4: Admin local save/export workflow and dialog/draft safety

Files: [Admin.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Admin.tsx>).

Remaining work: Make browser-memory save versus downloaded export versus server persistence explicit. Guard storage failures and unsaved edits; complete modal keyboard/focus behavior.

Closure checks: Test refresh/logout/navigation with drafts, denied storage, export and Escape/focus restoration. Do not turn a browser-side access code into authorization for future protected API writes.


## Additional original-audit findings omitted from the consolidated numbering

These were present in the detailed source audits. A IDs are assigned here for tracking only; they are not a claim that these IDs existed in the original list and do not silently change the approved delivery order.

| ID | Finding | Original severity | Status | Deployed |
|---|---|---|---|---|
| A1 | Unknown or invalid evidence dates display an invented 2025 | Medium / P2 | Deployed and live-verified; all confirmed cards last checked2026 | Yes |
| A2 | Recommendation form offers only four named cities | Medium / P2 | Deployed and live-verified | Yes |
| A3 | Card decision signals compete with contribution metadata | Medium / P2 | Deployed and live-verified | Yes |

### A1: Unknown or invalid evidence dates display an invented 2025

Files: [verifiedLabel.ts](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/verifiedLabel.ts>); [VetCard.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetCard.tsx>).

Ali clarified that2026 is the directory's last checked year for every confirmed listing, not merely a fallback. All confirmed cards now say Last checked:2026, using explicit DIRECTORY_LAST_CHECKED_YEAR rather than historical source dates or the current calendar. The stored source dates remain intact for provenance; they no longer determine this display label. Unconfirmed listings still invite booking-time confirmation and do not acquire a check-year claim. No catalog dates, evidence types or verification statuses were changed. This clarification supersedes the earlier fallback-only interpretation.

Closure checks: Consistent owner-confirmed2026 check year across old/recent/empty/invalid/future source dates, with unchanged source data/statuses and no check-year claim for unconfirmed listings. The year must change only after another confirmed directory review, not automatically with the calendar.

### A2: Recommendation form offers only four named cities

Files: [Contact.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Contact.tsx>); [city alias handling](</Users/aliemreozen/Documents/Vet Directory/web-app/src/utils/directoryFilters.ts>).

Implemented sorted unique choices from the same active-displayable catalog used by the directory, excluding closed and canonical-alias-only entries and empty/Unknown cities. The real selector has65 cities plus placeholder/Other. Typed Other entries reuse the directory's English/German alias resolver on submission; genuinely new cities remain available. Named-city submissions omit hidden Other text without erasing the editable draft. Existing practice-owner identity, validation and failure recovery remain intact.

Closure checks: Test cities beyond Berlin/Hamburg/Frankfurt/Munich, Other input, practice-owner context, unknown/new cities and validation.

### 2026-11-29T16:52:10+01:00 - A1/A2 local verification and handoff

Frozen runtime `9c1c24e52ba41d59e914d32aace92add3fe490c6` on
`codex/a1-a2-local-preview-20261129` passes891 frontend tests across133 files,
lint, TypeScript/Vite,316 prerenders and153 sitemap URLs. RED regressions preceded
production changes; fixture-label/router corrections are not claimed as product
failures. A later RED case reproduced hidden Other text leaking into a named-city
payload before its bounded normalization fix. One custom exact-head reviewer
returned CLEAN and ran49 focused tests. No repeat independent review is needed
for this documentation-only handoff.

Browser proof: desktop1460px and mobile390px have no horizontal document overflow;
the selector exposes all65 active cities and Other, Leipzig selection works,
Other reveals its input, and a synthetic local503 retains all entered fields.
The preview rejects all API submissions locally and writes no live records or
emails. Synthetic fields were cleared after testing. Actual Maps remains healthy
on the previously authorized exact `http://127.0.0.1:4173` origin; key restrictions
were not changed. Card check labels and recorded2025/July2026 dates render without
expanding the approved cards. The invalid-date fallback is exercised with synthetic
tests, not by inserting a fake practice into the real catalog. Viewport overrides
were cleared and both local preview tabs were left open for Ali.

Preview: `http://127.0.0.1:4173/contact?topic=submit_vet` and
`http://127.0.0.1:4173/?city=Leipzig`. Replaced only this task's identified old
read-only preview process on4173; no unrelated port/service was stopped. Removed
temporary configuration/dependency symlinks and the build-generated internal CSV
after verification; retained the required local build/server for the preview.
API/deploy/policy/catalog bytes remain identical to live `fcff71f`; the earlier257
backend/operations tests are reused rather than claimed as rerun. No push,
deployment, VPS mutation, real submission, SMTP, affiliate click or indexing.
Local rollback is the isolated pre-change `589188f` baseline; production remains
`fcff71f` with all email/IndexNow holds unchanged. Obtain preview approval before
any deployment. A3 and L1-L4 remain open/partial as recorded.

### 2026-11-29T17:00:01+01:00 - A1 check-year clarification verified locally

Ali explicitly corrected the fallback-only interpretation. Runtime
`550e3b93c662a156685b33fcc8b67765de1f4299` now uses a fixed owner-confirmed
directory review year on every confirmed card: Last checked:2026. Removed the
unused historical date formatter and its obsolete formatting tests; parameterized
card tests instead cover old/recent/empty/invalid/future source dates and unchanged
listing data. Seven intended assertions failed before the correction. All887
frontend tests/133 files, lint, TypeScript/Vite,316 prerenders and153 sitemap URLs
pass. One focused exact-head custom reviewer returned CLEAN with31 passing cases.
A2, API/deployment/policies and the catalog are byte-identical to the previous
reviewed local candidate; no fresh backend or delivery proof is claimed.

Refreshed the same open local directory tab and observed ten confirmed Leipzig
cards all showing Last checked:2026, with no old Evidence checked labels. Desktop
1460px and mobile390px have no horizontal overflow; existing Maps still loads.
Cleared viewport overrides and retained the local preview for Ali. The read-only
preview still rejects API writes. No submission, source-date mutation, provider
restriction change, push, deployment or VPS mutation. This supersedes only the
fallback/display-date policy in the16:52 handoff; its A2 verification remains
valid. Local rollback baseline is `c3500ed`, without losing A2; production remains
`fcff71f` with the email/IndexNow holds unchanged.

### A3: Card decision signals compete with contribution metadata

Status: Deployed with Ali's approval at0881ad5; see the18:02 live rollout entry.
The local-only handoff below is retained as historical test evidence.

Files: [VetCard.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetCard.tsx>); [VerificationBadge.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VerificationBadge.tsx>); [ConfirmEnglish.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/ConfirmEnglish.tsx>).

Local implementation: Full-width practice name, quieter neighborhood/distance, distinct emergency scope, readable English evidence with a restrained source badge, primary contact actions, then a quiet patient/practice contribution row and secondary check/report metadata. Duplicate city/district chips are omitted. Source labels, full evidence wording, strict emergency classification, 2026 check-year policy and submission behavior are preserved. Card padding/radii are not increased; actions retain44px minimum targets. Named card-container sizing prevents narrow city-grid cards inheriting desktop-wide contribution widths. Evidence flows below its source badge instead of being trapped in a permanent narrow column.

### 2026-11-29T17:48:09+01:00 - A3 local verification and preview

Runtime `a251c09e0abdcabf8fc37208d5e3bb88ee6f13df` on `codex/a3-card-hierarchy-preview-20261129` passes898 frontend tests/134 files, lint, TypeScript/Vite,316 prerenders and153 sitemap URLs. Seven initial hierarchy RED cases, container-width RED cases and a final long-evidence RED case preceded their fixes. One exact-head custom reviewer returned CLEAN for `d6da487` after39 focused cases. A later small evidence-flow regression found by city-grid measurement was corrected test-first and self-reviewed; no duplicate independent review was run for that low-risk CSS delta.

Browser comparison:88 card/viewport cases at360/390/768/1440px across homepage Leipzig listings, long Berlin and unconfirmed Hamburg names, and all13 Leipzig city-grid cards. All measured widths are unchanged and heights are6.15625-79.875px shorter than the existing baseline, with no horizontal overflow. Cases include absent contact details, mobile practices, emergency/non-emergency and long official evidence. Source tooltip opens, Escape sets expanded=false and Tab proceeds to the call action. Measured principal desktop actions are44px; mobile wrapping and visible focus are checked. Maps remains healthy. A synthetic local503 confirmation failure communicates that nothing was submitted without changing the evidence badge; no live submission or email was generated. This is bounded card QA, not a whole-site accessibility certification.

Existing authorized read-only preview remains at `http://127.0.0.1:4173/?city=Leipzig`; `/api/*` returns503 with no submission. Temporary viewport overrides are cleared. Keep the build/server for Ali's review; remove only task-created config/dependency symlinks and generated internal CSV. API/catalog/deployment/policy bytes are unchanged, so prior257 backend/operations cases are reused, not rerun. No push, deployment, VPS/provider setting, real form, external contact, affiliate click or indexing request. Live remains `9461ffd` with public notification delivery held, confirmations disabled and IndexNow off. Local rollback baseline is `8a9e55a`, without resetting the other chat's work. A3 awaits Ali's local approval; L1-L4 remain separate/partial.


## X1: cold-load Maps/blank-page investigation

Status: **Reproduced Maps failure fixed locally and previewed; original cold-load investigation and healthy live SDK gate remain open. Not deployed.**

Files: [Home.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/pages/Home.tsx>); [GoogleMapsProvider.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/GoogleMapsProvider.tsx>); [MapsErrorBoundary.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/MapsErrorBoundary.tsx>); [MapUnavailable.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/MapUnavailable.tsx>); [VetFilters.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/vet/VetFilters.tsx>); [Map.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/Map.tsx>); [PlaceAutocomplete.tsx](</Users/aliemreozen/Documents/Vet Directory/web-app/src/components/PlaceAutocomplete.tsx>).

The original audit observed one cold blank load alongside a Maps SDK error, followed by recovery on reload. That observation alone did not prove a root cause. Later local testing confirmed localhost referrer/authentication rejection and exposed raw SDK error UI in some paths. H7 now retains readable snapshots, bounds route preparation and provides recovery, but does not establish that every Maps failure or the original blank-load cause is fixed.

2026-11-23 M3 preview evidence: at 1280px, localhost referrer rejection was followed by an SDK marker getRootNode exception and the route-level This page could not open recovery UI. The list did not remain independently usable in that path. Reloading at 390px without map activation kept the list usable and allowed safely intercepted confirmation testing. This is a reproducible desktop failure path, not proof that the original cold blank load has the same cause. Isolate Maps failures before claiming robust desktop degradation or releasing that path; no key restriction was relaxed and no map code changed in M3.

Subsequent X1 implementation `c8fa2aa`: stable local boundaries contain map/marker render, effect, cleanup and optional Places/lazy-module errors. Native text-search fallback retains the Home-owned draft; the map slot keeps a readable status and external Maps option. An APIProvider status bridge observes FAILED/AUTH_FAILURE without overwriting or deleting the SDK's global authentication callback. Failures do not auto-retry on ordinary filtering. The existing list tree remains mounted; no credential, CSP, consent or provider ownership refactor was made.

Verification: seven initial RED failures reproduced the gaps before production changes. All 669 frontend tests across 115 files, lint and TypeScript pass; nine focused X1 tests passed in the CLEAN independent exact-head review. Tests preserve list/field node identity, scroll offset, unaffected focus/drafts, pagination and URL attribution, and cover render/effect/cleanup/Places/lazy failures plus SDK status/callback ownership. The final production build completed 316/316 prerenders and the same 153-URL sitemap. Backend/operations bytes remain unchanged at their 145-test green checkpoint.

Browser evidence: both the real localhost key rejection and a temporarily blocked Maps script now leave the list and native search usable in the production build. The blocked Script request was observed with the browser's inspector-blocked reason. Filtering from four Berlin emergency cards to Valera retained URL state and one result; typed Hamburg search reached the expected zero-result state while preserving the practice filter, and Back recovered the previous query. At 360/390/768/1280px, no horizontal document overflow or route-level failure UI appeared. Blocking/cache/viewport test overrides were cleared, and the final preview retains one usable Valera card after real authentication rejection. No form, external map/affiliate link, email, geolocation permission or indexing request was submitted.

Remaining gates: authorized successful Maps/Places/camera/marker integration and further evidence about the original one-off cold blank load. The fix contains the reproduced optional-widget failure paths, not arbitrary page/provider-module faults or all global asynchronous exceptions. Do not weaken CSP, expose credentials or broaden key restrictions merely to make a preview pass.

## Release gates separate from issue closure

### 2026-11-28 release preparation and newly reproduced desktop issues

Preparation is local only. Source checkpoint e86efdd was exported without secrets
to a disposable directory and passed 848 frontend tests, lint, TypeScript and
316/316 prerenders with 153 sitemap URLs, including a repeat using Node 22.23.4.
The exact Node archive was downloaded from nodejs.org and verified against its
official SHA-256; no global runtime was replaced. Puppeteer's pinned Chrome
156.0.8078.47 was missing and installed into its normal browser cache. These
environment prerequisites were not application fixes.

Ali subsequently approved the catalog review/inclusion. Commit 5862957 preserves
the exact existing blob 7bf308af1795fcba9dcb26f48460243d4909c5bb. Structural review
finds no added/removed practices and one semantic delta: one pending Apelt site
confirmation, without changing authoritative evidence, status or date. The new
regression fails against the prior committed data and passes with the approved
catalog. Raw line-ending churn is not presented as hundreds of content changes.

Ali then reported live blank scrolling and a missing local desktop map. The live
site was reproduced at a measured 1280x720 CSS viewport: body/root are 720px tall,
the outer document is 6227px tall and scrolling over the header reaches y=5507.5
while the inner listing pane stays at scrollTop=0. Its footer's absolutely
positioned hidden newsletter labels have no positioned ancestor inside that
scroll pane. A temporary inspector stylesheet adding position:relative to the
pane reduced document scrollHeight from 6227 to 720. Removing it restored 6227;
the test tab was reloaded/closed with no server change. This is a confirmed live
layout defect, not a new field-CLS or indexing claim. The local newsletter form
already has relative containment and the approved H8 document-flow layout; add a
regression and recheck actual document/footer geometry before release.

The user's Chrome reports zoom=1.5 and a 973px CSS viewport, despite a 1460px outer
window. At that width the local map has display:none because the xl breakpoint
is 1280px. Do not blame the user or silently change browser zoom. Ali chose a
List/Map switch rather than a permanently stacked map. The local implementation
preserves wide split view and uses explicit compact Map activation without
turning on Places. List drafts/query/page and list offset are retained; marker
selection does not scroll to a hidden card. View controls are named native
buttons with pressed state, valid panel relationships, focus rings and 44px
minimum targets. New focus recovery handles provider reparenting without moving
focus away from a different active element. Empty/error maps retain List recovery.

Eleven initial switch/hook assertions failed before implementation; a further
failing regression reproduced keyboard focus falling to body on provider mount.
Current combined suite passes 861 frontend tests in 132 files, 51 focused
switch/SDK/map/newsletter cases, lint and TypeScript on Node 22.23.4. A complete
combined production build, browser checks and one frozen-head delta review follow.
The supplemental React rule files were not bundled, so the available main skill
and established application tests guided conditional SDK loading and cleanup.

The single independent exact-head review of 43d091fc2aa770d4d1b9c7fbb663eec7983d96cc
ran 196 relevant cases and found one P2: an unconsumed focus request plus an
inline callback ref could refocus Map during a later error rerender. Two new
RED regressions reproduce that and the loading-to-ready reparent lifecycle.
The correction uses a layout effect scoped to view/readiness, keeps focus intent
through the loading fallback, then consumes it when the provider is ready. A
different active element is not displaced. All 863 frontend tests, 53 focused
cases, lint and TypeScript pass. This P2-only delta is self-verified, not a second
independent CLEAN review. The final corrected build/preview follows.

Normal project configuration removes the provisional missing-key error, but the
real local preview now reports RefererNotAllowedMapError for
http://127.0.0.1:4173/. The failed-origin map fallback is readable; healthy Maps,
Places, real cluster selection and focus remain an explicit R3 gate. Do not
confuse the corrected visibility control with provider authorization.

Final corrected runtime: `8f477d77880a59713c6a1965ee53ab8118fe753b`. All 863 frontend
tests in 132 files, 53 focused cases, lint, TypeScript and the complete build pass
on Node 22.23.4. Output contains 316 prerendered pages, 153 sitemap URLs and ten
real homepage cards. The active read-only preview is an identical 441-file copy,
with aggregate path/content SHA-256
`9f6567034ace9da812788156673ec1cdfeb433ecdc1f7218402093f933dfd081`.
Unchanged backend/operations reuse the freshly green 214-test checkpoint.

Final browser checks at 360/390/768/973/1280/1460px show one homepage H1, ten cards
and no horizontal overflow. Compact controls measure 44px high and are available
below 1280px; wide screens retain the split view. At 973x514, native Enter opens
a 290px map panel with Map focused; returning to List retains the draft/Berlin
query and focuses List. The rejected-origin fallback and empty-map/List/Clear
filters recovery work without API submissions. Test drafts and query were cleared.

The document extends only 112px beyond the footer at compact widths, reserved for
bottom navigation, and zero pixels at 1280/1460px. A native end-of-page scroll at
1460x900 reaches y=5136 with document height 6036 and footer bottom 899.75 in the
viewport, not a blank tail. Newsletter form positioning is relative. About,
Cologne and vet-costs at 390px each have one H1, no horizontal overflow or route
recovery error. This is scoped browser evidence, not a WCAG/device certification.

Both normal-config origins, http://127.0.0.1:4173/ and http://localhost:4173/,
receive RefererNotAllowedMapError. No spoofed referrer or provider changes were
used. Healthy Maps/Places/cluster/camera checks remain blocked. The localhost
test tab was closed; the final 127.0.0.1 preview is left open at default sizing
with blank draft and ten listings. Generic/scoped viewport overrides are cleared,
the original user zoom is unchanged, and earlier production inspector changes
were reverted. Native edge fixtures/containers are removed; no proof media or
test records were added to the repository.

Native edge verification: a temporary non-root, read-only, network-isolated
Nginx 1.30.8 container used the unchanged API snippet and exact four rate-zone
declarations. Official image digest was
sha256:8eb04fe3b385090e9aa02961f77398ad09b6bf33ab07f6669a5bb7acce22c0d3.
No host ports were published. Both fixture configurations pass native nginx -t.
All four unavailable endpoints return fixed 503 JSON/no-store; oversized input
returns 413 JSON; edge throttling returns 429 JSON plus Retry-After:60; synthetic
upstream 400, 429/Retry-After:7 and 503 JSON remain intact with interception off.
The fixture adapts only the surrounding HTTP listener and synthetic upstream,
not the API locations. It does not validate actual VPS TLS/includes, installed
Nginx version or production ownership. Containers were removed automatically;
remove temporary fixture sources after the final evidence is recorded.

Fresh read-only public observations: origin/main remains a1f932380ccc45d99f05b37abbab27e10f0faf12;
live release UUID remains df24bdb2fd834cb29123d7ef881a68bc; /api/health is OK,
the homepage returns 200 and www redirects 301 to the canonical host. HEAD checks
for Git/env/API source, JSONL, canonical/derived SQLite, lock and internal CSV
paths return 404. No private bodies were downloaded, and no actual VPS Git SHA,
backup or timer status is inferred from those checks. The 214 backend/deployment/
maintenance tests pass with temporary synthetic data and mocked SMTP. npm audit
reports zero known vulnerabilities at this check, not a security certification.

These R labels track release work only; they do not renumber the original audit:

| Gate | Current evidence | Remaining action |
|---|---|---|
| R1 Catalog inclusion | Approved, reviewed and included in final 8f477d7 build; exact blob retained | Complete locally; no trust promotion |
| R2 Blank scroll and compact map access | Approved preview retained unchanged; 863-test build and browser/keyboard/geometry checks pass; review P2 corrected and self-verified | Verify live after the controlled rollout; production defect remains until then |
| R3 Healthy Maps/Places integration | Exact 127.0.0.1:4173 origin authorized on 29 November; real tiles, Places neighborhood selection, cluster picker, info windows and List/Map state retention verified | Scoped local integration gate passed; no GPS/physical-device or production rollout claim; localhost remains unauthorized |
| R4 Installed edge configuration | Actual VPS Nginx syntax/public-root validation pass; site config and root-owned helper match reviewed files; installed API snippet matches old a1f9323, not candidate | Install the reviewed candidate API snippet in an approved window, rerun nginx -t and validate before reload; leave other-site warnings out of scope |
| R5 Storage and notification operations | Private backup and permission repair verified; queue-only cutover selected; mandatory hold/persistent confirmation policy prepared and reviewed; 257 backend/ops tests pass | Install only during approved rollout; recheck backup, drain old writers, enforce >=1hour public-mail hold, validate storage/counts; keep delivery activation gated |
| R6 Live release and rollback attribution | VPS HEAD and success marker are a1f9323; current static release ID matches live response; retained release and older rollback inspected; poller enabled every 2 minutes | Baseline identified; preserve it immediately before approved rollout and recheck no concurrent deploy. No actual restore has been exercised |
| R7 Indexing side effects | Fixed locally at f739395: IndexNow is skipped unless ESV_SUBMIT_INDEXNOW is exactly 1; isolated manual/poller deployment-flow tests and independent review pass | Not deployed; preserve the default or explicitly set ESV_SUBMIT_INDEXNOW=0 for a no-indexing rollout; separate indexing approval is still required to opt in |
| R8 Deployment authority | Preview/preparation and release choices approved: queue public mail >=1hour, keep confirmations/IndexNow disabled, exclude new article/affiliate work | Final live-execution confirmation is still required; do not push or mutate production merely from this preparation record |

During the 28 November preparation, no root-owned configuration, DNS, key restriction, billing, consent policy,
live service, submission, notification or indexing state was changed. The local
preview is read-only and deliberately rejects API writes rather than forwarding
them to the unrelated macOS process on port 5000. No claim that local source
changes have fixed the current production layout until rollout is verified.

### 2026-11-29T15:27:00+01:00 - Authorized local Maps integration

Ali explicitly approved adding only the exact preview origin and testing without
deployment. Added `http://127.0.0.1:4173` to the existing browser referrer allowlist.
The original `englishspeakinggermany.online` entry and all ten API targets remain
byte-for-byte unchanged in the restrictions metadata comparison. No key value was
revealed, rotated or copied; no billing, CSP or API-enablement changes were made.

The Cloud Console save dialog warned about active Geocoding API usage. That save
was cancelled and a reload confirmed the original allowlist was still saved.
The authenticated CLI's `--allowed-referrers` operation uses only the
`restrictions.browser_key_restrictions` field mask; it avoided resubmitting API
targets. Before/after metadata comparison confirmed exactly one added referrer
and no other restriction delta. Rollback is to remove only the new loopback
origin, retaining the original production referrer and API targets.

Using the unchanged final runtime `8f477d7` and existing production-style build:

- Real Google map tiles and clustered practices render on the authorized origin.
- At 973px, keyboard List/Map switching retains the Berlin URL filter and an
  unapplied Charlottenburg draft, with focus returning to the chosen switch.
- At 1100px, card selection opens the matching practice info window on Map.
- Real Places suggestions for Berlin Charlottenburg can be chosen with keyboard;
  the resulting label, coordinates and 25km radius appear in the URL and map.
- A 22-practice cluster opens its chooser. Selecting Tierarztpraxis Anne Gamalski
  opens its actual info window; List then marks the same practice selected.
- Declining analytics, reloading at 390px, and opening Map still works. No Maps
  script is loaded on that compact cold List view before Map is chosen.
- 360/390/768/973/1100/1460px checks show no horizontal overflow in the exercised
  states. Compact switch buttons are 44px high; wide layout hides the switch and
  retains the side-by-side map. Temporary scoped viewport overrides were cleared.
- All 863 frontend tests in 132 files passed again on Node 22.23.4 (14.63s).
  Backend/runtime bytes were unchanged; no new backend run is claimed.

The preview was restarted only after confirming port 4173 was free. It binds to
127.0.0.1 and rejects API requests, with no proxy to the unrelated port 5000.
The local preview is left open at its root with no test query or draft. Its
analytics preference is now declined. No screenshots or fixture data were saved
in the repository. No GPS permission, real submission/email, affiliate visit,
indexing, push, deployment or live application change occurred. R4-R8 remain open;
this is not blanket release approval or cross-browser/device certification.

### 2026-11-29T15:37:46+01:00 - Read-only VPS and notification preflight

SSH verified host srv1208143. The checkout, cached origin/main and successful
deployment marker all identify `a1f932380ccc45d99f05b37abbab27e10f0faf12`; the tracked
worktree is clean. The current public-site link points to
`site-releases/release-h13yl4en`, whose release ID
`df24bdb2fd834cb29123d7ef881a68bc` matches the public response. Its index and 14
referenced assets exist. This combines observed source markers and served-artifact
identity, not a cryptographic build-to-commit attestation.

Preserve that current healthy release as the next rollout's static rollback
baseline. The older previous-public-site points to `site-releases/rollback-e4dbb47`;
its index and 13 referenced assets exist but its release ID is absent. Source
commit `e4dbb4726a05aa8f4f7e874e33d43a9c2cdb210e` exists. Neither static nor API
restore was attempted. Never revert Nginx to a source checkout or discard new
canonical submissions during rollback.

The actual esv-deploy.timer is enabled/active and polls every two minutes, with
the service running as englishspeaking and its last result successful. The
service was inactive and no exclusive deploy lock was held at the check instant.
The installed poller and validation helper match reviewed hashes; service/timer/
runtime drop-in are root-owned 0644 and the helper/poller are root-owned 0755.
The site-only Node 22.23.4 runtime path is configured and the binary exists.
No fetch, push, timer pause, deployment or restart was run by this preflight.

Nginx 1.24.0 passes nginx -t and the exact reviewed isolated-public-root helper.
The root-owned site config matches the candidate. The installed API snippet is
root-owned 0644 under a root-owned 0755 directory, but its hash matches a1f9323,
not the candidate M3 snippet. The four ESV rate-limit zones are present. Global
syntax warnings concern other hosted domains and were not changed. API health
is OK; Gunicorn is loopback-only at127.0.0.1:5000. HEAD checks for Git/env/source,
canonical SQLite, confirmation JSONL and internal CSV paths return404. These
checks do not simulate unavailable upstreams or certify unrelated sites.

Live storage/notification metadata only, without opening submission payloads:

- api/.env is app-owned0600. Its explicitly selected non-secret confirmation
  email flag is false, with no systemd override for that flag. Preserve it.
  The public/confirmation budget values are unset and use source defaults10/5.
- api/confirmations.jsonl is root:root0644, regular/single-link and19664bytes.
  A test as englishspeaking confirms read access but no write access. This is a
  concrete release blocker for both existing append behavior and candidate
  private-file handling. No chown/chmod or test write was performed.
- The app owns the API directory and has directory write permission under the
  installed ReadWritePaths. The filesystem is local ext4 with about100GiB free.
  This is permission/filesystem evidence, not a create/fsync durability test.
- Newsletter log, legacy budget receipts, canonical submission SQLite and the
  new projection/store modules are absent at the observed deployed revision.
  Do not run the candidate CLI against live paths merely to create them.
- Retry service/timer are not installed. No production pending-count dry-run,
  SMTP delivery or historical replay was attempted.
- /var/backups/esv contains three9November configuration/source/static backup
  directories, protected0700. Metadata inspection did not establish an API
  environment/submission-data backup or verified restore. No claim is made about
  unseen Hostinger/provider snapshots. No private archive or credential contents
  were opened and no private data was copied off the VPS.

Local verification: all214 backend/deployment/maintenance cases passed again in
1.73s with temporary fixtures/mocked SMTP. A separate synthetic-only SQLite online
backup/restore rehearsal checked integrity, complete records, lease/suppression
state, preserved hourly budget and0600 backup permissions. Its0700 temporary
directory was removed. This proves the method, not a current production backup.

Ordered remaining rollout gates, not executed authority:

1. Approve a private current backup of the API environment, confirmation log and
   any then-existing canonical database/receipts. Validate it in a private restore
   location before repairs; use SQLite's online backup API for an open database.
2. Approve a targeted app-owner/0600 repair of only api/confirmations.jsonl after
   its backup is verified. Recheck regular-file/single-link properties and app
   access. Record original metadata and preserve bytes, evidence, directory
   records and kill switch; an ownership change necessarily changes inode ctime.
3. Approve the rollout window and pause the poller before any push. Gate write
   endpoints for the documented old-budget transition rather than silently reset
   counters. Install only reviewed root-owned API snippet/configuration changes.
4. Ship all new API modules together and coherently restart old API/retry writers.
   Install notification units without sending mail; only enable the timer after
   storage, budgets, suppression, count-only dry-run and designated synthetic
   delivery gates have explicit approval. Never replay historical records.
5. Resolve the unconditional IndexNow step before invoking deploy.sh under a
   no-indexing plan. Present exact rollout/rollback commands for final approval.

The application and VPS were not changed by these checks. Only this repository's
evidence documentation was updated. No deployment, private backup/restore,
permission repair, Nginx reload, service/timer mutation or email has occurred.

### 2026-11-29T15:43:35+01:00 - Approved private backup and permission repair

Ali explicitly approved a private VPS backup, verification and only the confirmation
log ownership/mode correction, with confirmation emails disabled and no deployment.
Created `/var/backups/esv/submissions-20261129T144221Z-9fmx9hop` outside all public
roots. The directory is root-owned 0700; its .env and confirmations.jsonl backup
files, manifest.json and repair-verification.json are root-owned 0600.

Existing file locks provided per-file consistent copies. Source identity/metadata
and byte hashes were compared with each backup, then independently restored private
copies were checked by hash and size. Absent optional newsletter/legacy budget
files and canonical SQLite were recorded rather than created. No private contents
or hashes were printed, downloaded or committed. This is a verified local-VPS
file backup, not an off-host disaster-recovery snapshot or an atomic multi-file
transaction snapshot. The two disposable restore copies were removed after
verification; original backup files and manifests remain.

Only after the backup passed, confirmations.jsonl was rechecked against the exact
snapshot under its data-file lock, then changed from root:root 0644 to
englishspeaking:www-data 0600 using its verified open file descriptor. Inode,
bytes, size and mtime stayed unchanged. Ownership/mode changes necessarily change
ctime. A real englishspeaking process successfully opened the log with append
permissions and wrote zero bytes. An unrelated nobody process cannot read it.
The app user cannot read the root-only .env backup.

The live environment file remains byte-identical and its existing confirmation
email disablement remains false. No record was appended, imported, replayed,
promoted or deleted. No SMTP/API submission, code deployment, Nginx reload,
service restart, timer change, indexing or push occurred. API health remains OK,
the public log URL returns404, and the source revision remains a1f9323. Auto-deploy
remains active; notification retry units remain absent.

Rollback for this metadata-only repair is to restore only the original uid/gid
and mode from the private manifest under the log lock, without copying an old
backup over later submissions. The original values were root:root 0644; restoring
them would intentionally reintroduce the write failure and should only happen
under explicit operator direction. Keep this backup private; refresh/recheck it
immediately before rollout if live data changes. Remaining worker/budget/mail,
Nginx-snippet, IndexNow and deployment-approval gates are unchanged.

### 2026-11-29T15:55:01+01:00 - IndexNow opt-in and isolated deployment-flow tests

Ali approved making IndexNow optional and testing deployment without deploying.
Runtime `f739395cabf3509b593ee4ebf9da19a0ce559e45` changes only the IndexNow block
in deploy.sh: unset, empty and all values except exact `ESV_SUBMIT_INDEXNOW=1`
skip the provider script. An explicitly opted-in provider failure is still
non-fatal. Indexing remains after public release/private-path/health checks and
before final success-marker recording. The rollout guide documents explicit0
for no-indexing operation and keeps direct submission a separate approval.

The new deploy/test_deploy_flow.py exercises the actual deploy script logic and
actual poller/success-recorder in temporary fixtures. It changes only the fixture
copy's lock destination, not production lock behavior, and supplies a constrained
PATH of command mocks plus required safe local utilities. The environment omits
credentials; no host PATH fallback, real Git fetch/reset, build/install, provider,
sudo or service restart is used. Mock publication writes only the fixture's
synthetic release ID. Fixture directories are removed after each test.

After correcting an initial test-harness interpreter-path issue, RED showed nine
expected failures and17 unchanged-control passes against the original script:
eight disabled/unset values still invoked IndexNow, plus misleading failure text.
The minimal production change made all26 cases green. Two added poller cases
verify default skip, opt-in inheritance and no redeployment after a recorded
success. Sixteen fail-fast stages prevent indexing and success recording.

Final evidence:242 backend/deployment/maintenance tests pass in18.37s, all863
frontend tests in132 files pass on Node22.23.4 in13.88s, and the existing four
deployment-tracking frontend cases also pass in a focused run. Bash syntax and
whitespace checks pass. One exact-head custom reviewer independently ran28
deployment-flow cases and returned CLEAN for f739395, with no P0/P1/P2 findings.
No duplicate independent review was run. Frontend/API/maintenance runtime bytes
are identical to8f477d7; prior build and healthy local Maps evidence remain valid.

This resolves R7 locally, not on the VPS. No push, deployment, indexing request,
VPS connection/change, email, timer action or preview/UI change occurred. The
other release gates remain. Roll back only this isolated runtime commit if
explicitly required, retaining all earlier audit fixes and private data; note
that reverting it restores unconditional indexing, so it is not suitable for an
unapproved no-indexing rollout. Prefer a reviewed forward correction if needed.

### 2026-11-29T16:13:16+01:00 - Isolated release candidate and approved cutover design

Ali selected available forms after the API changeover with public notification
emails queued for at least one hour, and explicitly excluded the new article/
affiliate work. That work was concurrently committed as0275a35 on the shared
checkout and continued afterward. It was preserved, not reverted or included.
Created isolated branch `codex/release-reviewed-fixes-20261129` from8ddbd70 in
`/Users/aliemreozen/.codex/worktrees/esv-reviewed-release-20261129`. Moved only this
task's known changes there after byte comparisons, leaving the shared checkout's
separate work intact. Do not push the shared branch tip as this release.

Final reviewed runtime is `90380898ee1609bab91dcaa1ee03c48e2e1fc6d1`. The excluded
0275a35 is not its ancestor. Only cutover configuration/tests/runbook changed
after8ddbd70; the approved web UI, Flask/runtime storage code and opt-in deploy
script remain byte-identical. Therefore prior863 frontend tests,316 prerenders,
153 sitemap URLs and real Maps preview evidence apply to the unchanged UI, not
to the other checkout's newer work. No new frontend build/run is claimed here.

Two mandatory root-owned environment-file policies are prepared, not installed:
temporary notification-hold sets public attempts0 and confirmationsfalse; a
persistent last confirmation-disabled policy keeps confirmationsfalse after the
public hold is removed. Neither file contains credentials. They append to the
normal EnvironmentFile chain without clearing SMTP settings. Missing mandatory
files fail startup. Install only the approved assets/checksums from private
pinned staging, not a mutable/unreviewed checkout. The existing runbook contains
the target paths, fail-fast install commands and a fail-closed resume guard.

First review of68737f4 identified two P1 runbook gaps: old retry workers could run
before the hold, and removing the temporary hold relied only on the original
confirmation setting. Corrections stop/drain/verify retry units before staging
andT0, retain the persistent false policy, and require exact resolved environment
file order/root0600/non-optional policy with no UnsetEnvironment before and after
resume. RED regressions failed before these corrections; new synthetic guard
cases cover missing/true/optional/incorrectly owned/symlinked/overridden/unset
policy states. One permitted post-P1 delta review returned CLEAN for9038089 with
12 focused hold/guard cases. No further duplicate independent review is claimed.

Full isolated-release verification:257 backend/deployment/maintenance cases pass
in19.04s. Three queue-only tests verify existing behavior: accepted contact and
newsletter forms persist with no SMTP attempts/budget consumption, and zero
budget defers work until explicitly resumed. These are initially green
verification of unchanged code, not new production-code TDD. Hold asset tests
followed RED missing-assets then GREEN. Tests use synthetic records and mocked
delivery; no real form, recipient or SMTP call was used.

Additional read-only production checks: source stilla1f9323, legacy budget files
and canonical SQLite absent, repaired log mode0600, backup .env/log hashes still
match, poller active and deploy service inactive at observation. The confirmation
log contains155 JSON objects, no malformed/non-object rows and a complete newline
tail; no payload/identifier was printed and no evidence was promoted. Recheck all
of this at actual rollout; it is not a lock against future traffic/other actors.

Final execution sequence for approval: pause auto-deploy and drain old retry/API
writers; preserve backup/rollback; install reviewed snippet and mail policies;
deploy the exact isolated candidate non-root with IndexNow0; reopen valid form
acceptance with public mail queued; verify live release/security/storage/UI. T0
starts only after all old API/retry workers exit. Do not remove the public hold
or enable retries until >=T0+3600 plus separate recipient/delivery approval and
successful policy/storage checks. Keep confirmations disabled permanently unless
separately authorized. Delivery activation can remain an open gate after code
deployment; elapsed time alone is not permission to send.

No push, deployment, staging upload, service/timer/Nginx change or email occurred
in this preparation. Only local code/config/test/docs commits and read-only VPS
checks. The private on-VPS backup and ownership repair remain as previously
approved. Do not revert those repairs or private records when rolling back code.

### Next milestone: prepare one audit release candidate

Ali asked when the accumulated fixes will ship. After M15 review, prioritize this
bounded preparation over automatically extending L/A polish. Do not push, restart
services or deploy until explicit approval, because pushing may trigger the VPS
poller. Remaining lower-priority items stay tracked and need not all block release.

1. Inventory the H1-H9/M1-M15 commits, review outcomes, preview approvals and open
   release gates. Reconcile the user-owned uncommitted catalog with Ali before
   creating a clean, immutable candidate. Do not silently include or discard it.
   Earlier local builds used that working-tree catalog, so they are not proof of
   a clean commit-only release. About copy/visual approval remains with Ali.
2. Confirm the current production commit/release identity and rollback target
   using authorized read-only checks. A public UUID is not a Git SHA; the recorded
   24 November remote/public observation does not establish today's live state.
3. Run final candidate checks: full frontend tests, lint, TypeScript, prerender
   and sitemap validation, all backend/deployment/maintenance tests, then local
   representative desktop/mobile previews. Reuse unchanged historical evidence
   only where valid, not as a claim that a different candidate was tested.
4. Complete the live integration/operations gates below. Authorized healthy
   Maps/Places, clusters, shared-coordinate selection and keyboard focus remain
   unverified locally due to referrer rejection. Seek a narrowly authorized
   staging referrer or an approved safe integration-check plan; do not weaken
   keys or CSP silently. Validate edge configuration in isolation. Confirm
   private storage permissions, backup/restore, budget transition and worker
   rollout. A designated synthetic email delivery test requires approval.
5. Present the candidate, blockers, exact rollout and rollback procedure to Ali.
   Only then request deployment approval. During an approved rollout, preserve
   the last working release, private canonical DB/JSONL state, budgets and kill
   switches; ship all new API modules together, restart workers coherently and
   activate the notification timer only under its separately approved gates.
6. Verify the actual live release, public-path denials, API health/recovery,
   private storage/delivery controls, filters/maps/consent, static assets and
   mobile layout. Record live evidence before marking any item deployed. Do not
   generate affiliate clicks, indexing requests or historical notification replay.

### Required rollout checks

- [ ] Ali approves the current local preview and explicitly authorizes deployment.
- [ ] For M4, ship api/form_validation.py together with api/main.py before restarting API workers. Confirm both modules import successfully in the deployment environment; do not publish main.py alone.
- [ ] Ship api/submission_index.py with api/submission_logs.py for M15, confirm private sidecar creation under existing API ReadWritePaths, and restart all API/retry workers before any coordinated log maintenance. Do not delete active stable locks.
- [ ] Follow [the notification rollout guide](</Users/aliemreozen/Documents/Vet Directory/api/notification-reliability.md>). Back up private SQLite/JSONL data, preserve legacy budget/deduplication state and reconcile pending/suppressed work without replaying historical emails blindly.
- [ ] Install and verify [the retry service](</Users/aliemreozen/Documents/Vet Directory/api/vet-notifications.service>) and [timer](</Users/aliemreozen/Documents/Vet Directory/api/vet-notifications.timer>) with least privilege only under approved operational authority. They are source files, not evidence of an active production worker.
- [ ] Record the last working production release and rollback procedure. Preserve public-root isolation and unrelated VPS services/ports. Do not assume a local git hash is the deployed release.
- [ ] Verify storage failure, queue failure and rate-limit behavior safely on the deployed configuration. A controlled real-email test needs a designated recipient and explicit scope; mocked SMTP is not delivery proof.
- [ ] For M3, validate the reviewed API snippet with native nginx -t and an isolated unavailable-upstream test. Install through the operator-owned configuration workflow, preserving upstream JSON status/Retry-After and all existing limits. Do not stop the live API to test this.
- [ ] Verify live assets, canonical metadata, shared filters, mobile layout, consent, map failure recovery, sitemap and intended analytics behavior. Do not create affiliate test clicks or indexing requests as a side effect.
- [ ] Mark each item deployed only after live evidence is recorded. Keep unresolved M/L/A/X items open.

## Verification already recorded

| Scope | Evidence | Limits |
|---|---|---|
| Frontend, H1-H9 checkpoint | 607 tests across 108 files; lint and TypeScript pass at runtime head 6ca0060 | Historical checkpoint, not the latest count |
| Frontend, M1-M2 checkpoint | 628 tests across 112 files; lint and TypeScript pass at runtime head db86ac0 | Camera/InfoWindow SDK contracts are mocked; live SDK integration remains limited |
| M4 final checkpoint | 705 frontend tests across 117 files; lint, TypeScript and 177 backend/operations tests pass at cc0f684 | Isolated storage, mocked SMTP and intercepted browser requests, not live delivery |
| M5 final checkpoint | 734 frontend tests across 119 files; lint and TypeScript pass at 79f4a1e | Backend bytes unchanged at 177-test checkpoint; final P2 correction is self-verified |
| M6 final checkpoint | 740 frontend tests across 120 files; lint and TypeScript pass at e5ce802; CLEAN independent review | Intercepted local browser requests, not real proxy-upstream/SMTP proof; backend unchanged at 177-test checkpoint |
| M15 final checkpoint | 214 backend/deployment/maintenance tests at c9a6dc9; 44 focused storage/publisher cases; CLEAN independent exact-head review | Synthetic temporary records and mocked SMTP, not live delivery or VPS/power-loss proof; frontend unchanged at M14 |
| H8 approved desktop refinement | 748 frontend tests across 121 files; lint, TypeScript, 316 prerenders and 153 sitemap URLs pass at e266bf7 | Initial CLEAN layout review plus permitted CLEAN post-P1 readiness delta review; healthy live Maps and M14 remain separate |
| Backend/deployment/maintenance | 135 tests passed; temporary storage and mocked SMTP | Retry timer not activated; real delivery not established |
| Production build | 316/316 prerenders; 153-URL sitemap | Local build, not production publication |
| Responsive directory | 360, 390, 768, 1024, 1280 and 1440px checks; no horizontal document overflow observed | Does not certify every page/state or all assistive technologies |
| Startup recovery | Held/failed chunks, 20-second timeout, late completion ignored, retry recovery and Back after route failure | Final runtime recovery corrections were focused self-verified after the quota-limited review |
| Search | URL/Back/reset cases, native location fallback, preserved drafts and provider handoff | Healthy live Google prediction selection remains unverified locally |
| Contrast | Shared surface/status tokens, selected filters, tooltip, footer, newsletter and consent checks | Not a whole-site WCAG conformance declaration |

The independent H7-H9 review of `efdd587186bf5e9caef9338444f484eb173725ff` found two P2 issues: indefinite initial imports and error boundaries remaining failed after Back. Both were corrected and regression/browser-tested at `6ca0060`. Do not describe the final correction delta as independently re-reviewed or imply a second CLEAN review occurred.

The separate independent M1-M2 review of `db86ac04b4ee046319eeb688a71c73beca12b7be` returned CLEAN with no actionable P0/P1/P2 findings; its 37 focused tests passed. Its final production build also completed 316/316 prerenders and the same 153-URL sitemap. This is not live publication. No API bytes changed, so the unchanged 135-test backend evidence is reused rather than claimed as rerun.

Implementation history and rollback details: [DECISIONS.md](</Users/aliemreozen/Documents/Vet Directory/DECISIONS.md>).

## Controls and audit questions that must not be misreported as open defects

- Existing newsletter/confirmation JSONL append paths were locked, flushed and synced. The original problem was durability acknowledgement and notification recovery, not blanket unlocked JSONL. Preserve those controls while addressing M15.
- Normal transient contact/newsletter failure preserves input. M4 now also protects edits made during an earlier request and provides bounded field-level validation/recovery; do not regress either control.
- Pending-submit guards already exist. Evaluate actual double-click behavior rather than treating every aria-disabled control as broken.
- Consent denial does not intentionally gate native forms, map/list discovery or outbound Awin links. Preserve this and test ignoring/denying consent; do not require analytics consent for ordinary navigation.
- Inspected Awin links used new-tab and sponsored safety attributes. L2 concerns consistency and announcement, not a finding that every affiliate link is unsafe.
- No individual vet detail route existed in the audited app. Test real card/map/external-navigation paths rather than inventing a detail-page workflow.
- The inline map is hidden below xl, so no current phone-map greedy-scroll trap was established. If a mobile inline map is introduced, assess cooperative gestures; reserve greedy interaction for an explicit full-screen mode.
- The cookie banner is a non-modal region, not automatically a modal that must trap focus. Preserve the existing report-dialog focus-management strengths.
- Logo dimensions already reserve its aspect ratio. The audited AdSense setup had publisher metadata but no active ad-slot renderer, so ad-slot CLS was not a confirmed current defect. Reserve format-specific space before any new ad insertion.
- Font-swap/image findings are measured-loading/geometry risks, not invented field CLS or Lighthouse results. A measured mobile Lighthouse target of 90+ remains a project objective, not achieved evidence.
- Community/practice submissions remain untrusted pending human review. Never automatically change verification status, evidence labels or last-scanned dates, and never downgrade listings as a side effect of this UX backlog.

## Delivery order and maintenance

1. H1-H3: local implementation complete; release gates remain.
2. H4-H6: local implementation complete with the stated live-SDK limitation.
3. H7-H9: local implementation complete and previewed; not deployed.
4. M1-M3 are implemented/tested/reviewed locally, with the live Maps/InfoWindow and edge configuration gates above. Ali approved addressing X1's reproduced desktop failure next; that containment is now fixed/tested/reviewed locally with the remaining investigation/integration gates recorded above. M4-M6 are fixed and previewed locally with their review outcomes and rollout limits recorded above. Ali then explicitly prioritized the H8 desktop scrolling refinement; its revised layout, readiness correction and final local preview are recorded above. M7-M11 subsequently received explicit approval and are now fixed/tested/reviewed/previewed locally. M12 is implemented/tested/previewed locally with its independent review checkpoint and live-SDK limits recorded above. Ali approved M13 option 1; its local implementation, component preview, review checkpoint and live integration limits are recorded above. M14 and the separately authorized factual About rewrite are now measured, tested, independently reviewed and previewed locally. Ali authorized M15 with synthetic temporary records and no deployment; it is now fixed/tested/independently reviewed locally at c9a6dc9. Record any approved reprioritization instead of silently starting unrelated work.
5. Prepare the audit release candidate using the plan above. Do not automatically start more feature work or deploy. Explicitly schedule L1-L4, supplemental A items and the remaining X1 investigation after release blockers are separated from follow-ups. Keep overlap/cross-references instead of deleting findings.

Before implementing an item, reconfirm the current behavior and agree its scope. Write a failing regression test, implement the smallest fix, run affected/full checks proportionate to risk, and show a local preview. Use the reviewer quota for the frozen exact head. Add dated evidence and commit IDs here; reference architectural choices in DECISIONS.md.

When closing an item, record: reproduction, exact files, test commands/results, browser sizes/states, third-party limitations, preview approval, deployment identity/live proof and rollback. Never substitute fixed locally for deployed.


### 2026-11-29T18:04:06+01:00 - Independent audit correction list

These entries are open. Source references use the authorized 387-file audit snapshot, manifest SHA-256 `e2f81548e57fcfb0b36a561ef6155f28baec4e10baa53245de381ca4f6515a64`. Live observations identify the response and capture time. They do not establish the deployed Git commit.

| ID | Proposed priority | Correction and acceptance check |
|---|---|---|
| F1 | Critical | Correct the after-hours medication cost paragraph. Apply the GOT multiplier to qualifying veterinary services and distinguish the separate fee, tax basis and medicines. Compare the medication and emergency guides in the built output. See [GOT § 4](https://www.gesetze-im-internet.de/got_2022/__4.html) and [§ 7](https://www.gesetze-im-internet.de/got_2022/__7.html). |
| F2 | High | Replace the compulsory-collection claim throughout the medication guide. Have the editorial owner verify the pharmacy and treating-vet exceptions against [TAMG § 44a](https://www.gesetze-im-internet.de/tamg/__44a.html). |
| F3 | High | Substantiate each medication savings percentage with a dated, reproducible, like-for-like price comparison or remove it. Check the introduction, comparison list, online-ordering advice and generated HTML. |
| F4 | Medium | Exclude location descriptors such as “centrally located” from district English-language evidence. Check Stuttgart-West and a synthetic listing whose only signal describes location. |
| F5 | High | Make confirmation notifications default to disabled when the setting is absent. Verify request and retry behavior under absent, empty and explicitly disabled settings with a fake recipient. Source: `api/main.py:117`. Related to H3 and the notification rollout gate. Actual live setting and delivery are unverified. |
| F6 | High | Review legacy “Community Confirmed” labels lacking traceable visitor evidence. A pre-merge count found 194 visible records with a Verified community flag, no declared evidence type and no source URL. Review merged evidence and individual notes before relabeling. Accept when positive community wording can be traced to a visitor report. Sources: `web-app/src/utils/activeVets.ts:18`, `web-app/src/utils/verifiedLabel.ts:35`. |
| F7 | Medium | Existing A1 reproduced in source. The date formatter returns 2025 for missing or invalid input. All 283 visible records in the snapshot have parseable dates. Show “date unknown” for an invalid or missing value and retain older valid years. Source: `web-app/src/utils/verifiedLabel.ts:11`. |
| F8 | Medium | Restrict one-year immutable caching to fingerprinted resources. A live HEAD of the stable `/favicon.png` at 18:01:34 CET returned `max-age=31536000, immutable`. Check a stable URL, a content-hashed asset and HTML after correction. Source: `web-app/nginx_site.conf:91`. |
| F9 | High | Preserve files referenced by recently served HTML across release swaps. The homepage referenced `index-CT3ImMxX.js` at 17:49:19 CET. That file returned 404 at 18:01:38, while the newer homepage entry returned 200 at 18:03:29. Test a delayed first load and navigation from an open tab across two isolated releases. See `deploy/publish-static.py:49`. |
| F10 | High | Define recovery for failure after publishing static files and before the API successfully restarts. The candidate changes the public symlink before the restart. Verify compatible workers, static version and a success marker in an isolated failure drill, preserving newer submissions. See `deploy.sh:92` and `deploy.sh:96`. Related to the release gates. |
| F11 | Medium | Resolve the status of the direct Shop-Apotheke commercial link. It emits an affiliate-click event outside the 17-placement registry. Use the event and disclosure appropriate to the owner-confirmed relationship. Substantiate or remove “Fastest Delivery.” See `web-app/src/pages/PetMedicationGermany.tsx:158`. |
| F12 | High | Correct emergency classification for free-text referral, negation and around-the-clock wording. Synthetic “24/7 emergency referral service” matched the 24-hour filter, “24-hour emergency clinic” missed it and “Closed on weekends” matched general emergency care. Add explicit-scope regression cases. No live false listing is established by these tests. See `web-app/src/utils/emergency.ts:2`. Related to M2. |
| F13 | Medium | Fix header reflow on Contact. At 320 CSS pixels the page was 329 pixels wide and the Contact navigation link extended to x=329. Recheck keyboard access and native zoom. See `web-app/src/components/Header.tsx:47`. Related to H8 and L2. |
| F14 | High | Upgrade the locked Vite 7.3.7 development dependency to a supported patched release, then rerun the build and lockfile audit. The [maintainer advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7) lists 7.3.8 as the first patched 7.x release and requires an explicitly network-exposed dev server for impact. Exposure in operation is unverified. See `web-app/package-lock.json:5124`. |
| F15 | Medium | Move the API from Gunicorn 23.0.0 to a supported series after isolated compatibility checks. Its [maintainer security policy](https://github.com/benoitc/gunicorn/security) marks 23.0.0 unsupported. Verify graceful worker shutdown and in-flight writes. See `api/requirements.txt:5`. |
| F16 | Medium | Investigate slow mobile first content on the preview. Across 15 routes, three-run median largest contentful paint ranged from 4.20 to 6.15 seconds on the mobile lab profile, compared with 0.76 to 1.21 seconds on desktop. Profile the critical request chain, then repeat the same cold-cache runs. Assess field compliance separately. Related to M14. |
| F17 | Medium | Document and exercise deletion of one synthetic person's records across the submission store, projections, derived indexes and backup lifecycle. The candidate runbook explicitly leaves retention/deletion to be agreed. Live retention practice requires owner evidence. See `api/notification-reliability.md:135`. |

### 2026-11-29T18:52:19+01:00 Local audit continuation

Release change status remains **unverified**. The earlier public marker transition was observed. Its authorization, operator and deployed source remain unverified. All findings below are confirmed on the local candidate. No release action was taken.

The register now has 26 confirmed findings. One is critical, ten are high, thirteen are medium and two are low. F1, the emergency medication cost guidance, remains the first correction.

| ID | Priority | Correction and acceptance |
| --- | --- | --- |
| F18 | High | **Contact and newsletter fields can enter the page URL.** Keep private forms inert until the handler is attached. Give the HTML a safe fallback compatible with the JSON API and show how to continue if scripts fail. With JavaScript delayed, disabled or unavailable, Enter and button activation keep synthetic private values out of URLs and show no false success. After startup, one JSON POST still works. See `web-app/src/pages/Contact.tsx:235` and `web-app/src/components/NewsletterSignup.tsx:124`. |
| F23 | High | **Overlapping sweeps can skip a new confirmation.** Acknowledge the exact records under the documented lock or a transactional cursor. Coordinate importers and retain a recoverable handoff from canonical submissions to human review. Interleave two operators with a new submission, retry a completed run and append during acknowledgement. Every new item must remain pending or be imported once. Verification labels must stay unchanged. See `scripts/maintenance/sweep_confirmations.py:249` and `api/notification-reliability.md:127`. |
| F19 | Medium | **A missing entry script strands saved filters.** Provide a recovery message outside the entry bundle and a useful no-script path to city pages. Make filter state explicit before showing a list. Recheck entry failure, route-module failure, disabled scripts and a delayed healthy load. Every mode must show the right results or explain the limitation and offer a working route. See `web-app/index.html:13` and `web-app/src/utils/clientStartup.ts:5`. |
| F21 | Medium | **The README still recommends an obsolete release procedure.** Retire the obsolete fallback and point operators to the maintained release and rollback runbook. Starting from the README, an operator reaches a single procedure that preserves the isolated public root, permissions, release identity and rollback gates. See `README.md:68` and `README.md:111` and `deploy/security-rollout.md:22`. |
| F22 | Medium | **Routine confirmation maintenance uses an administrative account.** Use a narrowly authorized maintenance identity or a local operator helper with access only to the necessary projection operations. Make offline inspection possible with a synthetic local input. Verify the job can inspect and acknowledge only its authorised queue with a nonadministrative fixture identity. Verify a dry run cannot mutate state. See `scripts/maintenance/sweep_confirmations.py:26` and `scripts/maintenance/sweep_confirmations.py:191`. |
| F24 | Medium | **A failed projection read can be reported as an empty queue.** Distinguish an empty successful read from missing, denied and failed reads. Report a safe operator error and stop before any acknowledgement. Use synthetic empty, missing and unreadable inputs. Only a successfully read empty file may produce the empty-queue message. Errors must leave records intact. See `scripts/maintenance/sweep_confirmations.py:197` and `scripts/maintenance/sweep_confirmations.py:207`. |
| F25 | Medium | **Homepage markup assigns the same price tier to every displayed practice.** Remove unsupported practice fields and keep the publisher logo on the publisher. Only emit practice-specific prices or imagery when backed by a source. Rebuild and compare all ten homepage entries with the catalog. Unsupported price tiers and publisher images must be absent from practice entries. See `web-app/src/utils/schema.ts:21` and `web-app/src/pages/Home.tsx:215`. |
| F20 | Low | **Medication guide links to a missing section.** Link to a relevant existing section or remove the contents entry. Every rendered guide contents link identifies one visible heading, including after direct navigation and keyboard activation. See `web-app/src/pages/PetMedicationGermany.tsx:47`. |
| F26 | Low | **The mobile Refine results button misses the project target.** Increase the hit area to at least 44 CSS pixels and preserve keyboard focus and layout. Measure the rendered button at 390 pixels and at reflow width. Both dimensions must meet 44 CSS pixels while the control remains reachable. See `web-app/src/components/vet/VetFilters.tsx:218`. |

F13 received additional evidence. At native 200% WebKit zoom with a 320 CSS pixel layout viewport, the Contact document measured 329 pixels wide. The directory fit the same viewport.

The evidence archive includes the source manifest, the current register and each isolated observation. Spoken screen-reader use, production field metrics, live data handling and release authority remain open.

### 2026-11-29T19:21:49+01:00 Screen reader, remaining tests and Leipzig audit handoff

Release change status remains **unverified**. The current register contains 29 confirmed findings. F1 and F28 are critical. The design audit is closed. Both Leipzig corrections remain open.

| ID | Severity | Correction and acceptance |
| --- | --- | --- |
| F28 | Critical | **DA-01.** DA-01. Both local emergency filters offered a single AniCura Taucha result, a dial link and a map action. The public catalog declares 24/7 with no supporting source URL. A dealership publishes the same street address. AniCura’s emergency directory did not substantiate the listing. The owner-supplied design handoff separately reports the live result and prototype call actions. A person could travel to or call the wrong place during an emergency. Withhold the listing from emergency results and suppress its call and map actions across affected directory surfaces and both prototypes. Restore only against dated clinic or chamber evidence matching clinic identity, exact address, phone and 24-hour coverage. Verify both filter URLs, cards, pins, directions and empty-state recovery. See `web-app/src/data/vets.json:4677`, `web-app/src/components/vet/CityVetFinder.tsx:82`. |
| F29 | High | **Leipzig design handoff.** The guide attributes the older Leipzig duty number to the current university recommendation and advises calling for access information. A prior university FAQ names the local practice rota. The university’s interim page dated 6 November 2026 and the local duty service currently publish the Saxon number, 01805 843736. The university instructs direct arrival for life-threatening cases. The guide can add an unnecessary call or referral step. Actual routing of the old number remains unverified. Update the visible text, link target, accessible label, source link and tests. Distinguish direct university admission for life-threatening cases from the Saxon duty service for urgent out-of-hours cases. Verify the published sources again before release. See `web-app/src/pages/EmergencyVetLeipzigGuide.tsx:187`, `web-app/src/pages/EmergencyVetLeipzigGuide.tsx:204`, `web-app/src/pages/EmergencyVetLeipzigGuide.test.tsx:61`. |
| F27 | Medium | **Related H8.** From the close button in the local WebKit browser, plain Tab moved focus to the document body while the modal stayed open. Escape then left the dialog open. This reproduced at 100% and 200%. Option+Tab advanced to the first link and Shift+Tab wrapped correctly. Keyboard users can lose access to the active dialog. Make containment and Escape work with the normal macOS WebKit Tab order. Check forward and reverse traversal, Escape and focus restoration in both WebKit navigation modes and in Chromium. See `web-app/src/components/vet/ReportIssueDialog.tsx:54`. |

**Proposed Leipzig guide copy.** For a life-threatening emergency, Leipzig University’s Small Animal Clinic directs owners to go straight to its 24-hour emergency department at An den Tierkliniken 23, Leipzig. For an urgent problem outside normal practice hours, call the Saxon veterinary duty service on 01805 843736 before travelling to the on-duty practice. For routine care, contact your usual vet. [University guidance](https://kleintierklinik.uni-leipzig.de/) · [Local duty service](https://www.notdienst-tierarzt-leipzig.de/) · [Saxon veterinary chamber](https://www.tieraerztekammer-sachsen.de/news/1/1012429/nachrichten/verbesserung-der-tieraerztlichen-notfallversorgung-in-sachsen.html).

The older university FAQ identifies 0341 94679466 as the Leipzig practices’ duty rota. Its current routing remains unverified. The current public service pages give 01805 843736. A dealer lists the disputed Taucha address and AniCura’s emergency directory did not confirm the candidate entry. [Earlier university FAQ](https://web2.ktk.uni-leipzig.de/tierhalter/faq) · [Dealership contact](https://www.cars-und-co.com/) · [AniCura directory](https://www.anicura.de/notfallkliniken-und-praxen/).

The running preview offered 65 cities plus Other and showed “Last checked: 2026” on sampled cards. The frozen source uses four named cities plus Other and a date formatter. Keep these versions separate when interpreting audit chats.

Open accessibility observation. Contact success gained focus, but VoiceOver’s sampled caption only identified a grouped status. Recheck the clarity of the spontaneous announcement when addressing F27.

### 2026-11-29T19:31:17+01:00 Reconciliation of F1 to F29 with the current local preview and Audit project chats

**Release change: unverified.** All 29 original findings were checked. None meets its original acceptance criteria in full. Twenty-eight are open. F7 has a verified local change made to the owner's revised requirement. The original per-practice date criterion remains unmet. These are audit assessments. The historical register and severities still stand.

| ID | Local assessment | What the evidence shows |
| --- | --- | --- |
| F1 | Open, critical | The medication guide still says emergency medicines carry a higher multiplier. The earlier statutory review identified the error. Correct the medicine sentence in this guide as well as checking the emergency guide. |
| F2 | Open | The same guide still says prescription medicines must always be collected in person and that shipping is prohibited. The blanket claim identified in the earlier legal review remains in both the page and its table. |
| F3 | Open | The guide still claims 40% savings, a 20% to 50% price premium and 20% to 40% savings. It gives no dated like-for-like comparison to support them. |
| F4 | Open | Stuttgart-West still lists “centrally located” among its English-language signals. It is visible in the rendered page. |
| F5 | Open | The API defaults a missing confirmation-mail setting to true. The request handler and retry worker share it. The chat reports mail was held and the rollout guide adds a disable check. A missing setting still permits sending in the application. |
| F6 | Open | The coverage page calls 281 practices community-verified. The shared label still accepts a legacy Verified flag without requiring an attributable community report. The public catalog is byte-identical to the audited copy. |
| F7 | Changed locally under revised instruction | The old 2025 fallback is gone. The owner explicitly chose 2026 for every confirmed listing. On the preview a confirmed Leipzig card reads “Last checked: 2026” and its public record retains a December 2025 source date. The card takes a directory-wide year, so older dates and unknown dates cannot be distinguished there. The owner's year choice is settled. |
| F8 | Open | The local preview helper sends no-store for the favicon, scripts and HTML. The reviewed Nginx rule still gives every PNG, including the stable favicon, one year of immutable caching. The archived Nginx test exercised that same rule. |
| F9 | Open | The old entry script returned 404 on the preview. In a two-version disposable publish, the old script survived under the previous release but its original public path stopped resolving. Keeping the previous folder does not keep old tabs working. |
| F10 | Open | The updated runbook describes manual rollback. In an isolated test of the actual publish and restart sequence, a simulated restart failure left the new static version selected while the simulated API and success marker stayed on the old version. |
| F11 | Open | The direct Shop-Apotheke link still records an affiliate click and claims fastest delivery. The Medpets and helden.de tracking changes and the Figo offer removal in Audit project (2) concern other merchants. |
| F12 | Open | The current classifier treated a 24/7 referral line as a 24-hour clinic, missed the explicit words “24-hour emergency clinic” for that filter, and counted “Closed on weekends” as emergency care. Its telephone-only exclusion worked. These were synthetic descriptions. |
| F13 | Open | On Contact, a 320 CSS pixel viewport still produced a 329 pixel document. This reproduced in Chromium and at native 200% zoom in WebKit. |
| F14 | Open | The current lockfile still resolves Vite 7.3.7, inside the previously verified advisory range. Production exposure was outside this local check. |
| F15 | Open | The current API requirements still pin Gunicorn 23.0.0, the unsupported version identified in the audit. The installed server version is unverified. |
| F16 | Open on local lab evidence | The last 90 cold lab navigations recorded mobile median largest contentful paint of 4.20 to 6.15 seconds across 15 routes. All 15 current route responses matched the serving checkout and its build files predate those runs. Timings were carried forward. Real-user performance is unverified. |
| F17 | Open | The current operator guide explicitly leaves retention and deletion to be agreed. The chats record backup and restore-copy checks. The audit still lacks agreed expiry periods and a tested procedure for deleting one person's data across records, derived files and backup expiry. |
| F18 | Open | With JavaScript disabled, the Contact and newsletter forms still have enabled submit buttons, named private fields and a default GET to their own page. A native submit could put entered details in the URL. The audit inspected the markup without submitting anything. |
| F19 | Open | With only the entry script blocked, the saved Stuttgart emergency filter still showed “Applying saved filters...” after 23 seconds. The results remained hidden and there was no alert. |
| F20 | Open | “Using Human Pharmacies” still links to `#apotheke`. The rendered medication guide has no matching target. |
| F21 | Open | The release guide gained guarded cutover and recovery steps. The main README still instructs operators to copy the build to the source root and change permissions recursively. |
| F22 | Open | The current maintenance script still uses a root SSH identity to read confirmations, including in dry-run mode. The reported file permission repair changes a different control. |
| F23 | Open | The importer still acknowledges records by deleting a count of leading lines. In the archived two-worker synthetic test of these exact script bytes, a new record disappeared from the file used for review before it was imported. Loss from the canonical database was not demonstrated. |
| F24 | Open | The same importer still suppresses read errors and treats empty output as an empty queue. A failed read can therefore report success without inspecting pending items. |
| F25 | Open | All ten homepage practice entries still publish the same `$$` price range and use the directory's logo as the practice image. |
| F26 | Open | At a 390 CSS pixel viewport the visible Refine results button measured 358 by 42 CSS pixels, below the project's 44 pixel minimum height. |
| F27 | Open | In WebKit at 100% and native 200% zoom, plain Tab moved focus from the modal's close button to the page body. Escape then left the modal open. Earlier VoiceOver testing reached the dialog and close button. The Contact success announcement still needs a targeted clarity retest when corrected. |
| F28 | Open, critical | Both local Leipzig emergency-filter URLs still offered the same unverified Taucha listing, with an active phone link and a practice-specific Google Maps action. The design chat reports call actions on both prototypes. Withhold the listing and those actions pending a dated clinic or chamber source matching identity, address, phone and 24-hour cover. |
| F29 | Open | The local emergency guide still links the older Leipzig duty number and retains the disputed access instructions. The design handoff's published university and duty-service evidence supports a guide correction. Routing of the old number remains unverified. |

**Owner input.** For F11, confirm whether Shop-Apotheke pays for referrals under any separate arrangement. The reviewed partner list did not establish one. For F17, agree how long to keep each kind of submission and backup, who handles deletion requests and when backup copies expire. F6 can proceed by downgrading unsupported labels and recalculating the count. Keeping a community-confirmed claim requires attributable, privacy-safe evidence. F28 can be withheld immediately. Clinic or chamber evidence is needed only to restore it. F7 already has an explicit owner decision. The other corrections can proceed within their ordinary engineering or editorial scope.

**Version and evidence.** The loopback preview at port 4173 served the `esv-reviewed-release-20261129/web-app/dist` checkout. Its homepage, entry script and all 15 performance routes matched the local files byte for byte. Entry `index-Dz2HQzgT.js` had SHA-256 `7729137811acc6f45ea5fc9b521e69219d0a506c36404ff1b47724337d9cacb0`. Source-only checks used public application files and configuration templates from that checkout. The earlier local accessibility, Nginx, performance and maintenance observations are in the [audit evidence archive](</Users/aliemreozen/Documents/EnglishSpeakingVets audit evidence - 2026-11-29.zip>).

**Chat comparison.** *Audit project* reported the all-2026 date label, expanded city list, revised card hierarchy, email holds and a deployment. The local recommendation form independently showed 65 named cities plus Other. *Audit project (2)* documented specific affiliate corrections, backup checks and a permission repair. *Audit EnglishSpeakingVets design* closed the design exercise and handed off both unresolved Leipzig corrections. Deployment, operator authorization and live service state were outside this reconciliation. Browser checks were restricted to local reads. The release-failure exercise used disposable builds and a simulated restart.

### 2026-11-29T19:35:36+01:00 Fix order for the Audit project chats

**Release change: unverified.** Of the 28 open findings, 26 are ready to work on and two await Ali's input. Start with F1 and F28. The order below gives priority to errors that could delay urgent care, expose private details, lose a confirmation or prevent safe recovery. The local checks in the last column define what to demonstrate for each correction.

| Order | Finding | Correction | Local verification |
| ---: | --- | --- | --- |
| 1 | F1 | Correct the medication guide's emergency-fee explanation. Distinguish the service multiplier from medicine charges. | Compare the rendered medication and emergency guides with the cited fee schedule. |
| 2 | F28 | Withhold the unverified Taucha listing from Leipzig emergency results and suppress its call and map actions across the affected directory views and both prototypes. | Check both emergency filters, cards, map pins, directions and the empty result. Restore only with dated clinic or chamber evidence for identity, address, phone and 24-hour cover. |
| 3 | F29 | Correct the Leipzig guide's duty-service attribution and distinguish university emergency admission from the out-of-hours rota. | Recheck the university and duty-service publications. Match visible instructions, dial link and accessible label. Routing of the older number is unverified. |
| 4 | F12 | Correct the emergency filter's treatment of on-site care, referral lines, telephone advice and closure wording. | Test referral-only, explicit 24-hour clinic, telephone-only and closed-weekend descriptions against both emergency filters. |
| 5 | F2 | Replace the blanket in-person prescription collection claim throughout the medication guide. | Check every shipping statement, including the table, against the statutory conditions cited in the audit. |
| 6 | F18 | Keep Contact and newsletter fields out of URLs when JavaScript is late, disabled or fails. | With synthetic values, test Enter and the submit button before startup. Then verify a single mocked submission after startup. |
| 7 | F5 | Make confirmation mail default to off in both the request handler and retry worker. | Omit the setting, leave it empty and set it to disabled. A fake mail sink must receive zero confirmations in all three cases. |
| 8 | F23 | Have overlapping importers acknowledge only the confirmations each actually processed. | Interleave two synthetic runs with a new arrival and retry. Each item must remain pending or reach review exactly once. |
| 9 | F10 | Recover a compatible frontend and API if the API restart fails after static publication. | Simulate that failure and check the active version pair, last-success marker and preservation of newer synthetic submissions. |
| 10 | F9 | Keep scripts referenced by recently served pages reachable across a release switch. | Publish two disposable versions and verify that a delayed first load and an already-open tab can still load the old script at its original URL. |
| 11 | F14 | Upgrade the pinned Vite development dependency to a supported, patched version. | Confirm the resolved version clears the cited advisory and run the locked build and tests. |
| 12 | F6 | Require attributable evidence for a community-confirmed label. Downgrade unsupported entries and recalculate the coverage count. | Trace sampled affirmative labels to their sources and reconcile the displayed total with eligible records. |
| 13 | F3 | Remove unsupported medication savings percentages or support each with a dated like-for-like comparison. | Check all three claims against comparable quantities, prices, fees and delivery costs. |
| 14 | F24 | Make a failed confirmation-file read report an error and stop before acknowledgement. | Distinguish a genuinely empty file from a missing or unreadable one using synthetic fixtures. |
| 15 | F22 | Remove the confirmation importer's dependence on root SSH and provide an offline dry run. | Verify restricted access and confirm a dry run leaves synthetic records intact. |
| 16 | F21 | Replace the README's obsolete manual copy and recursive permission instructions with the guarded release procedure. | Follow the documentation from its entry point and check that it leads to the reviewed runbook. |
| 17 | F15 | Move the Gunicorn pin to a supported release. | Exercise three local workers, graceful restart and in-flight synthetic submissions. |
| 18 | F19 | Give users a recovery path when the entry script fails while applying saved directory filters. | Block that script and verify a visible explanation and a working path to relevant listings. |
| 19 | F27 | Keep keyboard focus inside the Report issue dialog and restore it to the trigger on close. | Check Tab, Shift+Tab and Escape in WebKit at 100% and 200%, then check Chromium. |
| 20 | F13 | Remove the horizontal overflow on Contact at narrow widths. | At 320 CSS pixels and native 200% zoom, check that navigation is reachable and the page fits. |
| 21 | F4 | Remove location-only descriptions from evidence of spoken English. | Check Stuttgart-West and a practice with genuine language evidence. |
| 22 | F16 | Reduce the time it takes the main content to appear on mobile. | Compare the same three cold runs per route and profile across the original 15 routes. Report mobile and desktop medians separately. |
| 23 | F25 | Remove unsupported practice-level prices and the publisher logo from practice entries in structured data. | Inspect all ten homepage practice entities for practice-specific evidence. |
| 24 | F8 | Reserve long immutable caching for fingerprinted assets. Give the stable favicon a policy that allows updates. | Compare headers for the favicon, a fingerprinted asset and HTML using the local Nginx configuration. |
| 25 | F26 | Increase the Refine results button to the project's 44 by 44 CSS pixel minimum. | Measure the interactive area at 390 CSS pixels and at narrow reflow width. |
| 26 | F20 | Repair the medication guide's broken “Using Human Pharmacies” contents link. | Confirm each contents link resolves to a visible heading and works from the keyboard. |

**Pending Ali's input**

- **F11, Shop-Apotheke.** Confirm whether a separate paid referral arrangement exists. Keep the item pending for the commercial disclosure, click tracking and delivery claim.
- **F17, private records.** Set retention periods for each kind of submission and backup, and identify who handles deletion requests. Those decisions are needed for the deletion and backup-expiry procedure.

**F7 has a recorded owner decision.** The local preview implements the requested directory-wide 2026 label. The original per-practice date criterion remains unmet. No new decision or implementation task is assigned here.

### 2026-11-29T19:52:07+01:00 F1 and F28 implemented and verified locally

**Release change: unverified.** Both critical findings have local corrections. The next action in the ranked list is F29. F11 and F17 remain pending Ali's input. This entry records local implementation only.

| Finding | Local result |
| --- | --- |
| F1 | The built medication guide gives the two-to-four rate for qualifying veterinary services, the €50 fee before VAT (€59.50 including VAT), and separate medicine charges. Checked against the national emergency guide and the federal fee regulation. [Federal veterinary fee regulation, sections 4, 7 and 9](https://www.gesetze-im-internet.de/got_2022/BJNR140100022.html). |
| F28 | Removed the disputed Taucha record from the public catalog and the shared prototype dataset. Both Leipzig emergency filters show an empty result and can recover to available practices. The old district URL returns HTTP 404. Both prototype concepts omit the call and map actions. The clinic details remain unverified. |

The new regression checks failed before the changes and passed afterward. The isolated frontend suite passed 906 tests in 136 files, with Git simulated for the release tests. All four prototype tests passed. TypeScript and ESLint passed. All 315 pages in the new build rendered, and the sitemap contains 153 URLs. Browser checks on the running app and prototypes passed at 390 and 1440 pixels. They used local requests only. No live calls, directions requests or submissions were made. The earlier design evidence and historical audit counts describe the versions reviewed at the time.

### 2026-11-29T20:05:46+01:00 F29 implemented and verified locally

**Release change: unverified. F11 and F17 remain pending Ali's input.**

The guide now directs owners facing a life-threatening small-animal emergency straight to Leipzig University's 24-hour emergency department at An den Tierkliniken 23, 04103 Leipzig. For less urgent cases during normal hours, it points to the owner's regular vet. For urgent out-of-hours care, it gives the Saxon duty service's published number, 01805 843736, and tells owners to call before travelling to the on-duty practice. The university phone is labelled for reception and appointments. The old Leipzig duty number was removed. Its current routing remains unverified. [Leipzig University](https://kleintierklinik.uni-leipzig.de/) · [Saxon duty service in Leipzig](https://www.notdienst-tierarzt-leipzig.de/) · [Saxon veterinary chamber](https://www.tieraerztekammer-sachsen.de/news/1/1012429/nachrichten/verbesserung-der-tieraerztlichen-notfallversorgung-in-sachsen.html).

Both visible duty links use `tel:+491805843736` and name the service and number. Both passed touch activation at 390 pixels and keyboard activation at 1440 pixels in Chromium and WebKit on the running local preview. All eight activations were intercepted before the dialer opened. The prerendered HTML contained the same two targets. The app's source, guide index description, article metadata and sitemap reflect the correction. The isolated frontend suite passed 908 tests, TypeScript and ESLint passed, and all 315 pages rendered. The previous local fixes for F1 and F28 were also checked in the built output. [Local guide](http://127.0.0.1:4173/guides/emergency-vets-leipzig).

### 2026-11-29T20:19:37+01:00 F12 implemented and verified locally

**Release change: unverified. F11 and F17 remain pending Ali's input.**

The homepage and city 24-hour filters now require a recorded statement of continuous clinic intake or the existing standalone 24/7 catalog code. The shared rule also controls the badges. A referral to another clinic, telephone advice, a closure or routine opening hours cannot establish 24-hour intake. General emergency-care summaries can still include explicit treatment during limited hours or emergency house calls. Unrecognized descriptions are left unclassified.

The three original audit examples failed before the change. Regression tests now cover both result pages, affirmative on-site wording, call-ahead instructions, referral-only and telephone-only descriptions, closures, limited service and the catalog's telephone and house-call exception. On the current public catalog the 24-hour membership stayed the same. The broader predicate dropped one phone-only note and two “Weekends/Holidays” entries that gave no treatment details. No practice record was edited or independently reverified.

Both filters passed in Chromium and WebKit at 390 and 1440 pixels. Browser-only fixtures exercised enabling, reloading and clearing the filter. A second pass used the real catalog to confirm that the Berlin-Biesdorf clinic appeared and the Kiezfidel telephone and house-call entry did not. All 1,000 frontend tests on the tested snapshot, TypeScript, ESLint and 315 prerendered pages passed. [Homepage filter](http://127.0.0.1:4173/?city=Berlin&emergency=1) · [City filter](http://127.0.0.1:4173/vets/berlin?emergency=1).

Only the shared classifier and its two test files were applied to the source checkouts, with file-content checks before replacement. The preview started from an independently reproduced asset set. Previous asset URLs and bytes were preserved for open tabs. This local preview operation does not establish a production deployment or resolve F9.

### 2026-11-29T21:41:42+01:00 F2 implemented and verified locally

**Release change: unverified. F11 and F17 remain pending Ali's input.**

The medication guide, its shipping table and the guide index now distinguish two domestic routes. A pharmacy with a shipping permit may dispense a prescription veterinary medicine authorised exclusively for non-food-producing animals on a valid veterinary prescription. In an individual case, the treating vet may send medicine from the practice dispensary for a non-food-producing animal they have already treated. The vet must have prescribed it personally and may send only the amount required for short-term continuation. The guide also explains tracking, temperature requirements and how to ask about collection. [Federal Veterinary Medicines Act, section 44a, pp. 30–31](https://www.gesetze-im-internet.de/tamg/TAMG.pdf#page=30) · [Section 47 on dispensing against a prescription](https://www.gesetze-im-internet.de/tamg/__47.html).

Four new regression tests failed on the previous guide and passed after the correction. The frontend suite passed 1,007 tests in 141 files. TypeScript, ESLint and 315 prerendered pages passed. On the running local preview, Chromium and WebKit at 390 and 1440 pixels confirmed that the index opens the corrected guide, the overview links to the table, and its two column headers and three row headers are readable without horizontal scrolling. The earlier F1 emergency-fee wording also passed. [Local shipping table](http://127.0.0.1:4173/blog/pet-medication-germany-guide#categories).

The existing preview was reproduced before its local refresh. Each checkout retained its separate navigation edits. To roll back locally, reverse the F2 edits to the guide, its catalog entry and sitemap date, remove the F2 regression test, then rebuild the preview from the current checkout.

### 2026-11-29T21:50:36+01:00 F18 implemented and verified locally

**Release change: unverified. F11 and F17 remain pending Ali's input.**

The saved HTML shows instructions until the Contact and newsletter handlers are ready. Contact links to the public email address in the legal notice, which is reachable with scripting disabled. Newsletter signup explains how to enable JavaScript and reload. Once mounted, both forms send through their existing JSON handlers. Native form submission cannot send their fields over the network.

All four new regression checks failed on the previous behavior and passed after the correction. The complete frontend suite passed 1,011 tests in 142 files. TypeScript and ESLint passed. Comparison across all 315 prerendered pages found the fallback at the Contact form and all 317 newsletter placements, including both in-article signups.

Chromium and WebKit at 390 and 1440 pixels passed on the running local preview with scripting disabled, the entry script blocked, the Contact page script blocked and startup delayed. In a listener-free copy of each mounted form, Enter and submit-button activation with synthetic details produced zero submissions and zero navigations. With the handlers attached, each activation sent exactly one intercepted JSON POST to the correct endpoint. Request URLs, referrers and the address bar stayed free of the test values. Every API response was mocked. [Local Contact page](http://127.0.0.1:4173/contact).

Both checkouts kept their separate Contact changes. For local rollback, reverse the two form integrations, remove the F18 component and test, and rebuild the local preview from the current checkout.

### 2026-11-29T22:04:21+01:00 F5 implemented and verified locally

**Release change: unverified. F11 and F17 remain pending Ali's input.**

Incoming practice confirmations and the retry worker now default to mail off when `CONFIRMATION_EMAILS_ENABLED` is missing. The existing explicit opt-in values are `1`, `true`, `yes` and `on`, ignoring case and surrounding whitespace. An empty, explicitly disabled or unrecognised setting keeps mail off. Confirmations are still saved for review.

Both missing-setting tests failed before the change. All 22 new request and worker cases passed afterward. A separate loopback SMTP server with a synthetic recipient verified zero connections from either entry point with the setting absent, empty, false or unrecognised, including a worker starting with pending work. Explicit opt-in delivered one confirmation from each path. Re-running the worker did not replay notifications. Contact and newsletter mail each reached the fake server once with the confirmation setting absent. After simulated loss of the SMTP acknowledgement, a worker starting with no setting made no further connection. The fake-mail checks passed on both tested checkouts.

All 60 submission reliability and store tests passed in the design checkout. The full API suite had 196 passes and two failures there, and 194 passes and one failure in the main workspace. Every failure also reproduced on its checkout before F5. The API ID list retains the withheld Leipzig entry in both checkouts. The design checkout also has a test expecting the Berlin emergency guide URL directly in the shared sidebar source. These checks remain open separately.

The source changes were applied against each checkout's own files. Local rollback consists of reverting the F5 default and its accompanying tests and documentation, and retaining an explicit false setting to keep mail off. Only synthetic stores and a local mail sink were exercised. Production configuration, mail delivery and timer state remain unverified.

### 2026-11-29T22:08:55+01:00 Withheld Leipzig ID and Berlin guide navigation verified locally

**Release change: unverified. F11 and F17 remain pending Ali's input.**

Removed the withheld `leipzig-anicura-tierklinik` ID from both API lists. Each list exactly matches its 292 active public catalog IDs. In each isolated API, a synthetic confirmation for the withheld ID returned HTTP 400 before storage or email. The disputed emergency listing remains withheld.

The design sidebar links to “Emergency and vet care” at `/blog#emergency-vet-care` and to the full guide index. The emergency section links to the canonical Berlin guide. The main workspace retains its direct sidebar link. The tests now check each layout's actual link destination. The shared canonical-URL check also verifies the national emergency guide's direct Berlin link and rejects the retired address in both that guide and the sidebar. The existing redirect, route, metadata and sitemap checks pass. [Local emergency guide index](http://127.0.0.1:4173/blog#emergency-vet-care) · [Local Berlin guide](http://127.0.0.1:4173/guides/emergency-vets-berlin).

Both previously failing checks passed. Full isolated test runs passed in the main workspace (195 API, 913 frontend) and the design checkout (198 API, 1,012 frontend). TypeScript and lint on the updated frontend tests passed in both. The existing preview's sidebar-to-index-to-guide journey also passed in Chromium and WebKit at 390 and 1440 pixels. Only the ID lists and their related tests were changed in the two checkouts.

### 2026-11-29T22:19:09+01:00 F23 implemented and verified locally

**Release change: unverified. F11 and F17 remain pending Ali's input.**

The previous count-based importer lost a synthetic new arrival when two sweeps overlapped. The corrected operator script and API-side helper share one session per writing batch. After the operator durably saves known practice/date entries to the review catalog, the helper verifies the original queue file and exact snapshot prefix under the API writer's projection lock. It removes only the acknowledged entries and returns a completion receipt after syncing the replacement. Unknown IDs and newly appended records stay pending. Community evidence does not change verification labels.

Isolated tests interleaved two operator checkouts, added a submission while the first operator was reviewing, and started an API projection append during acknowledgement. An arrival was retained and imported once on retry. Tests also covered legacy rows, a changed or replaced queue, failure before acknowledgement, lost completion after acknowledgement, and retrying a completed sweep. Thirteen handoff tests passed in five consecutive runs. Both full API and maintenance suites passed (234 tests in the main workspace and 237 in the design checkout). A separate command-line smoke test exercised both actual scripts with simulated SSH, private synthetic files and all network access blocked.

No live queue, private submissions, or VPS were accessed. The checked source files were applied against each checkout's existing contents. Any later rollout needs the matching operator client and API helper, and all operators must stop using the count-based client. To roll back locally, pause sweeps, revert the F23 code and tests together, and retain the saved review catalog and pending queue.

### 2026-11-29T22:36:14+01:00 F10 paired rollback verified locally

**Release change remains unverified. F11 and F17 remain pending Ali's input.**

The original isolated drill reproduced the failure after the new frontend was published. The restart stopped the old worker, the new frontend stayed selected and the deployment exited with an error. With the fix, the same failure restored the prior frontend, API source, catalog and Python dependencies. The restarted worker and served static release reported the previous identity. The last successful revision stayed on the prior release. A subsequent poll deployed and verified the candidate.

The drill used the application's submission store. It retained an earlier completed notification, a newer submission accepted after publication with its active delivery lease, both delivery-attempt records and both synthetic log entries. A stale worker reporting HTTP 200 failed the version check. A failed recovery restart retained its checkpoint. The next poll recovered before contacting the remote, including when the remote had returned to the prior revision. A separate Flask test verified that a running worker keeps the release identity from startup. A Git path test with two generated trees and no commits also covered added, deleted and modified API modules.

The API, deployment and maintenance suites passed in both isolated copies (285 tests in the main workspace and 300 in the design checkout). Service restarts and HTTP probes were simulated with all network access blocked. Production, real submissions and mail were untouched. No production release identity, routing or service state was verified.

For a future rollout, the protected launcher and matching poller must be in use and the previous successful revision must be known. The checkpoint needs temporary space for the saved and restored Python environments. The rollback procedure is in deploy/security-rollout.md. To undo the local F10 patch, revert only its deploy, recovery, poller, API health, tests and documentation changes together. Preserve submission storage and any active recovery checkpoint.

### 2026-11-29T22:57:50+01:00 F9 old page scripts verified across local release switches

**Release change remains unverified. F11 and F17 remain pending Ali's input.**

The original publisher returned HTTP 404 when a browser received the old HTML and requested its entry script after the switch. The corrected publisher carries fingerprinted Vite JavaScript and CSS at their original URLs for at least 24 hours after retirement. The next new publication after expiry drops carried files. Rapid switches preserve the original deadline. Conflicting bytes at the same immutable URL stop publication before the public link moves. Old HTML, unversioned scripts and catalog JSON are excluded from carryover.

At 390 CSS pixels, Chromium and WebKit each exercised two disposable releases for both checkouts over loopback HTTP. A paused first load received the old entry with HTTP 200 and executed it. A separate tab, already open before publication, navigated using the old lazy JavaScript and stylesheet with HTTP 200. A fresh tab ran the new entry, then loaded its own guide after rollback. A subsequent fresh tab ran the restored entry. A separate test published copies of the two actual local builds' scripts and styles. All 192 distinct files retained their original bytes in both directions.

The full isolated API, deployment and maintenance suites passed (293 tests in the main workspace and 308 in the design checkout). They cover rapid publishes, expiry, collisions, symlink rejection and the F10 restart failure with a newer submission. If asset retention itself fails during emergency rollback, the previous frontend and API still recover and the operator receives a warning. Browser testing used disposable pages and an HTTP fixture. Production Nginx, the deployed publisher and live release identity remain unverified.

The two checkouts received changes only after comparing each target with its own starting contents. The local rollback is to revert the F9 publisher, its recovery integration, its tests and its runbook paragraphs together. Preserve the F10 paired rollback and any active checkpoint.

### 2026-11-29T23:10:22+01:00 F14 supported Vite patch verified locally

**Release change remains unverified. F11 and F17 remain pending Ali's input.**

Both frontend manifests now require Vite 7.3.8 or a newer compatible 7.x release. Both lockfiles and local installations resolve 7.3.8. Vite, the React plugin and Vitest use a single installation. The original 7.3.7 failed the maintainer's version-range check. The new version passed and its package integrity matched npm's registry metadata. No other locked package version changed. [Vite advisory GHSA-p4f5-76q4-ffq7](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7) · [Vite support policy](https://vite.dev/releases)

Clean npm installs from each exact lockfile ran on Node 22.23.4. The isolated production builds completed TypeScript, bundling, postbuild export, prerendering and sitemap generation. The main workspace passed 913 frontend tests and rendered 315 pages with 153 sitemap URLs. The design checkout passed 1028 frontend tests and rendered 315 pages with 153 sitemap URLs. Both frontend lint commands passed. The design guide browser check covered its index and 55 articles at 390 and 1440 pixels. The design build and frontend suite were repeated with the concurrent Berlin directory edits included. The API, deployment and maintenance suites passed 293 tests in the main workspace and 308 tests in the design checkout. Both lockfile audits, including development dependencies, reported zero vulnerabilities. npm audit also returned zero on the old main lockfile, so the F14 result uses the maintainer's affected range as the independent check.

Builds used the pinned Chrome version's headless shell and temporary loopback ports because another preview owned port 4174. The existing preview, build scripts and release artifacts in both shared checkouts were preserved. Local rollback is limited to the Vite manifest and lockfile entries, followed by a clean install of the chosen lockfile. Selecting 7.3.7 would reopen F14. Production deployment and dev-server exposure remain unverified.

### 2026-11-29T23:31:35+01:00 F6 community confirmations corrected and verified locally

**Release change remains unverified. F11 and F17 remain pending Ali's input.**

Of 282 public practices in 65 cities, 209 previously displayed a community-confirmed badge. Two qualify and 207 were downgraded. The coverage page previously reported 280 by also counting 70 practice websites and one government source. The corrected categories are 2 community confirmed, 70 official websites, 1 government source, 0 direct practice confirmations and 209 community listed. Downgraded practices remain discoverable in the catalog. The two earlier unconfirmed listings were already in the last category.

- Frankfurt Bockenheim (`Frankfurt-51`) is the named clinic for the contributor's own dog. The contributor reported English-speaking staff. The older record `Frankfurt-56` identifies the same clinic and counts once. [Owner's account](https://www.reddit.com/r/frankfurt/comments/yk1vzs/comment/iutoaxc/)
- Tierarztpraxis Berger (`Frankfurt-61`) is the practice the contributor visited for a pet passport. The contributor confirmed in the follow-up that the staff spoke English. [Visitor's reply and conversation](https://www.reddit.com/r/frankfurt/comments/ussr53/comment/mgbv09f/)

For each listing, the review considered the public catalog record and its aliases, English-language notes, recorded evidence URLs and pending-confirmation status. A qualifying source identifies the practice and provides a visitor's firsthand account of English communication. An earlier flag, an anonymous button click or an unattributed review fragment cannot establish that account. The two eligible reports describe past experiences. Staff availability for a future appointment still needs confirmation.

<details>
<summary>Reasons and canonical listing IDs for all 207 downgrades</summary>

**192 listings. No URL in the listing evidence or its aliases.**

`Berlin-1`, `Berlin-10`, `Berlin-101`, `Berlin-102`, `Berlin-103`, `Berlin-104`, `Berlin-105`, `Berlin-106`, `Berlin-107`, `Berlin-108`, `Berlin-111`, `Berlin-112`, `Berlin-113`, `Berlin-115`, `Berlin-116`, `Berlin-118`, `Berlin-119`, `Berlin-120`, `Berlin-121`, `Berlin-123`, `Berlin-124`, `Berlin-125`, `Berlin-126`, `Berlin-14`, `Berlin-15`, `Berlin-16`, `Berlin-17`, `Berlin-18`, `Berlin-19`, `Berlin-20`, `Berlin-22`, `Berlin-23`, `Berlin-24`, `Berlin-25`, `Berlin-26`, `Berlin-27`, `Berlin-28`, `Berlin-32`, `Berlin-34`, `Berlin-37`, `Berlin-39`, `Berlin-41`, `Berlin-42`, `Berlin-44`, `Berlin-45`, `Berlin-5`, `Berlin-6`, `Berlin-7`, `Berlin-8`, `Berlin-81`, `Berlin-9`, `Berlin-95`, `Berlin-97`, `Berlin-98`, `Berlin-99`, `Cologne-New-1`, `Cologne-New-2`, `Cologne-New-3`, `Duesseldorf-Beyer`, `Duesseldorf-Duesselpfoten`, `Duesseldorf-Gutshof`, `Duesseldorf-Morys`, `Duesseldorf-TKD`, `Duesseldorf-TierklinikZentrum`, `Frankfurt-127`, `Frankfurt-129`, `Frankfurt-52`, `Frankfurt-53`, `Frankfurt-54`, `Frankfurt-55`, `Frankfurt-57`, `Frankfurt-58`, `Frankfurt-59`, `Frankfurt-62`, `Frankfurt-63`, `Frankfurt-64`, `Frankfurt-66`, `Frankfurt-67`, `Frankfurt-68`, `Frankfurt-69`, `Frankfurt-77`, `Frankfurt-79`, `Frankfurt-80`, `Frankfurt-86`, `Frankfurt-93`, `Frankfurt-95`, `Frankfurt-96`, `Frankfurt-97`, `Frankfurt-98`, `Hamburg-100`, `Hamburg-101`, `Hamburg-102`, `Hamburg-103`, `Hamburg-104`, `Hamburg-105`, `Hamburg-106`, `Hamburg-70`, `Hamburg-71`, `Hamburg-73`, `Hamburg-74`, `Hamburg-75`, `Hamburg-76`, `Hamburg-77`, `Hamburg-78`, `Hamburg-79`, `Hamburg-80`, `Hamburg-81`, `Hamburg-83`, `Hamburg-84`, `Hamburg-85`, `Hamburg-90`, `Hamburg-91`, `Hamburg-94`, `Hamburg-95`, `Hamburg-96`, `Hamburg-97`, `Hamburg-99`, `Hannover-New-1`, `Hannover-New-3`, `Hannover-New-4`, `Herford-DeineHaustierpraxis`, `Internal-Ahlen-1`, `Internal-Bielefeld-1`, `Internal-Cologne-2`, `Internal-Duisburg-1`, `Internal-Hamburg-2`, `Internal-Karlsruhe-1`, `Internal-Potsdam-1`, `Internal-Regensburg-1`, `Internal-Rostock-1`, `Leipzig-1`, `Leipzig-6`, `Leipzig-Plenge`, `Leipzig-Ullrich`, `Munich-132`, `Munich-133`, `Munich-134`, `Munich-135`, `Munich-136`, `Munich-142`, `Munich-143`, `Munich-144`, `Munich-145`, `Munich-Gollierplatz`, `Munich-Heiss`, `Munich-Reddit-Rex-Schwabing`, `Munich-Reddit-Thumm-Goetzke`, `Munich-Szober`, `Munich-Tiermed-Tierschutz`, `Nuremberg-New-3`, `Nuremberg-New-6`, `Stuttgart-138`, `Stuttgart-139`, `Stuttgart-140`, `Stuttgart-141`, `Stuttgart-143`, `Stuttgart-144`, `Stuttgart-New-3`, `dresden-animal-hospital-heath`, `dresden-benitz-striesen`, `dresden-diagnostikzentrum`, `dresden-hechtpark-fischer`, `dresden-hoehne-loebtau`, `dresden-lunavet`, `dresden-nachtigall-heidenau`, `dresden-neustadt-center`, `dresden-waldpark`, `dresden-wolf-tiger-neustadt`, `leipzig-tierarztpraxis-gohlis`, `leipzig-tierarztpraxis-plagwitz`, `leipzig-tierarztzentrum-sued`, `leipzig-university-kleintierklinik`, `mainz-hristov-gonsenheim`, `mainz-julier-hechtsheim`, `mainz-rheinallee-neustadt`, `munich-center-small-animal`, `munich-kiessling`, `munich-lmu-kleintierklinik`, `munich-tierarztpraxis-haidhausen`, `munich-umanski`, `nuremberg-dietz`, `nuremberg-langwasser-probst`, `nuremberg-lipper-erlenstegen`, `nuremberg-medivet-steinbuehl`, `nuremberg-nordring-klinik`, `stuttgart-anicura-plieningen`, `stuttgart-spaeth-moehringen`, `stuttgart-tierarztpraxis-esslingen`, `stuttgart-tierarztpraxis-mitte`, `stuttgart-tierarztzentrum-west`, `stuttgart-tierklinik-ludwigsburg`, `stuttgart-weinmann-west`.

**12 listings. The recorded URLs point to practice or institutional pages without an attributable visitor report.**

`Frankfurt-60`, `Internal-1`, `Internal-4`, `Internal-6`, `Internal-Augsburg-1`, `Internal-Bremen-1`, `Internal-Cologne-1`, `Internal-Giessen-1`, `Internal-Hamburg-1`, `Internal-Heidelberg-1`, `Internal-Luneburg-1`, `nuremberg-hafen-24h`.

**2 listings. A recommendation names the practice but does not establish a firsthand visit.**

`Frankfurt-65`, `dortmund-lawrence-mayfeld`.

**1 listings. The link opens the practice’s map entry without identifying an individual review.**

`Frankfurt-82`.

</details>

The main workspace and design checkout use the same evidence rule for badges and counts. Validation covered map and card presentation, city and district filtering, duplicate records, pending reports, closed listings, the coverage report and the source links. Both prototypes now use the same categories. Their 15 former community entries reduced to the same two reports.

Isolated local builds rendered 315 pages each. An independent comparison matched all 282 rendered practice cards across 65 city pages in each build to the catalog audit, checked the two visitor links, and verified the coverage page. Frontend tests passed (921 main and 1,041 design), and both lint runs passed. The prototype passed all five model tests. Browser checks at 390 px and 1,280 px verified both prototype concepts' two visitor links, 209 unconfirmed results and filter persistence. The active design chat's newer layout and current files were included in verification.

Rollback is scoped to the F6 evidence metadata, classification, displays, tests and prototype projection. Rebuild the prototype and repeat the rendered-count comparison after a rollback or evidence update.

### 2026-11-29T23:45:17+01:00 F3 medication prices corrected locally and F6 website evidence reconciled

**F3 is fixed and verified locally. Release change remains unverified. F11 and F17 remain pending Ali's input.**

The medication guide claimed that asking for a prescription could save 40%, that the vet price was 20% to 50% higher, and that ordering pharmacy-only products online was often 20% to 40% cheaper. The three claims lacked dated, comparable quotes for the same medicine, strength and quantity including prescription and delivery charges. We removed all three. The guide now tells readers how to compare their actual totals. Related advice on long-term prescriptions, generics, bulk orders and insurance uses individual prices or policy terms. F11's commercial attribution, click handling and delivery claim still await the owner's decision.

**F6 website evidence.** Some listings downgraded in the earlier visitor-report audit had recorded a website check in their notes or contact field without storing a source as official language evidence. Four current practice pages establish both English service and the listed location. The corrections add the specific dated source to each record and the prototype projection.

| Public listing | What the practice publishes |
| --- | --- |
| Medivet Tierarztpraxis Nürnberg | The team lists English among its spoken languages at Konstanzenstraße 90. [Medivet Nürnberg](https://www.medivetgroup.com/de-de/tierarzt/nuernberg/) |
| Tierarztpraxis Rheinallee, Mainz | Its page is titled “English speaking vet” and identifies the practice at Rheinallee 89. [Practice page for English-speaking owners](https://www.tierarztpraxis-rheinallee.de/englisch) |
| LUNAVET, Dresden | The contact page identifies Wernerstraße 38 and lists English among the team's languages. [LUNAVET contact and languages](https://www.luna-vet.de/kontakt) |
| Deine Haustierpraxis, Herford | The practice advertises English-speaking care at Oststraße 23. [Herford practice's English-service page](https://deine-haustierpraxis.de/en/) |

**Open location discrepancy.** Dr. Erdmute Lipper names clinicians who offer consultations in English at Frankenstr. 119, 90461 Nürnberg. The catalog entry `nuremberg-lipper-erlenstegen` points to Günthersbühler Str. 2, 90491 Nürnberg. Reconcile the listing identity, contact and map location before crediting the language evidence there. Translated appointment instructions, a general English corporate site and an English admission form alone did not establish English consultations at other reviewed locations. [Dr. Lipper’s language and address page](https://www.dr-erdmute-lipper.de/wir-moechten-dass-sie-uns-verstehen-sprachen-in-der-praxis/)

The 282 public practices across 65 cities now comprise 74 official-website confirmations, two reviewed visitor reports, one government listing and 205 unconfirmed listings. All 70 previously classified official-website records were preserved. The two visitor reports still count once per practice. Mainz and Herford now qualify for the nearby verified-city list.

**Local verification.** The guide and four practice-source regressions failed before the corrections and passed afterward. Main passed 926 frontend tests and the current design snapshot passed 1,054. Both lint runs passed. The two isolated builds rendered 315 pages each. HTML checks covered the three price claims, prescription and delivery costs, the shipping table, emergency-fee wording, the F11 placement, all 282 city cards, and the coverage total. The price advice was visible at 390 and 1,280 CSS pixels with JavaScript disabled. All six prototype tests passed. Browser checks opened both prototype concepts locally, matched the four source links and reconciled their filter totals. Other chats' edits to the design layout and informational pages were preserved.

For a local rollback, revert the F3 wording, four website-evidence edits, prototype projection and associated test changes individually. Rebuild and recheck the published counts before making any release decision.

### 2026-11-29T23:58:09+01:00 F24 confirmation-file read failures verified locally

**F24 is fixed and verified locally. F11 and F17 remain pending Ali's input. The release remains unverified.**

The F23 helper already reads the complete file and checks line boundaries and UTF-8 before transmitting a snapshot. F24 makes an incomplete snapshot an explicit read error for the operator and distinguishes a missing file and permission denial in the helper's diagnostics. The importer now reports an empty queue only after a zero-byte snapshot, a valid completion receipt in write mode, and a successful helper exit. A file containing only blank lines gets its own message after successful completion.

Both checkouts passed end-to-end command-line checks using synthetic files, local pipes in place of SSH and OS-blocked networking. In ordinary and dry-run mode, a missing file, a real permission denial, a disk-read error injected after the first record and invalid UTF-8 all exited with status 1. In every case the byte count sent back for acknowledgement was zero, the local catalog stayed unchanged, no backup was created, and an existing queue remained byte-for-byte intact. A missing file stayed missing. Errors disclosed no test record content. The empty-file, blank-only and healthy two-record controls also passed. Regression tests cover a failed session following an empty snapshot and protect the F23 overlap and retry behavior.

The full local API, deployment and maintenance suites passed (307 main, 322 design). Updates were applied against the pre-edit contents of each checkout. For local rollback, revert only the F24 reporting, test and runbook changes together, preserving the F23 protocol, review catalog and pending queue.

### 2026-11-30T01:56:47+01:00 F11 and F17 local release candidate update

The signed-in EnglishSpeakingVets Awin publisher profile offered Join Programme for Shop Apotheke DE, advertiser 13808. A targeted owner-authorized Gmail search found no direct merchant agreement or merchant-specific approval. The release candidate treats the placement as editorial, removes its affiliate event and unsupported delivery comparison, and preserves the separately disclosed Medpets placement. Reassess if an agreement is produced.

Ali approved the private-submission retention periods and deletion ownership. The local candidate includes and exercises scoped erasure and replay on synthetic data. Production activation is outstanding for the actual inbox, archive lifecycle and restore procedure. [Operator procedure](../api/privacy-operations.md)

The owner then authorized applying for Shop Apotheke DE and accepting its programme terms. The publisher application for the registered website was submitted and Awin displayed Pending Approval. The local link stays editorial. Additional F17 tests cover rejected database commits, interrupted file publication and a busy SQLite checkpoint. The command records exactly which projections still need cleanup and reports whether the database already committed.

## 2026-11-30T02:31:34+01:00 Assembled local candidate

**Release UNVERIFIED.** The latest decisions and disposition of all 29 findings apply to candidate `75464e7a071b075143eb68b710df69952511aff2`. Older open counts describe their dated snapshots. F11 has an authorized merchant application with approval pending and an ordinary link. F17 has an approved schedule and a named deletion owner. The real inbox, daily expiry job and backup provider's 30-day lifecycle are still pre-launch checks. [Candidate handoff and launch conditions](LOCAL_RELEASE_CANDIDATE.md)

The final local run passed 1,064 frontend and 353 backend, deployment and maintenance tests. Names and counts from all 65 city pages matched the catalog and structured data. Browser checks covered the directory and private forms at 390 and 1440 CSS pixels, lost or stalled scripts at both directory entry points, native 200% zoom and the VoiceOver contact-success announcement. Loopback Nginx served all 316 HTML routes from the candidate. Its hashed JS/CSS responses carry immutable caching. The favicon, stable font CSS and HTML revalidate, and a missing hashed asset returns 404 without immutable caching.

### Local candidate performance

The original audit reported mobile LCP medians of 4.20 to 6.15 seconds. This comparison replayed the original 15 routes on the local design preview and on the assembled release artifact served by the candidate Nginx rules. Each side used three fresh browser contexts for each route and profile, 90 runs per side. Both sides of the paired replay used Lighthouse 13.4.0 and Chromium 152 with simulated throttling. The historical audit reported Lighthouse 13.6.0. Mobile used 390 by 844, 150 ms RTT, 1,638.4 kbps and 4x CPU slowdown. Desktop used 1440 by 900, 40 ms RTT, 10,240 kbps and 1x CPU. Third-party services were unavailable. The delivery comparison includes both the site changes and the difference between the preview server and configured Nginx. All values below are three-run medians.

The cold request chain included the HTML, site CSS and an additional blocking font stylesheet. The candidate bundles the local font declarations with the site CSS and negotiates gzip. Homepage HTML transferred 13,844 bytes compressed versus 115,004 bytes with identity encoding. The main stylesheet transferred 12,420 versus 72,523 bytes. The medians improved for all 15 routes on both profiles. Fourteen mobile medians still exceed 2.5 seconds. These lab observations leave production LCP and interaction latency unverified.

| Route | Mobile before / candidate (s) | Desktop before / candidate (s) | Candidate CLS mobile / desktop | Candidate TBT mobile / desktop (ms) |
| --- | ---: | ---: | ---: | ---: |
| `/` | 6.00 / 3.04 | 1.21 / 0.70 | 0.000 / 0.000 | 0 / 0 |
| `/vets/stuttgart` | 6.75 / 3.60 | 1.24 / 0.73 | 0.000 / 0.000 | 0 / 0 |
| `/vets/leipzig` | 6.01 / 3.16 | 1.12 / 0.68 | 0.000 / 0.000 | 0 / 0 |
| `/vets/cologne` | 5.85 / 3.01 | 1.13 / 0.64 | 0.000 / 0.000 | 0 / 0 |
| `/vets/stuttgart/stuttgart-west` | 5.56 / 2.86 | 1.04 / 0.57 | 0.000 / 0.000 | 0 / 0 |
| `/blog/vet-costs-germany` | 4.50 / 2.70 | 0.88 / 0.56 | 0.000 / 0.000 | 0 / 0 |
| `/blog/moving-to-germany-with-pet` | 4.50 / 2.70 | 0.88 / 0.56 | 0.000 / 0.000 | 0 / 0 |
| `/blog/best-dog-food-germany` | 4.65 / 2.70 | 0.92 / 0.60 | 0.000 / 0.000 | 0 / 0 |
| `/blog/best-cat-food-germany` | 4.50 / 2.70 | 0.88 / 0.56 | 0.000 / 0.000 | 0 / 0 |
| `/blog/pet-medication-germany-guide` | 4.35 / 2.70 | 0.88 / 0.56 | 0.000 / 0.000 | 0 / 0 |
| `/blog/pet-insurance-germany` | 4.65 / 2.70 | 0.92 / 0.60 | 0.000 / 0.000 | 0 / 0 |
| `/guides/pet-emergency-germany` | 4.50 / 2.70 | 0.88 / 0.56 | 0.000 / 0.000 | 0 / 0 |
| `/about` | 4.05 / 2.40 | 0.76 / 0.52 | 0.000 / 0.000 | 0 / 0 |
| `/quality-promise` | 4.80 / 3.00 | 0.88 / 0.56 | 0.000 / 0.000 | 0 / 0 |
| `/contact` | 5.10 / 3.00 | 0.96 / 0.60 | 0.000 / 0.000 | 0 / 0 |

## 2026-11-30T02:53:55+01:00 Verified production deployment

Ali authorized release of `319aeda23121dde895c9e5c9fec01463162731a5`. The VPS checkout, origin/main and successful deploy marker matched. The public frontend and the running API both reported `4629830c63f240978063069e832313f7` for `release-dezlhvqv`. The earlier unexplained release transition remains historically unattributed.

The production pipeline passed 1,064 frontend, 215 API and 138 deployment and maintenance tests. Lint, compilation, 316 generated HTML pages and the 153-URL sitemap passed. GitHub quality checks also passed. Chromium at 1440 pixels and WebKit at 390 pixels verified both emergency filters, recovery, Google Maps rendering, contact form method and layout. The live artifact has 282 practices in 65 cities, including 12 Leipzig practices and nine Leipzig district pages. The retired Taucha route returned 404. Both duty-service links were checked without calling. The prior homepage bundle remained available. Stable files revalidate, fingerprinted bundles use immutable caching, and HTML negotiates gzip.

Hostinger displayed weekly automatic backups dated 16 and 23 November and an active dedicated contact mailbox with no forwarder. Deletion requests go to `contact@englishspeakinggermany.online`. Ali owns handling in that inbox. Mail delivery and staff handling were not tested. A fresh root-only backup was verified, including SQLite integrity and archived file digests. The daily systemd privacy job is enabled for 04:15 UTC. Its initial manual run under the production unit succeeded with zero records due and a protected backup of the decisions journal. It shares the deployment lock, excludes remote imports during maintenance and quiesces API writes. It expires managed submission archives and the four inventoried historical private backup files after 30 days. Current journal backups are separate from submission archives. Use the operator's restore and erasure procedure after any backup restore.

Previous source `0881ad5894d3632fddd6c84da639a2b1e388bef7`, serving ID `b60d720b9fc54e85a81f175edc235638` and `release-e3gyvqkc` constitute the prior pair. The protected baseline runtime, launcher, Nginx configuration and privacy service installation receipts are under `/var/backups/esv/candidate-319aeda-20261130` on the VPS. For rollback, pause the watcher, hold the deploy lock, restore the compatible frontend, API and dependencies, and verify both serving identities before resuming. Preserve all current private records, the privacy decisions journal and the mail holds. Never restore a historical store over newer submissions.

The watcher resumed and its poll reported `Up to date (319aeda)`. The retry timer is disabled. All three API workers and the master retained zero public email budget and disabled confirmations. IndexNow was skipped. Remote confirmation sweeps have no dedicated operator key installed. Their activation, future field performance measurements and participant testing are separate follow-ups.

## 2026-11-30T03:24:31+01:00 Mobile performance verification

The approved mobile implementation is `c9bb393d77291eebc1c2bb1fa4e0fecb77c5a380`. The deployment baseline is `319aeda23121dde895c9e5c9fec01463162731a5`. The new checkout retains the earlier deployment receipt and the changes are limited to frontend asset delivery. The independent exact-head review was clean. The local locked frontend, 1,066 tests, lint, 316 static HTML pages and the 153-URL sitemap passed. Chromium and WebKit verified all 15 routes at 390 and 1440 pixels. The Chromium guide check covered the guides index and 55 articles at both widths.

The table gives median largest contentful paint in seconds over three cold loads per route per revision and protocol. Lighthouse 13.4.0 used a 390 by 844 viewport, 150 ms round trip, 1,638 Kbps throughput and 4x simulated CPU slowdown. Both revisions used the same local gzip server, Chromium, settings and blocked external providers. Public production headers confirmed HTTP/2 and gzip. The original HTTP/1.1 audit setup and the HTTP/2 replay have separate before-and-after measurements.

| Route | HTTP/1.1 before | HTTP/1.1 mobile fix | HTTP/2 before | HTTP/2 mobile fix |
| --- | ---: | ---: | ---: | ---: |
| `/` | 2.89 | 2.45 | 2.40 | 2.10 |
| `/vets/stuttgart` | 3.45 | 2.55 | 2.85 | 2.10 |
| `/vets/leipzig` | 3.00 | 2.61 | 2.25 | 1.95 |
| `/vets/cologne` | 3.00 | 2.61 | 2.25 | 2.03 |
| `/vets/stuttgart/stuttgart-west` | 2.86 | 2.44 | 2.33 | 2.10 |
| `/blog/vet-costs-germany` | 2.70 | 2.10 | 2.10 | 1.80 |
| `/blog/moving-to-germany-with-pet` | 2.70 | 2.25 | 2.10 | 1.80 |
| `/blog/best-dog-food-germany` | 2.70 | 2.25 | 2.10 | 1.80 |
| `/blog/best-cat-food-germany` | 2.70 | 2.25 | 2.10 | 1.80 |
| `/blog/pet-medication-germany-guide` | 2.70 | 2.25 | 2.10 | 1.80 |
| `/blog/pet-insurance-germany` | 2.70 | 2.25 | 2.10 | 1.80 |
| `/guides/pet-emergency-germany` | 2.70 | 2.25 | 2.10 | 1.80 |
| `/about` | 2.40 | 2.10 | 1.95 | 1.80 |
| `/quality-promise` | 3.00 | 2.70 | 2.55 | 2.25 |
| `/contact` | 3.00 | 2.40 | 2.25 | 1.95 |

All 15 routes met 2.5 seconds in the HTTP/2 replay, up from 13. The route medians ranged from 1.80 to 2.25 seconds. In the HTTP/1.1 replay 11 met the target, up from one. Stuttgart, Leipzig, Cologne and the quality promise still took 2.55 to 2.70 seconds. Across the 15 routes the median first paint in that replay improved from 2.25 to 1.05 seconds. The two preloaded font files shrank from 98,956 to 43,132 bytes. The remaining licensed glyphs still have local font coverage.

A second check applied Chrome network and CPU throttling during page loads and read the browser's LCP entries. Over three cold loads per revision, the homepage changed from 1.12 to 1.68 seconds, Stuttgart from 1.47 to 1.18 seconds and the quality promise from 2.05 to 1.03 seconds. All three passed the target in that check. Real visitor LCP and INP are unmeasured.

### 2026-11-30T03:36:27+01:00 Production release verification

GitHub quality and security checks passed for the approved commit. The VPS passed 1,066 frontend, 215 API and 138 deployment and maintenance tests. Source, success marker, API health and public HTML release identity match `c9bb393d77291eebc1c2bb1fa4e0fecb77c5a380` and `f64a62da93e9492ca3fac2f9b76ccd31` in `release-5zc7a6ba`. All five public font subsets matched the reviewed files byte for byte. Read-only public WebKit at 390 px and Chromium at 1440 px confirmed page layout, directory controls, Leipzig emergency filtering, the 12 restored listings and private-form navigation. The mobile map/list switch responded. External providers were blocked in these smoke checks.

The managed private archive and the separate privacy decisions backup passed integrity checks before publication. The previous compatible pair is source `319aeda23121dde895c9e5c9fec01463162731a5`, directory `release-dezlhvqv`, ID `4629830c63f240978063069e832313f7`. Follow the paired rollback procedure and preserve newer submissions and the current decisions journal. The deployment watcher resumed and reported `Up to date (c9bb393)`. Privacy expiry is active, public mail budget is zero, confirmation mail is disabled and IndexNow was skipped. The historically unattributed release transition remains unverified. [GitHub quality run](https://github.com/eoz1122/vet-directory/actions/runs/46340532281)

## 2026-11-30T15:41:43+01:00 HTTP/1.1 mobile follow-up

The local implementation `cde3ed7ca0fb9caa622f3b74cb8a6547d9221c43` includes the missing-pet guide and was compared with production source `d3090ade9569760cef935760b539c211172e544a`. Each value below is the median largest contentful paint in seconds from three cold Lighthouse 13.4.0 runs per route, per revision, per protocol. Both builds used the same loopback gzip server and Chromium 152. The mobile profile used a 390 by 844 viewport, 150 ms simulated RTT, 1,638 Kbps throughput and 4x CPU slowdown. External providers were blocked.

| Route | HTTP/1.1 before | HTTP/1.1 after | HTTP/2 before | HTTP/2 after |
| --- | ---: | ---: | ---: | ---: |
| `/` | 2.44 | 2.44 | 2.10 | 2.10 |
| `/vets/stuttgart` | 2.61 | 2.25 | 2.10 | 1.80 |
| `/vets/leipzig` | 2.55 | 2.25 | 1.95 | 1.80 |
| `/vets/cologne` | 2.55 | 2.25 | 2.03 | 1.80 |
| `/vets/stuttgart/stuttgart-west` | 2.44 | 2.25 | 2.10 | 1.80 |
| `/blog/vet-costs-germany` | 2.10 | 2.10 | 1.80 | 1.80 |
| `/blog/moving-to-germany-with-pet` | 2.25 | 2.25 | 1.80 | 1.80 |
| `/blog/best-dog-food-germany` | 2.25 | 2.25 | 1.80 | 1.80 |
| `/blog/best-cat-food-germany` | 2.25 | 2.25 | 1.80 | 1.80 |
| `/blog/pet-medication-germany-guide` | 2.25 | 2.25 | 1.80 | 1.80 |
| `/blog/pet-insurance-germany` | 2.25 | 2.25 | 1.80 | 1.80 |
| `/guides/pet-emergency-germany` | 2.25 | 2.25 | 1.80 | 1.80 |
| `/about` | 2.10 | 2.10 | 1.80 | 1.80 |
| `/quality-promise` | 2.70 | 2.25 | 2.25 | 1.95 |
| `/contact` | 2.40 | 2.40 | 2.03 | 2.10 |

HTTP/1.1 improved from 11/15 routes at or below 2.50 seconds to 15/15. The highest candidate route median was 2.44 seconds. All 45 individual candidate HTTP/1.1 runs were below 2.50 seconds, with Lighthouse performance scores of at least 98. HTTP/2 passed 15/15. These are lab measurements. No real visitor data was collected.

The earlier homepage regression reproduced with throttling applied during browser loading. On the deployed build Chromium painted the saved introduction, then counted a slightly larger paint of the same paragraph when React split its text around the city count. With every other asset held constant, rendering the introduction as one text run eliminated the second candidate. Discovering the actual homepage stylesheet before the inline bootstrap and font requests brought first paint forward. Across five cold HTTP/2 visits per revision, median homepage LCP went from 1.66 to 0.80 seconds. In the isolated text-only experiment the median was 1.24 seconds. The homepage text, fonts and consent actions are preserved.

City and district routes share a single parent-city payload with its listings, nearby cities and summary. It derives those values from the existing alias, verification and proximity rules at build time. All 65 city snapshots retained 282 listing cards in total, including 12 in Leipzig. The audited city and district pages loaded only their city payload in both browsers. The generated routes for all 65 cities and 187 districts were checked against the build registry. The quality promise page now ships the same bottom crop that its CSS displayed. At the tested mobile density its photograph is 41,692 bytes.

The locked frontend build produced 317 HTML pages and a 154-URL sitemap. All 1,075 frontend tests and lint passed. Chromium and WebKit checked the 15 routes at 390 and 1440 pixels against the guide-release baseline. The checks compared visible main text, headings, canonicals, overflow and photo geometry. They also exercised city-to-city navigation, back navigation, saved filters, emergency filtering and the recovery link when a city chunk could not load. In WebKit, an automated click immediately after jumping to the offscreen Stuttgart-West link could miss while the list settled on both revisions. Scrolling the link into view and waiting for its position to stabilize allowed an ordinary click at both widths. The guide index and all 56 articles also passed the guide design checks at both widths. This follow-up was tested locally. The earlier unattributed release remains unverified.

## 2026-11-30T18:06:03+01:00 Production deployment and 15-page mobile retest

Published the approved `cde3ed7ca0fb9caa622f3b74cb8a6547d9221c43`. The VPS checkout and success marker matched the commit. Public files and API health returned release ID `a9c6e9f5869a4a3d9bea81d0ee035614`, served from `release-1umik0m9`. The retained rollback pair is `d3090ade9569760cef935760b539c211172e544a`, `release-_m1eykt0`, ID `069c2351c85843a5b4dc384b8990c3e1`. Paired rollback must preserve newer submissions and the current privacy journal. The managed private archive and separate decisions backup matched live data and passed database integrity checks before publication. The deployment watcher resumed. Public and confirmation mail remain on hold. IndexNow was skipped.

Each cell is the median largest contentful paint in seconds over three cold Lighthouse 13.4.0 mobile visits to the public URL. Chromium 152 used a 390 by 844 viewport at 2x density, with 150 ms simulated RTT, 1,638.4 Kbps throughput and 4x CPU slowdown. The document response confirmed the protocol in every run. Optional external providers were blocked and analytics consent was declined.

| Public route | HTTP/1.1 | HTTP/2 |
| --- | ---: | ---: |
| `/` | 2.94 | 2.73 |
| `/vets/stuttgart` | 2.12 | 1.72 |
| `/vets/leipzig` | 1.97 | 1.69 |
| `/vets/cologne` | 1.96 | 1.68 |
| `/vets/stuttgart/stuttgart-west` | 1.96 | 1.68 |
| `/blog/vet-costs-germany` | 1.82 | 2.28 |
| `/blog/moving-to-germany-with-pet` | 1.83 | 1.68 |
| `/blog/best-dog-food-germany` | 1.81 | 2.28 |
| `/blog/best-cat-food-germany` | 1.81 | 1.69 |
| `/blog/pet-medication-germany-guide` | 1.81 | 2.28 |
| `/blog/pet-insurance-germany` | 1.81 | 1.77 |
| `/guides/pet-emergency-germany` | 2.56 | 1.69 |
| `/about` | 1.67 | 1.68 |
| `/quality-promise` | 1.81 | 1.56 |
| `/contact` | 1.85 | 1.57 |

HTTP/1.1 met the 2.50-second target on 13/15 routes. HTTP/2 met it on 14/15. Across five additional cold homepage visits with network and CPU throttling applied in the browser, median HTTP/2 LCP was 0.86 seconds. These are lab results on the live site. Field performance remains unmeasured.

All 15 pages returned HTTP 200, loaded an interactive main view and passed canonical and overflow checks in 390 px WebKit and 1440 px Chromium. Audited city and district pages loaded their city bundles. The Quality Promise page loaded the cropped image. Leipzig emergency filtering, the 12 listings after reset, and the missing-pet guide passed on both browsers. The earlier unattributed release transition remains unverified.

The VPS passed 1,075 frontend tests, 215 API tests and 138 deployment and maintenance tests. The resumed watcher reported `Up to date (cde3ed7)`. GitHub quality and security checks also passed. [GitHub run](https://github.com/eoz1122/vet-directory/actions/runs/46467467286)

## 2026-11-30T23:32:09+01:00 Homepage and national emergency guide mobile paint retest

Local candidate `4b369f5c6c7aa6eadccd036f3f9ba07008ca220d` changes the saved HTML for the homepage and Germany pet emergency guide. Both pages let CSS discover the fonts and the application entry discover module dependencies. All 317 generated pages were compared with the previous build. Only the two target routes changed their resource hint lists. The source and release baseline is `cde3ed7`.

Each number is the median largest contentful paint in seconds for three cold HTTPS navigations to the built candidate, for a total of 90 runs. Lighthouse 13.4.0 and Chromium 152 used a 390 by 844 viewport at 2x density, 150 ms simulated RTT, 1,638.4 Kbps and 4x CPU slowdown. The private TLS preview used gzip and 15 ms added transport latency per direction. Each document returned 200 and negotiated the specified protocol. External providers were blocked, and analytics consent was declined.

| Candidate route | HTTP/1.1 | HTTP/2 |
| --- | ---: | ---: |
| `/` | 1.26 | 1.08 |
| `/vets/stuttgart` | 2.31 | 1.83 |
| `/vets/leipzig` | 2.31 | 1.83 |
| `/vets/cologne` | 2.32 | 1.83 |
| `/vets/stuttgart/stuttgart-west` | 2.32 | 1.83 |
| `/blog/vet-costs-germany` | 2.32 | 1.68 |
| `/blog/moving-to-germany-with-pet` | 2.32 | 1.76 |
| `/blog/best-dog-food-germany` | 2.47 | 1.76 |
| `/blog/best-cat-food-germany` | 2.47 | 1.76 |
| `/blog/pet-medication-germany-guide` | 2.32 | 1.76 |
| `/blog/pet-insurance-germany` | 2.32 | 1.76 |
| `/guides/pet-emergency-germany` | 1.75 | 1.08 |
| `/about` | 2.32 | 1.76 |
| `/quality-promise` | 2.35 | 1.98 |
| `/contact` | 2.32 | 1.83 |

All 15 candidate routes met the 2.50-second target on both protocols.

An additional experiment fetched the deployed pages and assets from the public origin and removed just the hints in the local browser’s document response. The control response went through the same interception. This is a read-only experiment. Its absolute timings cannot be compared directly with ordinary public navigations.

| Browser experiment | HTTP/1.1 control | HTTP/1.1 candidate | HTTP/2 control | HTTP/2 candidate |
| --- | ---: | ---: | ---: | ---: |
| `/` | 3.21 | 2.16 | 3.44 | 2.16 |
| `/guides/pet-emergency-germany` | 2.00 | 1.71 | 2.51 | 1.73 |

With throttling applied during actual browser loading, the first viewport also painted earlier. The shared React controls mounted roughly 0.3 seconds later. On a cold slow connection the existing optional font faces can use the system fallback for that visit. Directory search, saved-filter recovery to the static city index and the guide’s section links passed browser checks. Both target pages retained readable content with JavaScript disabled.

The locked build, lint and all 1,077 frontend tests passed. Chromium and WebKit checked the 15 routes at 390 and 1440 pixels, including directory search, saved filters, the guide table of contents and visible content with JavaScript disabled on the two focus routes. The guide design suite checked the index and all 56 articles at both widths. The exact candidate received an independent code review with no actionable findings. The earlier unattributed release transition remains unverified.

## 2026-11-30T23:43:49+01:00 Production deployment of 4b369f5 and mobile results

Published `4b369f5c6c7aa6eadccd036f3f9ba07008ca220d`. The VPS checkout and success marker matched the approved commit. Public static files and API health reported `e322b0d23227435f954717d64078f6cf` from `release-we0ko32h`. The retained previous release is `cde3ed7ca0fb9caa622f3b74cb8a6547d9221c43` in `release-1umik0m9`, ID `a9c6e9f5869a4a3d9bea81d0ee035614`. For rollback use the paired recovery procedure and preserve newer submissions. Before publication the private archive and separate privacy decisions backup matched the live records and passed integrity checks. The deployment watcher resumed with the mail holds intact and IndexNow skipped.

Each entry is the median largest contentful paint in seconds for three cold visits to the public URL on the indicated protocol. The 90 runs used Lighthouse 13.4.0 with Chromium 152 at 390 by 844 pixels, 2x density, 150 ms simulated RTT, 1,638.4 Kbps and 4x CPU slowdown. Each document returned 200 and negotiated the requested protocol. Optional external providers were blocked and analytics consent was declined. The pass criterion uses the unrounded median at or below 2.50 seconds.

| Public route | HTTP/1.1 | HTTP/2 |
| --- | ---: | ---: |
| `/` | 1.68 | 1.53 |
| `/vets/stuttgart` | 2.11 | 1.71 |
| `/vets/leipzig` | 1.97 | 1.68 |
| `/vets/cologne` | 1.96 | 1.68 |
| `/vets/stuttgart/stuttgart-west` | 1.96 | 1.68 |
| `/blog/vet-costs-germany` | 2.41 | 1.68 |
| `/blog/moving-to-germany-with-pet` | 1.81 | 1.68 |
| `/blog/best-dog-food-germany` | 1.82 | 2.28 |
| `/blog/best-cat-food-germany` | 1.81 | 2.28 |
| `/blog/pet-medication-germany-guide` | 1.81 | 2.13 |
| `/blog/pet-insurance-germany` | 2.41 | 2.13 |
| `/guides/pet-emergency-germany` | 1.53 | 1.53 |
| `/about` | 1.84 | 1.68 |
| `/quality-promise` | 1.81 | 1.56 |
| `/contact` | 1.86 | 1.70 |

HTTP/1.1 passed on 15/15 routes. HTTP/2 passed on 15/15. The live HTML check confirmed the expected stylesheet, entry module, canonical and preload policy on every page. These are controlled mobile lab measurements of the public site. Real-visitor performance remains unmeasured. The historical unattributed release transition remains unverified.

Six individual HTTP/1.1 cold loads exceeded 2.50 seconds. Each occurred once in three visits to the corresponding page. All 45 HTTP/2 visits were within target.

| Individual HTTP/1.1 miss | Seconds |
| --- | ---: |
| `/vets/stuttgart` | 2.71 |
| `/vets/leipzig` | 2.63 |
| `/vets/cologne` | 2.56 |
| `/blog/vet-costs-germany` | 2.56 |
| `/blog/best-cat-food-germany` | 2.56 |
| `/blog/pet-insurance-germany` | 2.56 |

Directory search, saved filters and the guide’s fees link worked in 390 px WebKit and 1440 px Chromium. The VPS passed 1,077 frontend, 215 API and 138 deployment and maintenance tests. The resumed watcher reported `Up to date (4b369f5)`. GitHub quality and security checks passed. [GitHub run](https://github.com/eoz1122/vet-directory/actions/runs/46528544074)

## 2026-12-01T00:20:50+01:00 Six HTTP/1.1 cold-load outliers and local retest

Local candidate `5b90f7dd930072a163eb76c98f25652a1e6e320d` was built against the application serving as `4b369f5`. Prior receipts have the six individual LCP values but do not retain the corresponding network traces. The following diagnosis uses new read-only measurements and comparisons on the same six routes. No production release was made.

On the public site, 4 of 84 new cold HTTP/1.1 Lighthouse visits exceeded 2.50 seconds. In 5 traces the roughly 80 KB shared React bundle finished transferring before the browser recorded the largest paint. Of those, 4 exceeded the target. In the other 79 traces there were 0 misses. For Cologne, one slow simulated graph ended at the React bundle around 2.56 seconds. A faster trace for that same heading ended at the Inter font around 1.96 seconds. The cat-food guide also registered a later paint of its text in slow traces. These are simulated mobile times derived from real public navigations.

| Public route | New HTTP/1.1 visits | Over 2.50 s | Median, s | Highest, s |
| --- | ---: | ---: | ---: | ---: |
| `/vets/stuttgart` | 12 | 0 | 2.11 | 2.16 |
| `/vets/leipzig` | 12 | 0 | 1.96 | 2.00 |
| `/vets/cologne` | 18 | 2 | 1.96 | 2.57 |
| `/blog/vet-costs-germany` | 12 | 0 | 1.81 | 1.83 |
| `/blog/best-cat-food-germany` | 18 | 2 | 1.81 | 2.56 |
| `/blog/pet-insurance-germany` | 12 | 0 | 1.81 | 2.45 |

The six snapshots previously announced both fonts and multiple JavaScript files before the render-blocking CSS. Reordering the stylesheet alone helped on the private TLS preview but left misses in a controlled browser replay of the public resources. Suppressing the saved consent panel alone also left misses. The selected resource change moves CSS ahead of the hints and preloads Inter for the three directory headings or Work Sans for the three article leads. The other font remains available through CSS. The JavaScript module hints are preserved. In a separate check, the saved consent panel supplied the largest paint on the three city pages despite a prior decline. The initial document now hides only its static panel when the visitor already has a valid choice.

In a separate read-only browser experiment using public assets, a locally edited copy of the public HTML used the candidate’s hint order and hid the static prompt for the saved choice. The edited responses had 0/12 HTTP/1.1 misses. The unmodified HTML run through the same interception had 4/18. Document interception affects absolute timings, so these runs are additional evidence for the local decision.

The full local comparison used Lighthouse 13.4.0, Chromium 152, a 390 by 844 mobile viewport at 2x density, 150 ms simulated RTT, 1,638.4 Kbps throughput, 4x CPU slowdown, a declined analytics choice and blocked external services. The built candidate used gzip over a private HTTPS preview with 15 ms added transport delay per direction. Each cell below uses six cold navigations. Every main document returned 200 and negotiated the specified protocol. Cutoffs use unrounded numbers.

| Candidate route | HTTP/1.1 median, s | HTTP/1.1 max, s | HTTP/2 median, s | HTTP/2 max, s |
| --- | ---: | ---: | ---: | ---: |
| `/` | 1.27 | 1.27 | 1.08 | 1.08 |
| `/vets/stuttgart` | 1.56 | 1.57 | 1.08 | 1.08 |
| `/vets/leipzig` | 1.56 | 2.31 | 1.08 | 1.08 |
| `/vets/cologne` | 1.56 | 1.57 | 1.08 | 1.08 |
| `/vets/stuttgart/stuttgart-west` | 2.31 | 2.32 | 1.83 | 1.83 |
| `/blog/vet-costs-germany` | 1.56 | 1.57 | 1.08 | 1.08 |
| `/blog/moving-to-germany-with-pet` | 2.32 | 2.46 | 1.76 | 1.76 |
| `/blog/best-dog-food-germany` | 2.32 | 2.46 | 1.76 | 1.76 |
| `/blog/best-cat-food-germany` | 1.56 | 1.57 | 1.08 | 1.08 |
| `/blog/pet-medication-germany-guide` | 2.32 | 2.32 | 1.76 | 1.76 |
| `/blog/pet-insurance-germany` | 1.56 | 2.46 | 1.08 | 1.68 |
| `/guides/pet-emergency-germany` | 1.75 | 1.75 | 1.08 | 1.08 |
| `/about` | 2.32 | 2.47 | 1.76 | 1.76 |
| `/quality-promise` | 2.35 | 2.35 | 1.98 | 1.98 |
| `/contact` | 2.31 | 2.32 | 1.83 | 1.83 |

The 15-page retest had 0/90 individual HTTP/1.1 visits and 0/90 HTTP/2 visits over target. The highest medians were 2.35 and 1.98 seconds, respectively. In six more interleaved candidate visits per affected route, 0/36 HTTP/1.1 visits missed. In a separate fresh-visitor check across the six routes, 0/24 candidate visits exceeded 2.50 seconds with no stored consent choice.

| Affected route | Paired HTTP/1.1 baseline median, s | Candidate median, s | Candidate maximum, s |
| --- | ---: | ---: | ---: |
| `/vets/stuttgart` | 2.31 | 1.56 | 1.57 |
| `/vets/leipzig` | 2.32 | 1.56 | 1.57 |
| `/vets/cologne` | 2.32 | 1.56 | 1.57 |
| `/blog/vet-costs-germany` | 2.31 | 1.56 | 1.57 |
| `/blog/best-cat-food-germany` | 2.32 | 1.56 | 1.57 |
| `/blog/pet-insurance-germany` | 2.32 | 1.56 | 1.57 |

With network and CPU throttling applied during browser loading, the six baseline route medians ranged from 0.92 to 1.02 seconds. The candidate range was 0.75 to 0.77 seconds. React mounted 0.10 to 0.15 seconds later, measured from the ready page replacing its static snapshot.

The locked build, lint and all 1,089 frontend tests passed. Hint policies changed on exactly six of 317 HTML documents. The static consent marker was present in the 316 application snapshots. Chromium and WebKit compared all 15 routes at 390 and 1440 pixels, including search and filters, first-time consent, both saved choices, blocked storage, unrecognized values and reopened settings. The guide design suite checked the index and all 56 articles at both widths. Read-only review identified a mismatch for unrecognized consent values. The follow-up correction passed a failing-first regression check and a focused review of the change, followed by the full candidate retest. The earlier unattributed release transition remains unverified.

## 2026-12-01T00:36:01+01:00 Production deployment of 5b90f7d and 180 cold mobile visits

Published `5b90f7dd930072a163eb76c98f25652a1e6e320d`. The VPS checkout and success marker matched the approved commit. Public static files and API health reported `fd01c00134ab42b7b322eb051b03ea49`, served from `release-g0jm7x8c`. The retained rollback pair is `4b369f5c6c7aa6eadccd036f3f9ba07008ca220d` in `release-we0ko32h`, ID `e322b0d23227435f954717d64078f6cf`. Use the paired recovery procedure and preserve newer submissions. Before publication the private archive and separate privacy decisions backup matched the live records and passed integrity checks. The deployment watcher resumed with the mail holds intact and IndexNow skipped.

Each cell is the median largest contentful paint in seconds for six cold visits to the public URL on the given protocol. The 180 runs used Lighthouse 13.4.0 with Chromium 152 at 390 by 844 pixels, 2x density, 150 ms simulated RTT, 1,638.4 Kbps and 4x CPU slowdown. Each document returned 200 and negotiated the requested protocol. Optional external providers were blocked and analytics consent was declined. The target uses unrounded medians of at most 2.50 seconds.

| Public route | HTTP/1.1 median, s | HTTP/2 median, s |
| --- | ---: | ---: |
| `/` | 1.68 | 1.69 |
| `/vets/stuttgart` | 1.70 | 1.69 |
| `/vets/leipzig` | 1.55 | 1.54 |
| `/vets/cologne` | 1.68 | 1.55 |
| `/vets/stuttgart/stuttgart-west` | 1.96 | 1.68 |
| `/blog/vet-costs-germany` | 1.56 | 1.54 |
| `/blog/moving-to-germany-with-pet` | 1.81 | 1.68 |
| `/blog/best-dog-food-germany` | 1.81 | 2.20 |
| `/blog/best-cat-food-germany` | 1.70 | 1.55 |
| `/blog/pet-medication-germany-guide` | 1.81 | 1.68 |
| `/blog/pet-insurance-germany` | 1.56 | 1.56 |
| `/guides/pet-emergency-germany` | 1.55 | 1.54 |
| `/about` | 1.81 | 1.57 |
| `/quality-promise` | 1.81 | 1.56 |
| `/contact` | 1.83 | 1.62 |

HTTP/1.1 passed on 15/15 route medians with 1/90 individual visits over target. HTTP/2 passed on 15/15 route medians with 0/90 individual visits over target. The slowest single load was 2.782 seconds on HTTP/1.1 and 2.280 on HTTP/2.

| Individual over-target visit | Protocol | Visit | LCP, s | Observed LCP before simulation, ms | React bundle finished, ms from navigation |
| --- | --- | ---: | ---: | ---: | ---: |
| `/quality-promise` | HTTP/1.1 | 5 | 2.782 | 241 | 205 |

The public HTML check verified the expected font and stylesheet order on the six changed routes and the application markup on all 15. These are controlled mobile lab measurements of the public site. Real-visitor performance remains unmeasured. The historical unattributed release transition remains unverified.

All 72 visits to the six changed routes met the target. The VPS passed 1,089 frontend tests, 215 API tests and 138 deployment and maintenance tests. At 390 px in WebKit and 1440 px in Chromium, the five consent states, reopening settings and Leipzig filtering passed. The deployment watcher reported `Up to date (5b90f7d)`. GitHub quality and security checks passed. [GitHub run](https://github.com/eoz1122/vet-directory/actions/runs/46536195908)
