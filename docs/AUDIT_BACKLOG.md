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
