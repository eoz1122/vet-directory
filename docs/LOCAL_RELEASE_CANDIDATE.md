# Local release candidate for EnglishSpeakingVets

The approved design and the verified system fixes are together on `codex/local-release-candidate-20261129`. The design base is `619934c`. The system audit cutoff is 29 November 2026 at 23:58 CET, including F24. This snapshot has local verification. Production approval is pending.

## What is in the candidate

The approved directory, sticky desktop map, city and district layouts, Guides catalogue, shared article layout, automatic related guides and remaining public pages are included. The audit records local fixes for F1, F2, F3, F5, F6, F9, F10, F12, F14, F18, F23, F24, F28 and F29. Those cover medication guide corrections, listing evidence, emergency filtering and Leipzig information, private form handling, notification defaults, static asset continuity, rollback, the Vite patch and confirmation import. F7 retains the owner's previously approved year rule. The withdrawn Leipzig ID is also absent from the API input list. [System audit and verification](AUDIT_BACKLOG.md)

## Directory reconciliation

| Public measure | Verified total |
| --- | ---: |
| Distinct active practices | 282 |
| Cities | 65 |
| Evidence from a practice website | 74 |
| Evidence from a reviewed visitor report | 2 |
| Evidence from a government source | 1 |
| Direct practice confirmations | 0 |
| English support unconfirmed | 205 |

The 77 listings with evidence plus the 205 unconfirmed listings account for all 282 public practices. The coverage report displays 2 community-verified practices. The catalogue retains historical IDs. The 292 active IDs accepted by the API include ten aliases and resolve to the 282 public entries. The checked city-page listing names and multiplicities match that deduplicated catalogue, and their structured-data totals match the rendered cards. [Local coverage report](http://127.0.0.1:4173/english-speaking-vet-access-germany)

Leipzig has 12 listings. Four cite practice websites and eight are unconfirmed. Ten listings appear on the nine district pages. Two records specify Leipzig without a district and appear on the city page. Both the homepage emergency filter and the city emergency filter show zero listings and recover when cleared. The withdrawn Taucha URL returns HTTP 404 and is absent from the sitemap. The emergency guide distinguishes university emergency admission from the Saxon on-duty service. Both displayed duty-service links use the corrected click-to-call number. These checks verify the published guide and links. [City](http://127.0.0.1:4173/vets/leipzig) · [Directory emergency filter](http://127.0.0.1:4173/?city=Leipzig&emergency=1) · [Emergency guide](http://127.0.0.1:4173/guides/emergency-vets-leipzig)

## Verification on the assembled build

- Frontend lint, type checking and production-mode build passed. All 1,055 frontend tests and 322 API, deployment and maintenance tests passed locally.
- All 315 public HTML routes returned HTTP 200 and matched the built bytes. Each has the approved header and a page heading. This includes 65 city pages and 187 district pages. The sitemap has 153 unique URLs.
- Chromium and WebKit exercised the Leipzig city, nine districts, both emergency-filter entry points and recovery, the withdrawn route, the emergency guide, coverage report and medication guide at 390 and 1440 CSS pixels. These checks used a read-only loopback server with external browser requests blocked.
- The SHA-256 of the complete build manifest is `066d591dd98cb5a28d7013b559ba9780b90c64d6f11d1c112fcecd2a625799c1`. To reproduce the fingerprint on this artifact, list all regular files under `web-app/dist` in relative path order, write each SHA-256 followed by two spaces, the relative path and a newline, then hash that UTF-8 list. The historical local review gallery is a preview-only overlay excluded from the release artifact.

## Decisions for Ali

1. **Shop-Apotheke (F11).** Does a separate paid referral agreement exist? The current partner inventory does not establish one. The answer determines the disclosure and click tracking. Any delivery claim still needs evidence or removal.
2. **Private submissions (F17).** Set the retention period for contacts, newsletter subscriptions, and practice confirmations, including their projections and backups. Name the person or role responsible for deletion requests and decide when backup copies expire. Engineering can then implement and test the deletion procedure.
3. **Production release.** Give separate, explicit approval to deploy once the remaining engineering items have been resolved or consciously accepted. Design approval is recorded. Keep public email queued, confirmation mail disabled and IndexNow off unless separately approved.

## Remaining engineering checks

The system ledger also has items awaiting closure for evidence wording (F4), static file caching (F8), narrow-screen reflow (F13), the API server dependency (F15), mobile performance (F16), fallback when page scripts fail (F19), the medication guide contents link (F20), deployment documentation and maintenance access (F21, F22), homepage structured data (F25), and touch targets and keyboard focus (F26, F27). These have varying evidence. For example, the candidate contains a matching medication anchor, while ten homepage structured-data entries still include a price range. Track the original acceptance criteria before closing them. The Nürnberg address discrepancy for Dr. Erdmute Lipper remains withheld from website-evidence credit. The participant exercise was deferred by the owner. [Original findings and subsequent evidence](AUDIT_BACKLOG.md)

Before an authorized live release, verify the actual deployment configuration, backup and paired rollback target, Google Maps on the intended host, and the frontend/API health of the deployed version. Keep live submission, email and indexing checks separate from this local build. The previous local preview can be restored by exchanging its retained build directory with the served local directory. Production has its own rollback procedure and release identity. [Deployment and rollback runbook](../deploy/security-rollout.md)
