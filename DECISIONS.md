# Architectural Decisions Log

This document records the major architectural choices, conventions, and security boundaries established for the **EnglishSpeakingVets** (Vet Directory) project.

As per the Global AI Directives, every entry here prevents logic drift and serves as the source of truth for AI agents and human developers. Every entry MUST include an ISO 8601 timestamp in its heading.

## 2026-12-30T23:53:47+01:00 - Keep directory searches and map framing in sync

Opening a Hannover pin zoomed to that clinic. A new search changed the displayed practices but left the camera at the previous pin, because the camera request tracked only geography.

Home supplies the same full set of matching pins to the markers and the camera before pagination. The camera key now includes the applied practice search, evidence, verification, home visit and emergency filters. A refinement with pins fits those results. Clearing a refinement or getting no matches uses the selected city, location or radius. Reset uses the same target. User movement, closing a popup, editing a location draft and changing pages do not trigger a new camera request.

Regression tests exercise the search after a pin selection, nationwide search, Reset and clearing with a radius. Reverting the map change restores the prior framing without changing data, listing eligibility, or city URLs.

## 2026-12-29T12:46:20+01:00 - Measure GA4 engagement on the focused page

The hidden analytics iframe introduced on 16 December sends page views but never receives focus. GA4 showed zero average engagement time over 20 sessions after the change. A twelve-second visit reproduced the missing timing in Chromium and WebKit.

Start the foreground clock after a consented page view. Send a measured `engagement_time_msec` through the existing iframe when focus or visibility ends, the page is left, or an explicit page view changes the route. Attribute the interval to the outgoing page and omit query strings and fragments. On withdrawal discard any unsent time and remove the listeners with the iframe. Keep ordinary page views, cookie handling and the existing consent choices.

Both browsers cancelled the final request in the isolated QA run when leaving the document. Report the first five focused seconds while the document is open, then report every fifteen focused seconds until the active interval ends. This preserves time already sent during a single-page visit if the last request is cancelled.

Test using the browser bundle and an isolated GA4 QA property with synthetic page views. The local baseline is `016d703`. Reverting the engagement commit restores the previous timing behaviour. Deployment and production GA4 settings are outside this change.

## 2026-12-27T00:37:00+01:00 - Place standard guide covers before the contents

Keep the opening answer or warning first. Put the existing cover above “On this page” in the same order visually and in the document. Emergency guide pages and the vet-access report retain their existing layouts, with emergency actions and report figures before the artwork. The catalogue article test checks these rules for new and existing articles.

This is a local preview. The baseline is `c0a03d2`. Revert the layout commit to restore the prior order.

## 2026-12-16T11:45:17+01:00 - Add eight practices across six new and two existing municipalities

Append eight practices and matching API identifiers to the consent release `f2e7a36`. Werder (Havel), Dahlenburg, Gräfelfing, Idstein, Lahr/Schwarzwald and Wesseln gain city pages. Bremen and Ludwigshafen am Rhein each gain one practice. The directory now contains 591 public practices in 347 municipalities, with 586 mapped practices and five home-visit services. Preserve all 21 held listings.

Use the [Werder practice's English booking instructions](https://xn--tierrzte-am-werderpark-34b.de/homepage/) and [Nina Weber's own profile in Bremen](https://www.kleintierpraxis-donner.de/team/) as practice evidence. Use Directory research and booking advice for the other six. Use the [small-animal appointment number for Idstein](https://tgz-idstein.de/kontakt-und-terminvereinbarung-tgz-idstein-.html). Wesseln is phone-only. Use Werder (Havel) for the address at Marktstraße 1b/c. That city is now the fourth nearest verified city to Berlin, about 36 km away. The ranking logic is unchanged.

Idstein and Lahr use destinations from the practices' own Google Maps links. The other coordinates come from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via Photon under the ODbL. [Dahlenburg](https://www.openstreetmap.org/way/234006358), [Wesseln](https://www.openstreetmap.org/node/1261278320) and [Bremen](https://www.openstreetmap.org/node/11210004123) have veterinary map features. [Werder](https://www.openstreetmap.org/node/9101415385), [Gräfelfing](https://www.openstreetmap.org/node/6511617536) and [Ludwigshafen](https://www.openstreetmap.org/node/12418998058) use address points. These identify the premises, with no assertion about the exact door.

Mobile WebKit at 390 px and desktop Chromium at 1440 px each opened all eight Google Maps pins in the local build and matched the positions, pop-ups, links and both directory views. Restore the preceding frontend and API together from `f2e7a36` with release ID `994112471d184964a9363c0a326aa953` if rollback is needed, preserving new submissions.

## 2026-12-16T10:48:31+01:00 - Avoid recording a scroll on an idle page

The tag treated the zero-size analytics frame as fully scrolled, even when the visitor never moved. Give the inert, invisible frame a fixed one-pixel viewport and a document taller than that viewport. The frame stays outside normal layout and keyboard navigation. Idle-page replays with the Google tag at 390 px in WebKit and 1440 px in Chromium then produced a single opted-in page view and zero scroll events. Explicit route views continued on navigation. No automatic parent-page scroll count is claimed.

## 2026-12-16T10:35:42+01:00 - Stop optional analytics without losing the visitor's draft

The static consent buttons record a choice while the app downloads. Load the Google Analytics tag only after an affirmative saved choice on the production host. Keep advertising storage denied. If storage is unavailable or saving fails, keep analytics off.

Ali chose immediate withdrawal without reloading. A global disable flag alone still allowed a queued form event to leave on navigation in mobile WebKit. Run the opted-in tag in a removable same-origin document at `/analytics-frame.html` with indexing disabled. Block further sends before removing it, erase analytics cookies and honour changes in other tabs. Keep explicit route views and site events. Automatic observation of the parent page's forms and history is intentionally excluded.

Local checks covered the static buttons under delayed script loading, opt-in, withdrawal with an unsent message, renewed consent, cross-tab withdrawal, blocked storage and previews. WebKit at 390 px and Chromium at 1440 px used local build files, the site's content security policy and intercepted analytics requests. The existing development dependency semver was patched from 6.3.1 to 6.3.2 during verification.

Keep this change local until release approval. Revert the local commit to undo it. If released, verify same-origin frame delivery and opt-in events. Restore the last verified frontend and API together for rollback, preserving submissions. The current baseline is `6b5a36e` with release ID `a875ddd2c7694dc299f5f9976ecd980d`.

## 2026-12-15T23:29:30+01:00 - Add 27 practices across 26 new municipalities

Append 27 practices and their matching API IDs to `3e63dae`. Melle has two distinct practices. The directory now contains 583 public practices in 341 municipalities, including 578 mapped locations and five unchanged home-visit services. Preserve the 21 existing holds. The sitemap gains 26 city pages. No district pages change.

Use the language statements from [filu Waiblingen](https://www.filu.vet/en/standorte/waiblingen), [Berg](https://www.tierarzt-berg.de/) and [Dreieich](https://www.tierarzt-dreieich.de/team/). The other 24 entries use Directory research with a booking prompt. Show the service limits for Dr. Petermann in Melle (acupuncture for dogs and horses) and the orthopaedics and rehabilitation practice in Sittensen. Five practices have phone contact without an established practice website. No calls were placed.

Location sources include 11 practice sites or linked maps, [Herrieden’s municipal directory](https://www.herrieden.de/wirtschaft-handel/unternehmensverzeichnis/136/tierarztpraxis-dr-jochen-eichelberger), three Spatz points and 12 points from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via Photon under the ODbL (seven veterinary points and five building or address points). These identify premises and may differ from patient entrances.

In Grimma use the [Zschoppach practice](https://www.tierarztpraxis-zschoppach.de/) at the village exit towards Leisnig. Its [named Google Maps listing](https://www.google.com/maps/place/Dr.+Barbara+Hoffmann+Tierarztpraxis/@51.2048602,12.8921289,17z/data=!3m1!4b1!4m6!3m5!1s0x47a70ea0389db0e1:0xd6cb062108caf949!8m2!3d51.2048602!4d12.8921289!16s%2Fg%2F1tqpy85v) matches [Spatz](https://www.spatz.vet/de/tierarzt/dr-barbara-hoffmann-tierarztpraxis) and the practice phone and website. The language directory puts its marker about 400 m farther north. In Bitburg use [Rautenberg 1b](https://bitburgvet.de/index.php/de/unsere-praxis) in place of the older language listing’s street. Use [Herne’s directions](https://www.bartholome-tierarzt.de/anfahrt-zur-praxis.html), [Diekweg 4 in Bad Zwischenahn](https://www.openstreetmap.org/way/772372653) and [Herrieden’s specified entrance street](https://www.dr-eichelberger.de/anfahrt). Flag [Greifswald access during roadworks](https://www.tieraerzte-quandtundbracke.de/) and [Stolberg’s holiday closure](https://tierarztpraxis-breinig.de/kontakt/) in the booking notes.

For rollback restore the prior frontend and API together from `3e63dae` with release ID `b55df7396d1544b1ac186753553b593c`, preserving newer submissions. No database or infrastructure change is required.

## 2026-12-15T02:05:28+01:00 - Add 58 premises and one home-visit service

The release adds 59 records and the same 59 API IDs to `9511c62`. With the separate Asperg correction below it yields 556 practices in 315 municipalities. Of those, 551 have a practice location and five offer home visits without a public pin. Retain all prior public IDs. Keep 21 existing listings withheld and exclude the eight unresolved research leads. The sitemap adds 43 city pages and Aachen-Brand, with each of the two Brand practices listed once.

Use [Dr. Hofmann’s own practice profile](https://www.anicura.de/standorte/gerresheim/unser-team/dr-med-vet-stefan-hofmann/) for the Düsseldorf language record. Use Directory research for the remaining 58, with a booking prompt. Bonn’s English client page provides contact information and Petla explicitly lists English. Keep the seven specialist service limits visible on both cards and map details. Use call links without a practice website for Bad Iburg, Rehburg-Loccum and Gladenbach. Gladenbach is city-only with no street, coordinates, distance or directions. Use [Madeisky’s working host](https://kleintierpraxis-madeisky.de/) in Buxtehude because the www certificate failed in both browsers. No calls were placed.

The new points use 23 practice locations or linked maps, 13 veterinary points and 17 address points from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via Photon under the ODbL, four Spatz locations, and one point derived from the [Bavarian parcel map](https://geoservices.bayern.de/od/wms/alkis/v1/parzellarkarte?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=by_alkis_parzellarkarte_farbe&STYLES=&CRS=EPSG:4326&BBOX=48.51865530,11.50348670,48.52039730,11.50616670&WIDTH=720&HEIGHT=720&FORMAT=image/png), © Bayerische Vermessungsverwaltung, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The latter approximates the part of the building labelled 16 on Posthofstraße. Use the premises at [Karolingerring 30a](https://www.openstreetmap.org/node/12833406236), [An der Tuchbleiche 38](https://www.openstreetmap.org/way/410942237) and [Gewerbepark 1](https://www.openstreetmap.org/node/2289526576) in preference to inconsistent website points. Kassel uses the [new Lilienthalstraße address](https://www.anicura.de/standorte/anicura-kassel/informationen/umzug-2025/). These locations identify premises and may differ from patient entrances.

For rollback restore the prior frontend and API together from `9511c62` with release ID `f01769903f9a49b297325a77edb053b3`, preserving newer submissions. No database or infrastructure change is required.

## 2026-12-15T01:35:40+01:00 - Correct the municipality and destination for Tierarztpraxis Alleencenter

Use the name Tierarztpraxis Alleencenter from the [current practice website](https://www.tierarztpraxis-asperg.de/team-praxis/) because the [current operator](https://www.tierarztpraxis-asperg.de/impressum/) differs from the older partnership on file. Keep the existing Stuttgart-140 ID and the practice phone. The [practice](https://www.tierarztpraxis-asperg.de/) lists Südliche Alleenstraße 6, 71679 Asperg. Its [Google Maps link](https://maps.app.goo.gl/ogEDmsYvu8qg7xMb6) identifies the practice at 48.9041876, 9.1470556. Use the place coordinates, independent of the map camera centre. [Ortsdienst](https://www.ortsdienst.de/baden-wuerttemberg/ludwigsburg/asperg/branchenbuch-tierarzt/tierarzt-asperg-tierarztpraxis-alleencenter-bid404841/) lists English, so retain Directory research and ask owners to request English when booking.

The Asperg route adds a municipality while the practice count remains unchanged. The prior version can be restored by reversing this patch against 9511c62 and rebuilding. There is no API or database migration.

## 2026-12-15T00:55:35+01:00 - Prepare 69 practices in 67 new municipalities

The candidate adds 69 in-person practices and corresponding API IDs. It produces 497 public listings across 272 municipalities and 67 new sitemap entries. Preserve all prior records, the 21 holds and the four unpinned home-visit practices. The Asperg correction and the other 22 prospects are separate.

[Reichling in Weeze](https://www.tierarztpraxis-weeze.de/kleintierpraxis) offers consultations in English. Keep the 68 directory profiles in Directory research, with linked language evidence and a booking note. Only Weeze joins the nearby-city group, bringing that total to 123. No calls were placed.

The first map pass checked the card, marker and directions against one another. The follow-up checked the Bavarian house numbers. Three location changes supersede the first pass. All three passed new taps at 390 px in WebKit and clicks at 1440 px in Chromium. They identify premises. Patient entrances were not independently confirmed.

- [Königsberg in Bayern](https://tierarztpraxis-natascha-hahn.de/kontakt/) uses the [published point](https://sellwerk.de/firmenprofil/tierarztpraxis-natascha-hahn) on [Altershausen 57a](https://geoservices.bayern.de/od/wms/alkis/v1/parzellarkarte?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=by_alkis_parzellarkarte_farbe&STYLES=&CRS=EPSG:4326&BBOX=50.05801892,10.59399300,50.05896908,10.59547300&WIDTH=740&HEIGHT=740&FORMAT=image/png). The language directory point was about 45 metres north, near 57.
- [Michelau](https://www.tieraerzte-michelau.de/) uses the part of the building marked [Obere Mühlenstraße 19](https://geoservices.bayern.de/od/wms/alkis/v1/parzellarkarte?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=by_alkis_parzellarkarte_farbe&STYLES=&CRS=EPSG:4326&BBOX=50.16072731,11.11682600,50.16131669,11.11774600&WIDTH=540&HEIGHT=540&FORMAT=image/png). The original point fell on the section marked 19a.
- [Bamberg](https://www.anicura.de/standorte/tierklinik-bamberg/kontakt/) uses [the veterinary building](https://www.openstreetmap.org/way/54049535) at [Rothofer Weg 40](https://geoservices.bayern.de/od/wms/alkis/v1/parzellarkarte?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=by_alkis_parzellarkarte_farbe&STYLES=&CRS=EPSG:4326&BBOX=49.89493902,10.83639570,49.89591818,10.83791570&WIDTH=494&HEIGHT=494&FORMAT=image/png). The clinic's own directions refer to the road by the site.

Location sources include the linked practices and directories, Photon and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL. Bavarian building checks and the point selected for Michelau use the [ALKIS parcel map](https://geodaten.bayern.de/opengeodata/OpenDataDetail.html?pn=parzellarkarte), © Bayerische Vermessungsverwaltung, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selected point is an approximation based on the labelled part of the building.

For rollback restore the previous frontend and API together from `36c3895`, preserving newer submissions. No database migration is required.

## 2026-12-14T23:28:10+01:00 - Add in-person choices and keep map controls clear of pins

Add 28 public practices across 27 municipalities. The directory now contains 428 practices in 205 cities. Sinsheim and Grevenbroich each gain an in-person option alongside a home-visit service. Keep all four home-visit records unpinned and the 21 held records offline. The new Stuttgart-West district qualifies for the sitemap. Preserve the existing practice IDs and add only the 28 new IDs to the API list.

Use the five practice language statements for Thalfang, Vaihingen an der Enz, Zusmarshausen, Sindelfingen and Wiesbaden. For the other 23, show Directory research with a booking note and link to the profile listing English. Match postal addresses and telephone numbers to the practice websites. In Hatten, identify the referral centre by its location even though its name refers to Oldenburg. Keep it separate from Dr. Sander in Oldenburg. No phone calls were placed.

For city framing, Reset and cluster zoom, allow 50 px for Google's camera controls on the right, plus the 24 px half-width of a marker and 8 px clearance. At 390 px the previous 32 px inset let the camera button receive taps intended for the Sindelfingen practice. Preserve the map type controls, current zoom buttons and manual panning.

The extra space changes the initial zoom in Hamburg. At the new zoom, two marker centres were covered by adjacent groups. Set the grouping radius to one marker width (48 CSS pixels, or 96 Supercluster units). The picker still lists each practice. On the rebuilt site at 390 and 1440 px, all 28 cities with multiple mapped practices had reachable marker centres and matching practice totals.

Location checks used Photon and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL. Points identify the premises and may differ from patient entrances.

- Practice or address points: Grevenbroich W268398662, Sinsheim W164616099, Thalfang W329182372, Vaihingen N324242633, Amberg N14284044901, Böblingen W34570344, Düren N292273377, Fellbach N5462233393 and Göttingen N6117237651.
- Additional points: Großheirath N841485048, Hatten W182752531, Kehl N5088519021, Oldenburg N4405535688 (38d), Rosenheim N3961713488, Wasbek N470895254 and N4391504112, Wildeshausen W114589913 and Münster N11976204218.
- Prefer published practice directions for Sindelfingen, Wiesbaden, Freiburg, Peißenberg, Stephanskirchen, Augsburg, Bielefeld, Lüneburg and Stuttgart. Use the clinic's own Am Moosweiher marker in Freiburg. For Zusmarshausen use the address point for Arnulfstraße 16 in [Jameda](https://www.jameda.de/profil/hubert-mueller) corroborated by [11880](https://www.11880.com/branchenbuch/zusmarshausen/171705287B54234326/dr-silvia-krauss-mueller-tieraerztin.html). Photon returned only the street centre.

Roll back the frontend and API together to the working pair at `79aadce` (public ID `3d831d48daad4db7a5ef388c21dde6d3`) or revert the batch and rebuild both. Preserve newer submissions. No data migration is required.

## 2026-12-14T20:47:50+01:00 - Keep directory edits made while scripts load

Visitors can use the native search and filter controls in the static page while the interactive directory downloads. Mark only the controls they change. Immediately before React replaces that page, merge their latest choices into the current history entry with the same filter rules used after startup. Preserve untouched saved filters, focus and text selection. Stop observing edits when the directory is ready. This requires no new storage or service.

The local build passed city selection and city-page search and reset checks in all 187 cities, both after startup and with scripts delayed, at 390 px in WebKit and 1440 px in Chromium. To roll back, revert this change and rebuild the frontend from the previous directory implementation at 5f19fa7. No listing or database migration is involved.

## 2026-12-14T02:49:16+01:00 - Add 26 practice locations and give Rutesheim its own city page

Keep one record per practice. The local candidate goes from 374 practices in 160 cities to 400 in 187. Move the existing Wasserturm practice to Rutesheim and retain Stuttgart-141, its phone and its map destination. This preserves report links. Stuttgart now has 12 public entries. Keep the four home-visit services unpinned and leave all 21 held records out.

Use the practice's own language information for Esslingen am Neckar, Freudenstadt, Lübeck, Rheinstetten and Rietberg. Rheinstetten welcomes enquiries in English. A consultation in English should be requested when booking. For the other 21 additions, use Directory research, link to the relevant language entry (16 Petla, three Spatz and two Jameda), and show a booking note. Name the individual vet in Hilden and Sögel. Describe the physiotherapy focus in Gäufelden. Match phone numbers and locations to the practices' own sites. No calls were made.

Use current practice addresses in Cremlingen (Im Moorbusche 100) and Wachtberg (Gimmersdorfer Straße 75) where the third-party coordinates differed. For the new locations the address checks used Photon and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL. Points identify the practice or building. They may differ from patient entrances.

- Hilden W181047052, Wittlich W507536764, Sögel N10945974028, Bocholt N4822632722, Rheinbach N14065070969, Rheinstetten W124238491.
- Sinzheim W108546848, Kronshagen N1793659074, Renningen W80838254, Freudenstadt W612927762, Rietberg W437502021, Daaden R16470031.
- Wachtberg W220306318, Cremlingen W243647534, Parchim W114327652, Rheinfelden (Baden) W177010446, Ochsenfurt W906573885, Bad Salzuflen N1925158050.
- Esslingen am Neckar W281435331, Reuth N13928896035, Bad Camberg W1160634214, Gäufelden N4466826689, Quickborn N13294873134, Lübeck W130285620.
- Ronnenberg N8267341094, Werl N3492885715.

Regenerate city pages, the sitemap and the API ID list together. For a full rollback, return to the matching frontend and API at 98fe053. To keep the metadata work alone, revert the directory batch and rebuild from c9c1275.

## 2026-12-14T02:36:11+01:00 - Match directory metadata to the public city list

Use the existing public city count for the homepage search and social descriptions. Leave the initial HTML fallback free of numbers. Generate the standalone /cities description from the rendered links, use its own canonical URL and include it once in the sitemap. Leave lastmod off this index because a practice scan date does not establish when the city list changed. Keep the HTML page usable without JavaScript.

The previous build is 98fe053. To roll back, revert the metadata change and rebuild the static site and sitemap together.

## 2026-12-14T01:27:55+01:00 - Match 22 veterinary practices to their booking lines and map destinations

The batch adds one practice in each of 22 previously uncovered municipalities, taking the directory from 352 to 374 public practices in 160 cities. Retain all 21 holds, all four unpinned home-visit services and the existing aliases. Keep new catalogue records, report IDs and the generated sitemap together. Revert the batch together to restore the prior directory. The prior release is cc2bfdd in release-384yepvr.

The Birkenfeld centre says it cares for English-speaking owners on its careers page. Nomayo mentions English-speaking customers on its small-animal page. Use the Ansbach referral list on page 2 for Dr. Backert-Isert and Dr. Thevis and each clinic's current phone. The other 18 language sources are named Jameda profiles. Use Directory research and ask for the named clinician. Leave those 18 out of the verified-only filter. Omit website buttons for Kolbermoor, Laichingen, Ludwigshafen and Weinheim. Their booking numbers match separate directories. Stein also uses phone booking only in this directory. The public contact page is a source, but with directory tracking parameters it redirects to a WordPress login in WebKit and Chromium. These are online checks only.

Use the same coordinates on the card and in the map pop-up. Birkenfeld and Bad Windsheim publish their destinations in their route links. For Schwarzenbach the [Tierarztkompass entry](https://tierarztkompass.de/bayern/schwarzenbach/harry-nomayo-hdejka/) and [Spatz entry](https://www.spatz.vet/de/tierarzt/harry-nomayo) match the practice address and agree on the location. Use the practice location instead of the centre of its embedded map. For Kevelaer use the building at Marktstraße 26 in Winnekendonk, as the Jameda pin is over 3 km away. The [municipal street register](https://ludwigshafen.de/fileadmin/ludwigshafen/verwaltung_und_politik/stadtverwaltung_rathaus/dezernat_1/1-16/2025/strassenverzeichnis_2025.pdf#page=52) puts Uhlandstraße 81 in Edigheim.

Other points come from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL via Photon. Building points may differ from patient entrances.

- Herzogenaurach N5763343960, Hohendubrau W757285276, Kevelaer W334337148, Passau N411497866, Saarwellingen N6313023300, Schladen-Werla N3700687279, Schwabmünchen W225899656.
- Stein N2302516966, Trossingen W477309985, Viernheim W304632406, Wenzenbach W129543163, Wermelskirchen W284021397, Worms N11031971189.
- Wuppertal N8600435239, Kolbermoor W117406831, Laichingen N6213397216, Ludwigshafen am Rhein W389028407, Weinheim N12839999177, Reichenberg N359891369.

## 2026-12-14T00:40:34+01:00 - Match national emergency guidance to regional admission instructions

Link every regional emergency guide, including Frankfurt. Check the links against the guide catalogue in tests. Follow local instructions for direct arrivals such as [LMU](https://www.vetmed.lmu.de/kleintierklinik/de/fuer-tierhalterinnen-und-tierhalter/notfaelle/) and distinguish these from rotating duty practices. Use the [federal chamber’s public leaflet index](https://www.bundestieraerztekammer.de/tierhalter/) for warning signs. Separate [GOT billing periods](https://www.gesetze-im-internet.de/got_2022/__2.html) from clinic opening hours and explain [the fixed fee and multiplier](https://www.gesetze-im-internet.de/got_2022/__4.html) and [standard VAT](https://www.gesetze-im-internet.de/ustg_1980/__12.html).

## 2026-12-13T23:52:41+01:00 - Prevent a single map tap from choosing the wrong practice

The live Berlin directory and local Kaiserslautern directory reproduced a blocking mobile selection defect. During touchend, Maps opened a cluster picker, then WebKit delivered a compatibility click to a different vet under the original finger position. The result could expose contact details or directions for an unintended practice without a selection.

While the practice picker is open, listen for a cancelable marker touchend inside this map only. Suppress the browser's subsequent simulated click without blocking the Maps event, a new tap on a picker choice or keyboard controls. Remove the listener when the picker closes or the map unmounts. No third-party library or delay is involved.

Mobile WebKit and Chromium at 390 px and keyboard Chromium at 1440 px covered deliberate selection, zoom and Reset in Berlin and Kaiserslautern. Reverting the isolated picker change restores the prior input handling. Keep publication on hold if the wrong-practice behaviour returns.

The [Erlangen house-number register](https://erlangen.de/uwao-api/faila/files/bypath/Dokumente/Statistik/Statistik%20Open%20Data/bezirke_strassenabschnitte_2025.10.xlsx) resolves the district discrepancy noted during review. Sheet 1 row 255 assigns odd house numbers 1 through 7 on Eichendorffstraße to district 24, Buckenhofer Siedlung. This includes the published address at number 5.

## 2026-12-13T23:45:09+01:00 - Leave room for Google Maps controls above fitted pins

With Ansbach selected, Google's Satellite control intercepted taps on the northern practice at 390 × 844 and 390 × 667, including after Reset. The old 32 px inset positioned the marker's bottom anchor, leaving its tap target underneath the switch. The issue also occurs when a name filter leaves just Dr. Wittmann visible because the camera preserves the geographic search.

For a fitted city, radius, cluster or Reset, allow 50 px for the top control, 48 px for the largest marker and 8 px of clearance. Keep the 32 px inset on the other edges. Leave explicit selection, manual movement, single-point centering and the control set unchanged. The wider framing can reduce the initial zoom by a step. Reverting this isolated change restores the prior camera behaviour without changing any address or coordinates.

## 2026-12-13T23:43:40+01:00 - Prepare 31 practices and distinguish named clinician evidence

The local candidate takes 321 public practices in 113 cities to 352 in 138 cities. Landstuhl already has a city page. Two practices in Grübentälchen meet the existing district threshold. The four home-visit services remain unpinned and the 21 held records remain excluded. Keep the catalogue, API report IDs and generated sitemap together.

Of the 31, 21 have explicit English evidence from US Army referral lists, including older lists. Use current practice contact details. The Vilseck list refers to Dr. Hans Weigl at his previous Mantel location. His practice now advertises Grafenwöhr with the same phone number. Use the Mittelfranken chamber contact for Wittmann and omit the practice website with the failing TLS connection. VetCare publishes English in its own website data. The Darmstadt source is a firsthand visit report. None of these checks involved calling the practices.

As requested, list the eight matched Jameda language profiles as Directory research. Link to the individual profile, name the clinician to request and exclude these profiles from Verified only. The scan date records this online review. For Erlangen use the [municipal street list](https://erlangen.de/uwao-api/faila/files/bypath/Dokumente/Statistik/Statistik%20Aktuell/13-4_b_2025_7.pdf?q=normal&s=list&tn=1#page=36) for the district, independently of the profile.

VetCare, Trier, Scotland, Dettelbach and Grafenwöhr use practice-published map points. Use coordinates for both Dettelbach map links because the [practice warns of a misroute to Würzburg](https://www.tierneurologie.de/anfahrt/). The other 26 locations use [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL via Photon. Points may mark buildings instead of patient entrances. For Ulm use the current business centre and specify the separate entrance.

- Darmstadt N6995559056, Altenglan N10156073680, Freisen N4796506573, Monzelfeld W1317838627, Weiden W238413901, Grötzner N2092346278, Wittmann N4230806828, Heilsbronn N2123653639.
- Elversberg W358220346, Wallhalben W401462873, Weisgerber W165047552, Schilling-Knapp N2640204055, IVS W429863072, Ramstein W631270566, Homburg W365840209, Loderhof N12416087013, Speicher N13589247749, Creutz W184072833.
- Erlangen N535396605, Ulm W445460041, Swisttal W136418134, Mülheim N306502221, Griesheim N12792183322, Weissach W219127471, Ilsfeld W55933111, Schömberg N7522023430.

Rollback restores the prior paired release at `5fcea7b` and its catalogue, API manifest and sitemap. No database migration or source import is required.

## 2026-12-13T22:31:51+01:00 - Add twelve practices with published English support

The directory grows from 309 practices in 106 cities to 321 in 113. All twelve additions have a physical practice address. Keep the four existing home-visit services without pins and all 21 held records offline. Use the current Lorch address and list Rethen under Laatzen. Mahlsdorf and Kaulsdorf have separate addresses and phone numbers.

The practices describe English support on their own sites. Name the clinicians where the evidence is specific to them. These are website checks only. The Rüthen team and contact pages opened in WebKit and desktop Chrome. The external site blocked headless Chromium requests.

Eight locations use practice website coordinates. Four use [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL via Photon. Rüthen W118029364 and Cologne N448204248 identify veterinary practices. Bremen N4456604123 and Krummesse W276749173 match the published street numbers. Use the Krummesse building instead of the centre of its embedded map. Address points may differ from patient entrances.

Keep the directory, API ID manifest and sitemap together. If needed, restore the paired Mainz release at `40b0cf0`. No database migration is required.

## 2026-12-13T22:26:12+01:00 - Separate Ruhr duty services from overnight clinics

Keep the paid [Essen number](https://www.tieraerztekammer-nordrhein.de/informationen-zum-tieraerztlichen-notdienst/) separate from the [Dortmund rota](https://www.tiernotdienst-dortmund.de/). Show Dortmund’s hours before the link and direct callers to the dated phone entry. Do not copy a rotating practice into the guide. Pair each 24-hour clinic with its own call and directions. [Dr Apelt](https://tieraerztliche-klinik.de/kontakt/) asks for advance calls after hours. [AniCura Recklinghausen](https://www.anicura.de/standorte/recklinghausen-tieraerztliche-klinik-fuer-kleintiere/kontakt/) publishes its own routing coordinates and [recommends calling ahead](https://www.anicura.de/leistungen/andere-tierarten/notfaelle-tiere/).

## 2026-12-13T21:53:25+01:00 - Distinguish the Mainz duty rota from Hofheim emergency admission

Use the [city-linked rota](https://www.mainzer-marktplatz.de/notdienste/tieraerzte.htm) without copying a changing number or calendar revision date. [Rodelberg](https://www.tierarztpraxis-rodelberg.de/notfall) asks callers to register by phone. Follow [Hofheim’s emergency department](https://www.tierklinik-hofheim.de/die-klinik/notfallambulanz.html) for the weekday 08:00 to 19:00 call window and direct night and weekend arrivals, as its separate weekday page gives conflicting phone hours. Distinguish life-threatening cases from other acute cases requiring a written referral when the emergency department is very busy or overloaded. Use the [clinic’s parking directions](https://www.tierklinik-hofheim.de/die-klinik/anfahrt.html).

## 2026-12-13T21:41:52+01:00 - Add 19 practice locations and a Sinsheim home-visit service

The directory grows from 289 practices in 87 places to 309 in 106. Stuttgart gains one practice. Claudia Ambrosi serves homes around Sinsheim. Her listing uses the existing home-visit flag, service area and telephone, with no street, coordinates, distance or directions. All 21 publication holds remain in place. The earlier Frankfurt-74 archive refers to Animova in Landstuhl. Ostendplatz uses the current practice identity at the former Richter address in Stuttgart.

The practice websites identify English-speaking clinicians or teams. These are website checks only. The Medivet branch pages timed out on a repeat visit. Their addresses and numbers also match the practice booking listings in [Pinneberg](https://www.petleo.net/de/pinneberg/praxis/medivet-tierarztpraxis-pinneberg) and [Teltow](https://www.petleo.net/de/teltow/praxis/medivet-tierarztpraxis-teltow).

Thirteen locations use coordinates from practice directions, including the [Delmenhorst practice’s linked city map](https://www.unser-stadtplan.de/Stadtplan/Delmenhorst/Partner/Schillerstr-48/Tierarztpraxis-Schillerstra-e.map). Six use [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL via Photon. These are Landstuhl W338177823, Lohmar W218546898, Geilenkirchen W112608572, Pinneberg N2699671801, Teltow N2699695542 and Wathlingen N3621921266. The two Medivet markers use the veterinary points on their shared retail sites. Address points may differ from patient entrances.

Keep the listings, API ID manifest and sitemap together. Restore the paired release at `044d1ac` if a rollback is needed. No database migration or outbound notification is required.

## 2026-12-13T21:19:59+01:00 - Separate Karlsruhe’s overnight recording from Durlach directions

The [city](https://www.karlsruhe.de/stadt-rathaus/service-buergerinformation/notrufnummern) lists the 24-hour line. [Kleintierzentrum Arndt](https://www.tierarzt-notdienst-karlsruhe.de/) explains that the recording names the duty vet and owners should call that practice before leaving. Route overnight callers back to the recording. Keep the fixed address and direct call action with [Durlach’s mandatory advance call and daily 07:00 to 22:00 hours](https://tierarzt-karlsruhe-durlach.de/tierarzt-notdienst-karlsruhe/).

## 2026-12-13T20:37:33+01:00 - Distinguish Bonn rota calls from direct Cologne emergency arrivals

The [Bonn duty service](https://www.bonner-tieraerzte.de/) requires patients of member practices to call before travelling. Link to the current shifts and membership lookup separately. [Tierklinik Köln-Süd](https://koelner-tierklinik.de/leistungen/notfallmedizin) lists a 24-hour emergency line and accepts direct acute arrivals. Use the clinic’s own destination for directions.

## 2026-12-13T20:11:32+01:00 - Use the current Münster rota and explain the 08:00 handover

The [Westfalen-Lippe chamber finder](https://www.tieraerztekammer-wl.de/fuer-tierhalter/notdienst-finder/) replaced the June calendar. Put the current calendar and practice list together with the finder as a fallback. For weekend and holiday duty, use the previous date before 08:00 and arrange the visit by phone.

## 2026-12-13T19:51:03+01:00 - List home visits by service area and expand practice coverage

The local candidate adds 30 practice locations and three home-visit services to the 256 public listings on `05c46b0`. It covers 87 municipalities, up from 64. Each record links to the practice's own English-language evidence. Team and clinician availability can vary. The two Berlin branches with a shared team statement have separate addresses and phone lines. No appointment, emergency capacity or direct phone confirmation is inferred. All 21 publication holds stay in place.

An owner can find a home-visit vet in city results and use the phone or website. Set `home_visits_only` and leave coordinates and directions empty for these services. The flag takes precedence over stale coordinates in navigation, radius searches, map groups, nearby cities and structured data. Use `areaServed` for the city without publishing a private address. A clinic with public premises that also makes house calls retains its own location.

For 24 locations, address or practice points come from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL via Photon. Six use the practice's map or published coordinates ([Friesoythe](https://tierarzt-friesoythe.de/), [Gersthofen](https://www.kleintierpraxis-gersthofen.de/), [Otto-Suhr-Allee 49](https://maps.app.goo.gl/6qt7Z55Gkvd9zgrj9), [Bismarckstraße 92](https://maps.app.goo.gl/BhwyGwHUdMyaiJoEA), [Appenweier](https://tierarzt-appenweier.de/), [Pürgen](https://www.tierarzt-puergen.de/tps-kontakt.php)). Street numbers identify buildings and may differ from patient entrances.

Keep the catalogue, contact ID list, sitemap and UI together. To roll back the local expansion, revert the home-visit and clinic commits in reverse order and rebuild from the previous data. No database migration or production change is required.

## 2026-12-13T19:11:26+01:00 - Clarify Düsseldorf emergency calls and directions

[AniCura’s emergency advice](https://www.anicura.de/leistungen/andere-tierarten/notfaelle-tiere/) recommends calling ahead when possible and checking the recorded message or contact page for alternatives if the call goes unanswered. Pair both call links with the [Düsseldorf clinic’s own directions](https://www.anicura.de/standorte/tierklinik-duesseldorf/kontakt/) so owners can start the trip without waiting for a callback.

## 2026-12-13T18:33:45+01:00 - Clarify Dresden duty-line transfer and link directly to the small-animal map

The [Saxon Veterinary Chamber](https://www.tieraerztekammer-sachsen.de/news/1/1012429/) connects callers to the duty practice for their location after a recorded announcement. Tell owners to stay on the line and link the alternative lookup directly to the [small-animal duty map](https://vetnotdienst.de/kleintiere).

## 2026-12-13T18:11:56+01:00 - Separate Bremen city duty registration from Posthausen emergency travel

The [Bremen Veterinary Chamber](https://tieraerztekammer-bremen.org/notdienst/) requires registration before travelling to the duty practice. [Tierklinik Posthausen](https://tierklinik-posthausen.de/notdienst-infos/) asks owners travelling there with a life-threatening case to set off immediately and notify the clinic by phone. Pair each instruction with its own call link at the start of the guide.

## 2026-12-13T17:24:14+01:00 - Correct Leipzig University emergency intake and campus location

The [university clinic](https://kleintierklinik.uni-leipzig.de/) accepts life-threatening small-animal emergencies by direct arrival around the clock. Its reception number serves appointments. Less urgent cases outside practice hours go through the [Saxon duty service](https://www.notdienst-tierarzt-leipzig.de/). Use the [mapped clinic building](https://www.openstreetmap.org/relation/2246772) at the university’s published address, An den Tierkliniken 23 in Zentrum-Südost, for the pin and directions.

## 2026-12-13T14:14:09+01:00 - Correct Ismaning emergency arrival guidance and map destination

Tierklinik Ismaning asks owners to call during its [published phone hours](https://tierklinik-ismaning.de/24-7-notfallversorgung-und-op-bereitschaft/) and welcomes direct emergency arrivals when the lines are busy or unstaffed. Use the place coordinates from the map on the [clinic’s directions page](https://tierklinik-ismaning.de/kontakt-anfahrt/) for the public pin and directions.

## 2026-12-13T01:15:59+01:00 - Distinguish Bökelberg’s emergency intake from the weekend duty service

[AniCura’s instructions](https://www.anicura.de/standorte/tierarztliche-klinik-vom-bokelberg/kontakt/) direct life-threatening emergencies straight to a nearby small-animal clinic. For other illness, owners should contact their usual vet first and phone the local weekend duty service before visiting the duty practice if needed. Label the existing phone action with the clinic name on the city card, search card and map pop-up.

## 2026-12-13T00:27:16+01:00 - Show Kalbach’s call-ahead instruction on directory listings

Tierklinik Kalbach asks owners to [phone before every emergency arrival](https://www.tierklinik-kalbach.de/notdienst). The canonical listing supplies the instruction and call link to both directory cards and the map pop-up. The [clinic’s contact page](https://www.tierklinik-kalbach.de/kontakt) confirms the public number and Max-Holder-Straße 37.

## 2026-12-12T23:43:41+01:00 - Show Hofheim’s overnight arrival instructions beside the weekday phone

Use the canonical Tierklinik Hofheim listing for the [clinic’s emergency instructions](https://www.tierklinik-hofheim.de/die-klinik/notfallambulanz.html). Its team receives emergencies on site at night and on weekends while the public phone is unstaffed. The public pin matches the [mapped practice](https://www.openstreetmap.org/relation/17875387) at the address on the [clinic directions page](https://www.tierklinik-hofheim.de/die-klinik/anfahrt.html).

## 2026-12-12T23:22:56+01:00 - Show Essen’s after-hours arrival request in the directory

Dr. Apelt’s [clinic contact page](https://tieraerztliche-klinik.de/kontakt/) lists 24-hour emergency care and asks owners to call before arriving outside weekday consultation hours. Use the existing emergency arrival field so the city card, search card and map pop-up carry the same advice as the Ruhr guide.

## 2026-12-12T23:00:50+01:00 - Use the Stuttgart and Nuremberg clinics’ published destinations

Use the destination from [AniCura Stuttgart’s route planner](https://www.tierklinik-stuttgart.de/th-de/kontakt/anfahrt.php) and the destination coordinates in [Nürnberg Hafen’s transport link](https://www.tierklinik-nbg.de/kontakt/) for the canonical cards, map pins and guide directions. Stuttgart accepts emergency arrivals around the clock with limited phone cover after hours. Nürnberg Hafen reserves after-hours intake for acutely life-threatening cases and plays a phone recording. Preserve both emergency filters and the existing 21 listing holds.

## 2026-12-12T20:22:46+01:00 - Correct Cologne emergency arrival guidance

Vet Zentrum Köln publishes 24-hour on-site emergency care for dogs and cats. Its weekday phone and current capacity page now appear with the arrival instructions in the directory and guide. The pin and directions use the mapped practice at Scheidtweilerstraße 19 (OpenStreetMap node 2916551949). The 21 listing holds remain in force.

## 2026-12-12T19:29:54+01:00 - Correct Hannover weekend emergency access

[AniCura Wülfel](https://www.anicura.de/standorte/anicura-hannover/kontakt/) announced a planned return to continuous care on 14 December. Retain the daytime listing and require a fresh source check before restoring overnight visibility. Use clinic-published map points for Wülfel and [TiHo small animals](https://www.tiho-hannover.de/kliniken-institute/kliniken/klinik-fuer-kleintiere/kontakt). The [TiHo campus plan](https://www.tiho-hannover.de/fileadmin/Anfahrt/210120_TiHo_Lageplan_Buenteweg_140829_Klinikum_am_Buenteweg_.pdf) identifies buildings 280 and 282. The [exotics clinic](https://www.tiho-hannover.de/kliniken-institute/kliniken/klinik-fuer-heimtiere-reptilien-und-voegel/kontakt) accepts direct emergency arrivals if its line is unanswered and publishes the [right-hand emergency bell](https://www.tiho-hannover.de/kliniken-institute/kliniken/klinik-fuer-heimtiere-reptilien-und-voegel/notfaelle/heimtiere).

## 2026-12-10T15:14:36+01:00 - Verify Munich emergency access by clinic and time of arrival

LMU directs owners with dogs and cats to come in directly. Reserve its phone action for routine appointments and use the clinic-specific Anfahrt pin from its [contact page](https://www.vetmed.lmu.de/kleintierklinik/de/kontakt/). Enter the grounds from Veterinärstraße and follow [campus signs](https://www.tierkardiologie.lmu.de/besitzer/anfahrt.html). The pin identifies the clinic rather than a surveyed emergency door. Oberhaching asks owners to call ahead and publishes [two entrances](https://tierklinik-oberhaching.de/kontakt-anfahrt/). Show both in directions and mark the night clinic using the [mapped practice at number 10](https://www.openstreetmap.org/node/763533022). For Haar, use the [clinic’s own map destination](https://www.anicura.de/standorte/tierklinik-haar/kontakt/) and its [emergency service](https://www.anicura.de/notfallkliniken-und-praxen/?clinic-id=40650) number. Its instructions do not establish mandatory telephone registration.

## 2026-12-09T17:19:40+01:00 - List AniCura Hamburg Niendorf for daytime appointments

AniCura publishes weekday hours of 08:00 to 18:30 at Garstedter Weg 274. Its [contact page](https://www.anicura.de/standorte/hamburg-niendorf/kontakt/) and the [Hamburg chamber duty roster](https://tieraerztekammer-hamburg.de/aktueller-notdienstplan) do not establish continuous overnight intake. Remove the unsupported 24-hour claim and retain the daytime phone and pin. Cards and pop-ups distinguish appointments from the chamber line, which identifies the practice to call before travelling.

## 2026-12-09T15:43:59+01:00 - Berlin campus and Biesdorf emergency access

Use the FU-linked small-animal clinic map point for Oertzenweg 19b. Show the registration phone with the daytime exceptions before giving campus driving and parking directions. Describe FU separately from the chamber’s five 24-hour entries. At Biesdorf, use AniCura’s published map point, brown-door bell and advance arrangements for reptiles and other exotic pets.

## 2026-12-09T00:47:45+01:00 - Route Berlin emergency arrivals to the practice-selected points

Use the location published by Bärenwiese for Uhlandstraße 151 and the destination of Valera’s emergency parking route for its Zehlendorf entrance. Directions start from the visitor’s own location. Record the two clinics’ different arrival instructions with their sources, separately from English-language evidence and FU Berlin’s after-hours registration rule. The 21 held listings stay on hold.

## 2026-12-08T23:39:27+01:00 - Withhold Frankfurt-55 pending practice confirmation

Ali approved a temporary hold on the Textorstraße 93 listing. The review could not confirm the operator, owner booking route or English appointments at this address. Preserve its complete record and the existing 20 holds. Restore the listing and its confirmation ID together only after verifying the practice, address, public booking contact and English availability.

## 2026-12-05T22:54:00+01:00 - Credit the editor’s English-language research

Ali confirmed personally researching English support for the published catalogue using practice websites, individual reviews, Reddit and forums. Record that attestation on the 180 active listings previously shown as unconfirmed. Keep the 77 more specific public source labels and the separate booking-location holds. The attestation date records when the editor confirmed the research. Historical scan dates stay with their original records.

New imports require their own explicit `verification.directory_review` before receiving the editor’s label. A source note may identify the channel recorded for that practice. A language-evidence link must point to the source used for the language claim. Contact-only URLs stay with the contact information. The narrower existing `verified=1` filter still selects practice, government or reviewed visitor confirmation. Reverting this change restores the prior data and presentation together.

## 2026-12-05T02:47:48+01:00 - Hold unconfirmed practice locations pending verification

Move 20 unconfirmed records to `data/held_practices.json` and reserve their IDs and normalized practice names on import. A matching name with a new address requires manual verification before restoration. Frankfurt-55 stays public without a phone or website. The directory, Google Map, city pages and sitemap use the public catalogue. When a practice confirms its location and owner booking details, move that single corrected record back to `web-app/src/data/vets.json`, restore its confirmation ID and rebuild the directory and sitemap. The previous paired release at `6c01f6a` is the rollback point for this batch.

## 2026-12-05T02:03:00+01:00 - Correct owner booking contacts and retain unresolved identities for follow-up

Publish a practice phone or website when the provider and location match. Keep the separately listed Frankfurt-55 visible with its incorrect website removed, as Ali requested. Melanie Berger has her own record at Darmstädter Landstraße 48. A documented contact does not establish English availability or current acceptance of new patients. Keep the internal follow-up list outside the public release.

Consolidate the duplicate Munich university clinic under Internal-1 and retain the historical ID for reports. Move the Neustädter Bucht clinic to the Sierksdorf city directory and redirect the two retired Neustadt routes. Rollback uses the paired static and API release at 048cad1 together with the preceding site-specific Nginx configuration. [LMU owner appointments](https://www.vetmed.lmu.de/kleintierklinik/de/kontakt/) · [Neustädter Bucht owner contact](https://www.tierklinik-neustadt.de/kontakt)

## 2026-12-04T21:36:53+01:00 - Exclude two services outside the public vet directory

Retire Hamburg-101 and Munich-Tiermed-Tierschutz from the catalogue and confirmation IDs. ProPferd Hamburg advertises riding lessons, horse training and equine osteopathy. The Munich shelter clinic explicitly directs private owners elsewhere. Keep both identities in the import exclusions, including the Hamburg provider’s short trading name. [ProPferd services](https://propferdhamburg.com/leistungen-preise/) · [Munich clinic access policy](https://tiermed-muenchen.de/)

## 2026-12-04T11:08:11+01:00 - Preserve exclusions when rebuilding the practice catalogue

Flynn Family Medicine (Frankfurt-127) treats people. Tierhotel Rhein-Main (Frankfurt-129) boards animals. The December 2025 cleanup in `6131ff0` removed them. Nineteen minutes later, `62d5177` rebuilt the catalogue from the internal CSV, which still had both records. The sync omitted both exclusions. Keep their IDs reserved and their business identities in `data/excluded_practices.json`. The CSV importers check candidates before merging or assigning new IDs. All listing importers validate the complete catalogue before writing it. The deployment test also checks the catalogue after any direct restore. Archived inputs remain available for provenance.

## 2026-12-04T01:15:43+01:00 - Show the full city directory before filtering by verification

Selecting a city on the homepage includes every displayable practice in that city, matching its directory page. The Verified filter is opt-in. An explicit `verified=1` link selects it, and existing `verified=0` links continue to show all evidence levels. When a filter narrows the list, the tally shows the number of matches and the city or national total. Each practice retains its existing English-evidence label.

## 2026-11-30T02:03:19+01:00 - Recover interrupted erasure across submission copies

Commit record IDs and canonical deletion together before changing the compatibility files. Keep the IDs until file publication and checkpoint verification finish. A failed database commit preserves the original projections, and post-commit errors give the operator a specific restart instruction.

## 2026-11-30T01:56:47+01:00 - Private submission retention and Shop Apotheke attribution

Ali approved the 90-day enquiry and report policy, immediate newsletter withdrawal, 30-day backup expiry and his responsibility for deletion requests. The local candidate uses an offline operator workflow with a separate decisions journal so restore cannot silently undo withdrawals. The Shop Apotheke link is an ordinary resource. Awin offered this publisher the option to join, and the owner-authorized mailbox search found no separate agreement. Production activation requires checking actual mail and backup handling. [Operator procedure](api/privacy-operations.md)

## 2026-11-30T00:03:12+01:00 - Freeze the approved design and verified system fixes together

Build the local candidate from design commit `619934c` and the system audit entries through F24 on 29 November at 23:58 CET. Keep this snapshot on its own branch. The production decision stays separate from the local review. Record the artifact fingerprint, directory reconciliation, browser coverage, owner decisions and local recovery in [the candidate handoff](docs/LOCAL_RELEASE_CANDIDATE.md).

## 2026-11-29T23:42:21+01:00 - Shared layout for information and service pages

The remaining local pages use the approved directory masthead and shared heading, reading width, spacing and form controls. Long pages build their section navigation from the headings rendered on the page. The archived comparison uses real browser captures at 390 and 1440 px.

## 2026-11-29T23:20:48+01:00 - Shared city and district directory layouts

City and district routes use the approved Berlin and Mitte layouts in the local preview. The templates populate names, practice counts, evidence and contact details per location. District navigation follows the existing index policy. Cities without a district rail show nearby directories where available. Emergency links use published guides, with the Germany guide as the fallback. The native district picker supports wrapped names.

## 2026-11-29T22:56:22+01:00 - Berlin and Mitte directory design preview

Only the Berlin city and Berlin Mitte district views use the approved directory masthead and listing rows in this local pilot. Berlin brings the existing filters and results forward. Mitte places contact actions and the listing's digital-only service format before booking guidance. City and district data, indexing rules and structured metadata keep their existing sources.

## 2026-11-29T22:26:20+01:00 - Discover guides from their article files

Article metadata lives with the page component. The router, Guides index, related recommendations, prerenderer and sitemap use the same discovered articles. Existing ranks preserve the editorial order. Page modules load on navigation. Scope is the local design branch.

## 2026-11-29T22:11:24+01:00 - Article layout owns related guide recommendations

Every catalogue article gets the shared recommendation list after its body. The layout uses the router pathname for the existing topic-based selection, including during prerendering and client navigation. The catalogue test checks that each article has exactly one list and excludes itself. This change applies to the local design branch.

## 2026-11-09T18:01:00+01:00 - Source-backed Cologne booking notes, local preview only

**Context:** Cologne lost search impressions and clicks in the last comparison period, but remained indexed with a correct canonical and slightly improved average position. This does not establish a content-related cause. Ali requested targeted Cologne improvements and a local preview before deployment.

**Decision:** Reuse the existing local city-care component and section navigation. Add Cologne/Köln address-planning context and a sourced example for filu Rudolfplatz covering English support, booking, card payment and transport. Separately link the Kölner Tierärztenotdienst rotating calendar with call-ahead guidance, without implying a 24-hour rota or guaranteed English on an emergency shift. Keep current URLs, metadata, six practice cards and their evidence labels unchanged. An optional urgent-care source supports the Cologne-specific note without adding dependencies or changing other cities' content. Single source cards use the available width rather than an empty second column.

**Sources checked:** https://www.filu.vet/en/standorte/koeln (booking and language FAQ, payment, access and opening-hours emergency scope); https://koelner-tieraerztenotdienst.de/ (call-ahead and payment instructions, service hours); https://koelner-tieraerztenotdienst.de/notdienste/ (current duty-calendar page). Do not hardcode changing opening hours or claim that all directory records were reverified.

**Verification:** Two new city regression cases failed before implementation. The final focused city suite passes 33 tests and the full suite passes 558 tests in 99 files. ESLint, TypeScript and bundling pass. The initial postbuild lacked its expected downloaded Chrome; rerunning with the already installed official Chrome through PUPPETEER_EXECUTABLE_PATH completed 316 prerendered routes and the 153-URL sitemap without changing dependencies. Local browser checks at 390px, 768px and 1280px show no horizontal overflow; the local jump link clears the sticky header, six cards remain present, and the preview console has no errors or warnings. No forms or emails were submitted.

**Rollback:** Revert only the feature commit's local-care data/component/tests and this entry. The deployed baseline remains `a1f932380ccc45d99f05b37abbab27e10f0faf12`. Preserve the pre-existing dirty `web-app/src/data/vets.json`. No push, deployment or indexing request is authorized in this preview step.

## 2026-11-09T17:39:00+01:00 - Attribute site access without recording query strings

**Context:** Ali requested the Maps-key restriction check and dedicated access logging before a Cologne traffic investigation. Shared historical logs lacked the requested hostname, complicating attribution. A 1 November burst of 3,454 successful Git-object requests matches this repository and its compressed object sizes; the source-serving route is now blocked. A targeted scan of 1,373 downloaded text blobs found no matching server-secret patterns, not an exhaustive forensic clearance.

**Decision:** Add a site-specific JSON access log for both HTTP and HTTPS at `/var/log/nginx/englishspeaking.access.log`. Record the configured server name, requested host, client IP, original path without its query, method, status, response bytes and duration. Escape JSON and omit query strings, bodies, referrers and user-agent text. Derive the path from immutable `$request_uri` rather than `$uri`, which changes during internal 404 handling. Preserve the existing shared Nginx log rotation: daily, 14 rotations, compression, and mode 0640 owned by www-data:adm. Do not modify other vhosts or broaden filesystem access.

**Maps check:** Matched the deployed key to the Cloud Console credential using a value-free fingerprint. It has the Websites application restriction for `englishspeakinggermany.online` and an explicit 10-API allowlist. No unrestricted key was found. The API list is broader than the current app appears to require; leave it unchanged until usage and geocoding dependencies are reviewed. No key rotation or permission change was made.

**Verification:** All three new logging contract tests failed before implementation. The focused logging/redirect/runtime/deploy suite then passed 11 tests and lint passed. Operator activation additionally requires Nginx syntax validation, the public-root helper, live original-path/query-redaction probes, and a non-mutating logrotate check. Application bundles and the API process remain unchanged.

**Rollback:** Restore the timestamped operator backup of the site's Nginx configuration, run `nginx -t`, and gracefully reload. Keep generated security logs as operational records under existing rotation; do not erase evidence during rollback. Previous deployed source is `c24446e5c63f9f7ce2fdc90bbdc24b5b948b99ec`. Preserve the pre-existing dirty vet catalog.

## 2026-11-09T15:20:00+01:00 - Restore the www alias with canonical HTTPS

**Context:** Ali requested the missing www DNS alias. The authoritative zone had no www record, the existing certificate covered only the apex, and HTTP www returned 404.

**Decision:** Add only a Hostinger CNAME `www` pointing to `englishspeakinggermany.online`, TTL 300. Expand the existing Let's Encrypt certificate to both hostnames. Keep the isolated public root and security controls unchanged; redirect HTTPS www and both HTTP hostnames to the fixed apex HTTPS URL, preserving the request path and query string. Do not change email records, nameservers, global services or other VPS projects.

**Verification:** Hostinger shows the saved CNAME and the authoritative nameserver returns it. Certificate issuance succeeded for both hostnames, expiring 2027-02-07, with the existing renewal mechanism retained. Both redirect regression tests failed before the Nginx blueprint change; the focused redirect/runtime/deploy suite then passed all eight tests. Operator activation requires Nginx syntax validation, the public-root helper, and live TLS/redirect/security probes before resuming the deployment timer. No application bundle rebuild is needed because frontend and API implementation bytes are unchanged.

**Rollback:** Remove only the newly added www CNAME if required, and restore `/var/backups/esv/www-20261109T1420/nginx-site.conf` followed by `nginx -t` and a graceful reload. Keep the expanded certificate, which remains valid for the apex. Prior deployed application source is `bcf97847f04748128383b7766a2ab5d850834d53`; this change does not replace its public static release or API process.

## 2026-11-09T12:35:00+01:00 - Isolate the deployment Node runtime

**Context:** Ali approved deployment of the audit release. The shared VPS uses Node 20, below this site's supported runtime. Its other projects must remain unchanged.

**Decision:** Install official Node 22.23.4 under the site's user-owned runtime directory and set PATH only for `esv-deploy.service` through the operator-installed `deploy/esv-node-runtime.conf` drop-in. The archive checksum was verified against the official Node distribution SHA256 list before extraction. Do not replace `/usr/bin/node` or alter other services.

**Verification:** The regression test first failed because the drop-in was absent. The isolated binary reports v22.23.4; the global binary remains v20.20.2. Full release activation and live verification follow the one-time security rollout gate.

**Rollback:** Remove only the site's systemd runtime drop-in and reload systemd configuration if the service override is faulty. Preserve the isolated installation until it is no longer referenced. The prior application baseline is `e4dbb4726a05aa8f4f7e874e33d43a9c2cdb210e`, with a private operator backup at `/var/backups/esv/20261109T112753Z`. Retain public-root isolation when rolling back application output.

## 2026-11-09T04:06:00+01:00 - Close the independent review findings before rollout

**Decision:** Replace the text-match migration gate with a root-owned read-only
helper that captures `nginx -T`, parses target TLS server blocks and included
locations, and fails closed on conflicting roots/aliases or missing hostnames.
Never print the complete configuration dump. Also require live private-path HEAD
checks and a matching public release identity before and after publishing. The
identity detects a still-running source-root configuration after an on-disk edit.
The helper must be installed by the operator
with a narrowly scoped sudo grant; an unprepared VPS cannot auto-deploy this change.

Publish static output before restarting the API so a publication failure leaves
the running API alone. Bring confirmation buttons under the same bounded JSON
request helper and actual hidden-field handling as other forms. Preserve manual
review and all evidence labels. These corrections address the P1 and P2 findings
against the first frozen implementation head, `39c68a0`.

## 2026-11-09T04:15:00+01:00 - Operator-owned API proxy configuration

**Decision:** Close the focused follow-up's remaining P2 trust-boundary finding
by loading the API location rules from `/etc/nginx/snippets/esv-api.conf`, not
from the deploy-user-writable checkout. The operator must install the approved
committed blueprint as a root-owned, non-deploy-user-writable file in an
operator-owned directory. Keep the server config and validation helper protected
the same way. Routine application publishing must not rewrite proxy settings.

## 2026-11-09T03:44:00+01:00 - Audit remediation with an explicit preview and release gate

**Decision:** Prepare all changes locally and do not push or deploy before Ali's
preview approval. Isolate generated frontend releases behind a `public-site`
symlink instead of serving the checkout. Block dot paths, source directories,
private file types and unspecified API routes. Require tests and lint before
release publishing, retain a prior release, and require the one-time Nginx
migration before automated deployment. See `deploy/security-rollout.md`.

**Directory accuracy:** Use one emergency-availability classifier for filters,
cards and summaries. Descriptive 24/7 clinic labels count; telephone-only,
appointment-only and negative/referral information must not promise a 24-hour
clinic. Keep reviewed duplicate aliases in a separate map so original records
and existing pending confirmations remain untouched; combine evidence on the
canonical public listing without changing review dates.

**Forms and privacy:** Use bounded browser requests, actual honeypot values,
typed server validation, locked newsletter deduplication and a shared public
email budget. A failed contact delivery can be retried; duplicate successful
messages do not produce another email. Remove query strings from analytics
locations. Preserve manual review of confirmations and admin-managed updates.

**Presentation and dependencies:** Move the remaining 46 legacy guide frames to
ArticleLayout without rewriting their content or URLs. Increase muted-text
contrast and remove the extra web monospace family. Update vulnerable packages
within supported ranges; apply a tested minimatch 11.0.1 override only inside
the typescript-eslint lint dependency tree.

**Rollback and limits:** The prior live application baseline is `e4dbb47`.
Nginx and VPS changes are not validated by a Vite preview; applying them requires
operator access, a saved configuration, `nginx -t`, reload and live checks.
Never restore the source-root exposure as a rollback strategy.

## 2026-10-16T01:30:00+02:00 - Abuse controls for anonymous English confirmations

**Context:** A burst of confirmation emails included SQL-injection and time-delay payloads, while GA4 showed no matching traffic. The public confirmation endpoint could be called directly and trusted client-supplied practice names.

**Decision:** Treat the canonical `vetId` as the only identity source. The API now derives the practice name and city from the active catalog, rejects suspicious payloads and mismatched client data, requires an allowed site `Origin`, deduplicates one confirmation per practice per UTC day, and caps confirmation notification emails to a small hourly budget. Nginx also reduces the per-IP confirmation rate. The frontend records confirmation clicks as a separate anonymous analytics event, but the event is never treated as verification evidence.

**Trade-off:** Some legitimate repeat confirmations may be suppressed from email, but every accepted record remains in the server-side JSONL log for human review. This protects the mailbox and Resend quota without automatically changing listing status.

## 2026-10-16T02:10:00+02:00 - Temporary confirmation-email kill switch

**Context:** The retained confirmation backlog contains a concentrated automated burst. The site must continue recording submissions for review without adding any further mailbox noise during adjudication.

**Decision:** Add an environment-controlled `CONFIRMATION_EMAILS_ENABLED` switch. When disabled, valid submissions are still recorded and returned as successful, but no confirmation notification is reserved or sent. Production is set to disabled during the backlog review; re-enabling requires an explicit environment change and API restart.

**Rollback:** Set `CONFIRMATION_EMAILS_ENABLED=true` in the API environment and restart `vet-api`. The previous capped-notification behavior remains in the deployed application.

---

## 2026-03-18T02:00:00+01:00 — Project Initialization Constraints

**Context:** The application was built as a standalone Vite/React SPA with a small Flask backend for contact form delivery. Security and architectural gaps were identified.

**Decisions:**
1.  **Backend Runtime:** The backend relies on Flask with Gunicorn. It serves exclusively for delivering emails via SMTP.
2.  **No Server-Side State:** The entire data source is a static JSON file (`vets.json`). Data ingestion is handled via separate Python scripts and exported to the web-app. The API does not have database access.
3.  **Client-Side Admin:** The `/admin` route allows in-browser filtering and exports of the `vets.json` file. The local-only basic auth was moved to an environment variable (`VITE_ADMIN_CODE`) to prevent shipping the password in source control.
4.  **Security Boundaries:**
    *   **Nginx:** Reverse proxies to Gunicorn. Blocks unencrypted traffic.
    *   **API:** Flask handles input validation, XSS sanitization, CORS origin restrictions, and rate-limiting (`flask-limiter`, 5 req/min on `/api/contact`).
    *   **System:** The `vet-api.service` runs as a dedicated non-root user (`englishspeaking:www-data`) with strict `systemd` isolation (`NoNewPrivileges`, `ProtectSystem=strict`, `PrivateTmp`).

**Trade-offs:** Client-side admin with an env-var password is not fully secure for a public environment, but it suffices since the admin portal requires no backend write access and relies merely on manual JSON exports.

---

## 2026-03-18T02:30:00+01:00 — Testing Framework Selection

**Context:** The codebase lacked any automated testing. We need a boring, stable, and fast testing setup to adhere to the TDD Iron Law.

**Decisions:**
1.  **Backend Testing:** Use `pytest` for the Python API, specifically testing the input validation logic and rate limiting handling.
2.  **Frontend Testing:** Use `vitest` + `jsdom` + `@testing-library/react` for the React application. Vitest is the native choice for Vite-based projects and provides seamless ESM support.
3.  **TDD Policy:** No production logic changes (especially to critical modules like distance calculations or API validation) without writing failing tests first.

---

## 2026-06-21T17:30:00+02:00 — URL Canonicalization: No Trailing Slash

**Context:** Google Search Console showed 50 pages as "Page with redirect" + 15 as "Alternative page with proper canonical" (≈68 of 115 not-indexed URLs). Root cause: the sitemap and all 35 `<link rel="canonical">` tags use the no-trailing-slash form (`/vets/berlin`), but nginx 301-redirected those to `/vets/berlin/` because the prerendered output is a directory (`/vets/berlin/index.html`), and nginx auto-appends a slash when `try_files` matches a directory before a file.

**Decision:** Standardize on the **no-trailing-slash** canonical form (the form the entire codebase already uses). Fix at the server, not in 60+ files: prepend `$uri/index.html` to nginx `try_files` so the prerendered file is matched first and served with HTTP 200, eliminating the directory trailing-slash redirect. Live change (in `/etc/nginx/sites-available/englishspeakinggermany.online`, web root `/home/englishspeaking/englishspeakinggermany.online`):
`try_files $uri $uri/ /index.html;` → `try_files $uri/index.html $uri $uri/ /index.html;`
`$uri` is kept in the list because this live server block has no separate static-asset `location`, so JS/CSS also resolve through this directive.

**Trade-offs:** Both `/vets/berlin` and `/vets/berlin/` now return 200, but the canonical tag and sitemap point only to the no-slash form, so Google consolidates correctly. Rejected the alternative (rewrite every canonical + sitemap loc + og:url to trailing slash) as a 60-file change that would chase a server quirk instead of fixing it.

**Verification:** `web-app/scripts/seo-smoke-test.sh` asserts canonical URLs return 200 (not 3xx). Confirmed RED pre-fix (6/7 paths 301), GREEN post-fix (7/7 = 200) on 2026-06-21. Asset load + per-page prerendered titles re-confirmed.

**Applied:** Live on 2026-06-21 via `nginx -t && systemctl reload nginx` (graceful, zero downtime). The deploy pipeline (`deploy.sh`) does NOT manage nginx config, so this was a manual server edit; the repo's `web-app/nginx_site.conf` is a stale reference and does not match the live config (different root, no asset block).

**Rollback:** `cp /etc/nginx/sites-available/englishspeakinggermany.online.bak-20260621 /etc/nginx/sites-available/englishspeakinggermany.online && nginx -t && systemctl reload nginx`.

---

## 2026-06-21T21:00:00+02:00 — Single Slug Contract (city/district URLs)

**Context:** A full live crawl of all 211 sitemap URLs found ~9 pages broken + 25 canonical mismatches. Root cause was three divergent slug implementations plus lossy reverse-slug matching:
- `DistrictVets` matched by reversing the slug (`hyphens -> spaces`), which cannot undo `/`, `()`, `&`. Districts like "Friedrichshain / Others" produced a 3-segment path that matched no route -> homepage fallback (6 pages, no H1, ~47 words).
- `CityVets` compared the hyphenated slug directly to `vet.city.toLowerCase()` (spaces) -> every multi-word city ("Bad Homburg") rendered the noindex "City Not Found" page (3 pages).
- The sitemap percent-encoded unicode (`/vets/k%C3%B6nigstein`) while canonicals used raw UTF-8 (`/vets/königstein`) -> ~25 "Alternative page with proper canonical" flags.

**Decision:** One canonical `slugify()` in `src/utils/url.ts` is the single source of truth. Matching is always `slugify(candidate) === param` — never reverse-slug. The two build scripts (`generate-sitemap.js`, `prerender.js`) mirror the exact algorithm; `src/utils/url.test.ts` locks the contract. Display names are taken from the real data (`vet.city`/`vet.district`), falling back to `titleCaseSlug()`. Sitemap now emits raw UTF-8 so `<loc>` equals `<link rel="canonical">` byte-for-byte.

**Trade-offs:** Slug logic is duplicated across the TS app and the plain-JS build scripts (tsconfig has no `allowJs`, and node cannot import `.ts`). Accepted because the contract test + end-to-end crawl guard against drift. The alternative (a shared JS module imported by both) was rejected as more fragile under the current bundler/TS setup.

**Verification:** vitest 12/12, `tsc -b` clean. Post-deploy crawl confirmed the 6 districts + 3 cities now return 200 with unique titles/H1/~290-470 words, and a previously-working page was unchanged (no regression). Ships through the normal git -> deploy pipeline (no manual step).

---

## 2026-06-22T22:50:00+02:00 — Deploy model: GitHub-push-SSH -> VPS pull poller

**Context:** The push -> GitHub Action -> `appleboy/ssh-action` deploy failed repeatedly. Diagnosis from VPS logs: GitHub-hosted runner SYN packets to the VPS never reach sshd (no auth log, no UFW entry) and the action reports `dial tcp: i/o timeout`, while SSH from a normal IP and the VPS's own outbound traffic both work fine. Conclusion: inbound GitHub-runner -> VPS:22 is dropped at the **provider network edge** (not fixable from inside the box). Earlier this also manifested as silent staleness (a push "succeeds" but the red Action means the site never updated) and as `npm ci` races (a manual deploy overlapping an Action wiped node_modules -> `tsc: not found`).

**Decision:** Invert the deploy to **pull-based**, since outbound VPS -> GitHub is reliable.
- VPS systemd timer `esv-deploy.timer` runs `/usr/local/bin/esv-poll-deploy.sh` every 2 min; it `git fetch`es origin/main and runs `deploy.sh` only on change.
- `deploy.sh` hardened: `flock` serializes deploys (no more `npm ci` races) and a post-deploy `curl` liveness check fails loud.
- Host one-time setup: `git config --system --add safe.directory <repo>` (service runs as root; repo owned by `englishspeaking`) and `Environment=HOME=/root` in the unit.
- The GitHub Action is reduced to a manual-only no-op so pushes stop failing on the dead SSH step.
- Reference copies of the units/script live in `deploy/`.

**Trade-offs:** Up to ~2 min latency between push and deploy (fine; the prerender already takes ~3 min). Deploy now depends on the VPS timer rather than CI; mitigated by the units being version-controlled in `deploy/` for quick rebuild.

**Verification:** The timer/service deployed `4bd4a64` end-to-end (the commit the broken Action never shipped); server HEAD confirmed. `deploy.sh` liveness check passed.

**Rollback:** `systemctl disable --now esv-deploy.timer` reverts to manual `bash deploy.sh`; the old push->SSH workflow remains in git history.

---

## 2026-06-23T03:15:00+02:00 — Community "confirm English-speaking" (email relay, no DB)

**Context:** Wanted a positive community-verification signal (the directory is community-sourced) without adding a database, staying consistent with the "no server-side state" decision. At current traffic, live confirm-counts would mostly read "0", so deferred storage.

**Decision:** One-click "Confirm they speak English" button on vet cards posts to a new `POST /api/confirm-vet` (Flask), which validates + sanitizes + honeypots + rate-limits (10/min) and emails the admin; the admin then bumps `community_status`/`last_scanned` in `vets.json`. Mirrors the existing `submit_vet`/`report_issue` email-relay pattern. Added a `company` honeypot to the contact form too, and a shared `send_email` helper (DRY). TDD: 11 backend tests.

**Deploy note (gotcha):** `deploy.sh` now `systemctl restart vet-api` so backend code changes take effect (gunicorn does not auto-reload). BUT `deploy.sh` git-resets itself at step 1, so a change *to deploy.sh* lands a deploy late (bash already buffered the old script). The restart line therefore first took effect one deploy after it was added; the initial rollout needed a manual `systemctl restart vet-api`.

**Trade-offs:** No live social-proof counts (Option B / SQLite deferred until traffic justifies it). Anonymous confirmations are spammable; mitigated by rate-limit + honeypot, and they only *notify* the admin (no automatic data change).

**Verification:** Backend pytest 11/11; live endpoint returns 400 on bad input and 200 on honeypot (no email); button renders on prerendered city/district pages.

---

## 2026-06-23T00:30:00+02:00 — Evergreen blog URLs (drop -2025) + 301 redirects

**Context:** 12 blog posts had year-stamped slugs (`/blog/...-2025`) that read as permanently dated. The April SEO audit recommended evergreen URLs.

**Decision:** Rename all 12 to drop `-2025` and 301-redirect the old URLs so indexed equity and inbound links survive. Updated in lockstep so sitemap loc = `<link rel="canonical">` = `og:url` = Article schema url = App.tsx route = internal `<Link>` refs (the same agreement that the slug-contract fix established for city/district pages — a mismatch recreates the "Page with redirect" / "Alternative page" indexing failures). Redirects are exact-match nginx rules (`location = /blog/<old> { return 301 .../<new>; }`) placed before `location /`, so they intercept before try_files. Kept the no-trailing-slash convention.

**Trade-offs:** Redirects live only in the hand-maintained nginx config (not deploy-managed), so a VPS rebuild must reapply them from `web-app/nginx_site.conf`. `datePublished` left at the real historical date.

**Verification:** `web-app/scripts/seo-smoke-test.sh` extended — new URLs must 200, all 12 retired URLs must 301 to the evergreen target. Confirmed PASS live. Orphaned `-2025` prerendered dirs removed from the web root.

**Follow-up:** Resubmit the sitemap in Google Search Console so the new URLs are recrawled and the redirects validated.

## 2026-07-10T14:00:00+02:00 — IndexNow for Bing/Yandex Recrawl

**Context:** Google indexing of the directory's long tail is throttled by processing lag and thin-page authority, which more code cannot fix. IndexNow is a free, legitimate lever for the non-Google engines (Bing, Yandex, Seznam) that honor push notifications.

**Decisions:**
1.  **Key file:** `web-app/public/fcf5c3b58393e18fa2aa5f59fede4a13.txt` (bare 32-hex key, no newline). Ships in the build to the web root and is served at `https://englishspeakinggermany.online/<key>.txt` as IndexNow's ownership proof. Public by design, not a secret.
2.  **Submit script:** `web-app/scripts/indexnow-submit.js` auto-detects the key file, reads `public/sitemap.xml`, and bulk-POSTs all URLs to `api.indexnow.org/indexnow`. Non-fatal: logs and exits 0 on any API error.
3.  **Deploy hook:** `deploy.sh` step 8 runs the submit after the liveness check, so every deploy nudges the non-Google engines automatically.

**Trade-offs:** Google ignores IndexNow entirely, so this does not move the primary GSC numbers; it only serves Bing/Yandex traffic (~3-5% of search). First submission returns `403 SiteVerificationNotCompleted` until the engine fetches the key file async; it self-heals on retry (confirmed HTTP 200 for 222 URLs on 2026-07-10).

## 2026-07-11T02:20:00+02:00 — End-to-End Audit: Data Honesty, 404s, and Hardening

**Context:** A six-dimension audit (live infra, security, frontend/SEO, data integrity, dependencies, tests) found user-facing data bugs, on-site SEO defects feeding the GSC "not indexed" pile, and security gaps. Fixes were approved in four waves.

**Decisions:**
1.  **Display filter over deletion for closed practices:** `src/utils/activeVets.ts` (`filterDisplayableVets`) is the single source of truth. Records marked `Permanently Closed` stay in `vets.json` as an audit trail but never render, and never create sitemap/prerender routes (both scripts mirror the filter). True duplicates, by contrast, are deleted outright (Internal-3, Nuremberg-New-4; 252 -> 250).
2.  **Real 404s replace soft-404s:** every legitimate route is prerendered, so nginx `try_files` now ends in `=404` with `error_page 404 /404/index.html` (a prerendered, noindexed NotFound page). `/admin` is the only SPA-shell exception (`location = /admin`). Trailing-slash URLs 301 to the canonical no-slash form.
3.  **Guides must live in Blog.tsx to exist:** the sitemap and prerender harvest routes from Blog.tsx `url:` fields; the Munich/Hamburg/Frankfurt emergency guides were routed but invisible to crawlers. Rule: any new content page MUST be added to Blog.tsx `blogPosts` (or the scripts' static lists).
4.  **District pages get inbound links:** CityVets renders a "Browse by district" index plus linked district chips, ending the orphan-page pattern (129 district pages had zero internal inbound links).
5.  **Secrets:** the hardcoded Google API key in `scripts/maintenance/fix_addresses.py` was removed (argv pattern, matching `geocode_missing.py`). The key itself must be rotated by the owner - removal from HEAD does not purge git history in the public repo.
6.  **Least-privilege deploy:** `esv-deploy.service` runs as `englishspeaking` (npm lifecycle scripts no longer execute as root); `vet-api` restart is delegated via a narrow sudoers rule (`NOPASSWD: /usr/bin/systemctl restart vet-api`).
7.  **HSTS with training wheels:** enabled at `max-age=86400` (1 day) for easy rollback; bump to 31536000 after a quiet week. Permissions-Policy allows `geolocation=(self)` because the "near me" search uses it. CSP deferred: needs testing against Google Maps/GA before enforcement.

**Rollback:** wave commits are atomic and revertable individually; nginx changes are manual on the VPS (previous conf retained as a dated .bak before edit; `sudo nginx -t` gate before reload).

## 2026-07-21T17:37:03+02:00 - Proxy-aware API limits and bounded SMTP

**Context:** The Flask limiter used `request.remote_addr` behind Nginx without trusted-proxy middleware. Gunicorn therefore identified requests by the loopback proxy address, while its in-memory counters remained isolated across three workers. SMTP connections also had no timeout, so a slow mail server could occupy every synchronous API worker.

**Decision:** Nginx is the primary shared rate-limit layer for the two public write endpoints. Two `limit_req_zone` budgets use `$binary_remote_addr`: 5 requests per minute for `/api/contact` and 10 per minute for `/api/confirm-vet`, with bounded bursts and HTTP 429 responses. Flask keeps its existing limits as defense in depth. `ProxyFix` trusts exactly one `X-Forwarded-For` hop and no other forwarded headers; this is safe only while Gunicorn remains bound to `127.0.0.1` behind one Nginx proxy. SMTP connections use a configurable `SMTP_TIMEOUT_SECONDS`, defaulting to 10 seconds.

**Trade-offs:** Nginx configuration still requires a manual VPS update and graceful reload. The Flask in-memory limiter remains worker-local, but it is now secondary to the shared Nginx zones. Only the forwarded client address is trusted because the API does not need forwarded host, port, prefix, or protocol data.

**Verification:** TDD RED confirmed three failures for missing proxy trust, SMTP timeout, and Nginx endpoint limits. GREEN passed all 16 API tests, all 52 frontend tests, Python compilation, and TypeScript. The local workstation has no Nginx binary, so final syntax validation must run on the VPS before reload.

**Rollback:** Restore the previous `api/main.py`, `api/nginx_vet_api.conf`, and `web-app/nginx_site.conf`; run `sudo nginx -t`; then reload Nginx and restart `vet-api`. If only Nginx enforcement causes trouble, remove the two exact endpoint locations and zone declarations while leaving Flask limits active.

## 2026-07-21T17:48:20+02:00 - Python dependency vulnerability remediation

**Context:** `pip-audit` found five advisories in the runtime pins for Flask, Flask-CORS, and python-dotenv. After those fixes, a complete scan of the frozen development environment found three more advisories in Click, Pygments, and pytest.

**Decision:** Upgrade to the smallest patched compatible releases where possible: Flask 3.1.3, python-dotenv 1.2.2, Click 8.3.3, Pygments 2.20.0, and pytest 9.0.3. Flask-CORS moves to the current 6.0.5 release because the 5.x line contains the reported path-matching vulnerabilities. Click is pinned in runtime requirements as well as development requirements so an existing VPS virtual environment cannot retain the vulnerable transitive version during a normal non-upgrade install.

**Trade-offs:** Flask-CORS crosses a major version, but the project uses only the stable global `CORS(app, origins=...)` interface and its API tests remain green. Requirement files still lack hashes, so artifact integrity is not locked cryptographically; introducing a compiled hash lock is a separate supply-chain change.

**Verification:** PyPI metadata confirmed Python compatibility. `pip check` found no broken requirements, all 16 API tests passed, and `pip-audit` reported no known vulnerabilities in either `requirements.txt` or the complete `requirements-dev.txt` set.

**Rollback:** Restore the prior pins and reinstall `api/requirements-dev.txt`. Rollback reintroduces known vulnerabilities and is acceptable only as a short emergency measure while isolating the API and preparing a compatible patched release.

## 2026-07-21T17:58:34+02:00 - Public repository artifact boundary

**Context:** The public repository still tracked an internal CSV export, a local SQLite processing database, operating-system metadata, Python bytecode, and temporary debug or resolved-document files. Several were already listed in `.gitignore`, but ignore rules do not affect files previously committed.

**Decision:** Keep source code and intentional source datasets under version control, but remove local runtime and generated artifacts from the current repository state. `web-app/vets-database-internal.csv` and `data/processing/vets_berlin_potential.db` remain available locally and are ignored because maintenance scripts still consume them. `.DS_Store`, Python bytecode, debug output, and resolved README artifacts are deleted as disposable files. Root ignore rules now cover Python virtual environments, bytecode, pytest state, and local processing databases.

**Trade-offs:** A fresh clone will not contain the internal CSV or processing database. Operators must obtain or regenerate them through the approved internal data workflow. This cleanup affects the current branch only; the public Git history still contains earlier versions and would require a separately approved history rewrite and coordinated force push to remove.

**Verification:** SHA-256 checksums confirmed the preserved CSV and database were unchanged after untracking. `git check-ignore` covers every preserved or reproducible target, and `git ls-files` reports no remaining candidates from the approved artifact set.

**Rollback:** Remove the corresponding ignore rules and use `git add -f` to track the preserved CSV or database again. Deleted disposable artifacts can be restored from the previous commit, although regenerating them is preferred.

## 2026-07-21T18:09:38+02:00 - Report-only Content Security Policy rollout

**Context:** The site had no Content Security Policy because Google Maps, Google Analytics, Google Fonts, and inline JSON-LD or vendor-injected styles require a tested allowlist. Enforcing an untested policy could disable maps, analytics, structured data, or normal page rendering.

**Decision:** Add `Content-Security-Policy-Report-Only` to the production Nginx configuration and the local Vite server. The policy defaults resources to the same origin, blocks plugins, restricts framing and form targets, and explicitly allows the Google services used by the application. Inline script and style remain temporarily allowed while analytics, JSON-LD, and Maps integrations are migrated or proven compatible with nonces or hashes. Browser violations are sent to `/api/csp-report`. That endpoint accepts at most 16 KiB, is rate-limited in both Nginx and Flask, removes query strings and fragments from reported URLs, strips log-control characters, and records only bounded fields.

**Trade-offs:** Report-only mode observes violations but does not block malicious or unexpected resources. The legacy `report-uri` directive is used for broad browser compatibility; a future `Reporting-Endpoints` and `report-to` migration can supplement it. Local development adds only the connections Vite needs and does not add `unsafe-eval` to the production policy.

**Verification:** TDD RED confirmed missing report handling, bounds, and policy configuration. GREEN passed all 20 API tests, all 52 frontend tests, ESLint, and TypeScript. A loopback browser check loaded the home page, Google map, contact form, and Berlin directory with no CSP errors or failed images. The only console warning was Google's separate recommendation to migrate from its legacy Places Autocomplete API. The local report endpoint returned 204 and logged a sanitized sample without its query string.

**Production rollout:** Back up the active Nginx configuration, apply the configuration snapshots, run `sudo nginx -t`, and reload only after syntax validation succeeds. Keep the policy in report-only mode while reviewing violation logs under real traffic. Enforce it only after legitimate sources are covered and the violation stream is quiet.

**Rollback:** Remove the `Content-Security-Policy-Report-Only` header, the CSP report rate-limit zone, and the exact `/api/csp-report` Nginx location; validate with `sudo nginx -t` and reload Nginx. The Flask endpoint can remain dormant or be reverted with `api/main.py` after restarting `vet-api`.

## 2026-07-21T18:15:06+02:00 - Single-source SPA page-view tracking

**Context:** The Google tag configuration sent an automatic page view on initial load while `GoogleAnalyticsTracker` issued another `config` command on mount and on every React Router navigation. This could duplicate the initial view, and repeated `config` calls conflict with current Google tag guidance.

**Decision:** Initialize the Google tag once with `send_page_view: false`. React Router is the sole code-level source of page views and sends one explicit `page_view` event for each pathname or query-string change. The event is deferred by one task so route metadata can update, and its cleanup cancels React Strict Mode's disposable first effect pass. Hash-only changes are not treated as new pages.

**Trade-offs:** GA4 Enhanced Measurement can independently send page views for browser-history changes even when `send_page_view` is false. The Google Analytics web-stream setting named "Page changes based on browser history events" must be disabled to guarantee single-source tracking. That account-level change is outside this repository and was not performed.

**Verification:** TDD RED demonstrated the automatic initial view and repeated route `config` behavior. GREEN passed 54 frontend tests across 10 files, ESLint, and TypeScript. The tracker test verifies one initial event and one event after a client-side navigation.

**Rollback:** Restore `send_page_view: true` in `web-app/index.html` and restore the route tracker's prior `config` call. This reintroduces the duplicate-counting risk and should only be used if manual page-view events stop reaching GA4.

## 2026-07-21T20:04:04+02:00 - GA4 and Search Console measurement cleanup

**Context:** The authenticated GA4 audit confirmed that Enhanced Measurement still emitted page views for browser-history changes, which would duplicate the repository's explicit React Router page views. The property also had no meaningful outbound conversion configured. Search Console had last read a 211-URL sitemap on 21 June even though the live sitemap now contains 231 URLs, and its three redirect-error examples had not been crawled since 11 April.

**Decision:** Disable only the GA4 Enhanced Measurement option named "Page changes based on browser history events" while leaving the other enhanced measurements active. Mark `vet_website_click` as a GA4 key event because sending a visitor to a veterinary practice is the directory's primary conversion. Resubmit `/sitemap.xml` in Search Console and start validation for the three historical redirect errors after verifying their live behavior.

**Verification:** GA4 was reopened after saving and the browser-history checkbox remained unchecked. The Events screen showed `vet_website_click` as pressed and confirmed that it was enabled as a key event. Search Console confirmed successful sitemap submission on 21 July 2026 and changed redirect validation to "Validation Started" with the same date.

**Deferred:** The obsolete misspelled `conract_form_filled` key event remains unchanged until the application sends a distinct `contact_form_success` event. Event retention remains at two months because increasing it to fourteen months is a separate privacy and analytics-retention decision.

**Rollback:** Re-enable browser-history page views in the web stream's Enhanced Measurement advanced settings and save, or unstar `vet_website_click` on the GA4 Events screen. Sitemap resubmission is harmless and needs no rollback. Search Console validation can be allowed to finish; it does not alter website behavior or indexing directives.

## 2026-07-21T20:06:53+02:00 - Dedicated successful-contact conversion event

**Context:** The contact page emitted the generic GA4 event name `form_submit` only after the API succeeded. GA4 Enhanced Measurement also emits `form_submit` for form interactions, so reports could not reliably distinguish attempted submissions from contacts actually accepted by the backend. The property still contains an obsolete misspelled key event named `conract_form_filled`.

**Decision:** Emit `contact_form_success` only after a successful `/api/contact` response. Keep the topic and non-personal classification parameters, and never include the visitor's name, email, message, or submitted practice details in analytics.

**Verification:** TDD RED showed the successful request emitted `form_submit`. GREEN verifies that a successful response emits exactly one `contact_form_success` event and that a rejected response emits no conversion. All 56 frontend tests passed across 11 files, with ESLint and TypeScript also clean.

**Follow-up:** After this frontend change is deployed and the first real event reaches GA4, mark `contact_form_success` as a key event and unmark the obsolete `conract_form_filled` event. Do not mark the generic Enhanced Measurement `form_submit` event as a conversion.

**Rollback:** Restore the previous event name in `web-app/src/pages/Contact.tsx`. This would again mix successful contacts with GA4's automatic form events and is not recommended.

## 2026-07-21T20:10:52+02:00 - Retire sitelinks SearchAction structured data

**Context:** Search Console reports two literal search-template URLs as soft 404s: `?s={search_term_string}` and `?q={search_term_string}`. The homepage does implement query-parameter filtering, so the search action was not fictitious. However, Google retired the sitelinks search box globally in November 2024 and no longer uses its `SearchAction` markup for a search result feature.

**Decision:** Remove only `potentialAction` from the homepage `WebSite` JSON-LD. Retain the supported `WebSite` type, site name, and canonical site URL. The visible homepage search and its `s` and `q` query-parameter behavior remain unchanged.

**Trade-offs:** The soft 404 entries are harmless exclusions rather than ranking penalties, and Google states that leaving the unsupported markup would not itself cause Search problems. Removal is still preferred because the markup has no remaining Google feature benefit and continues to advertise crawler-discoverable template URLs.

**Verification:** TDD RED captured the emitted `SearchAction`. GREEN verifies the rendered JSON-LD contains only the intended `WebSite` identity fields. All 57 frontend tests passed across 12 files, with ESLint and TypeScript also clean.

**Follow-up:** After deployment, allow Google to recrawl the homepage and then start Search Console validation for the two soft 404 examples. Historical exclusions can remain visible until Google's next processing cycle.

**Rollback:** Restore the `potentialAction` object in `web-app/src/pages/Home.tsx`. This restores unsupported sitelinks search box markup and is not expected to improve rankings or appearance in Google Search.

## 2026-07-21T20:14:26+02:00 - Canonicalize legacy slash-bearing district URLs

**Context:** The sitemap generator used before the shared `slugify()` contract preserved `/` characters inside six district labels. Google consequently discovered malformed nested paths such as `/vets/berlin/düppel/zehlendorf` and `/vets/hamburg/bahrenfeld/altona`. Those paths are not canonical district routes and can create duplicate or soft-indexing noise when a generic page handles them.

**Decision:** Add exact permanent redirects for all six historical path shapes to their normalized district slugs. Define both trailing and non-trailing variants so every request reaches its canonical URL in one hop. Keep the rules exact instead of applying a broad `/vets/` rewrite, which protects legitimate city and district routes from unintended transformations.

**Trade-offs:** The Nginx snapshot gains twelve explicit rules, but the finite list is safer and easier to audit than reconstructing obsolete slug behavior at request time. Literal UTF-8 is retained for `düppel`, matching Nginx's normalized URI matching and the repository's UTF-8 canonical URL contract.

**Verification:** TDD RED confirmed the redirect contract was absent. Targeted GREEN passed for all twelve exact locations and confirmed that the sitemap contains each normalized canonical URL while excluding its legacy nested form. The complete verification gates then passed: 21 API tests, 57 frontend tests, ESLint, and TypeScript.

**Production rollout:** Apply the updated site configuration, run `sudo nginx -t`, and reload only after syntax validation succeeds. Then verify every legacy URL returns one 301 directly to a 200 canonical page before starting Search Console validation. No deployment was performed during this change.

**Rollback:** Remove the twelve legacy district `location` entries, run `sudo nginx -t`, and reload Nginx. Canonical pages and the sitemap remain unaffected, but historical malformed URLs will again fall through to normal unknown-path handling.

## 2026-07-21T20:23:18+02:00 - Keep clinic report details out of crawlable URLs

**Context:** Search Console's 57 "Crawled - currently not indexed" examples included seven internally generated `/contact` URLs containing clinic IDs, clinic names, and report reasons in query parameters. The contact page already canonicalized those variants to `/contact`, so non-indexing was correct, but the links created unnecessary crawl variants and placed operational details in URLs and same-origin request logs.

**Decision:** Render every clinic-report action with the clean `/contact` URL and pass its transient prefill through React Router navigation state. Centralize the behavior in `ReportIssueLink` so the homepage, city pages, and district pages cannot drift. Validate navigation state at runtime with bounded strings before using it. Continue accepting the historical query format so bookmarks and URLs already known to Google still prefill correctly.

**Trade-offs:** Navigation state is intentionally transient. Copying or reloading `/contact` does not retain a newly selected clinic report, while legacy query URLs still work. This is preferable to publishing clinic names and IDs in crawlable URLs. The remaining crawled-not-indexed examples include canonical content pages and historical trailing-slash variants, so they should not be mass-noindexed solely to reduce the report count.

**Verification:** TDD RED confirmed that report links exposed their details in `href` values and that `Contact` ignored router state. GREEN verifies a clean `/contact` link, correct state transfer, state-based form prefill, and legacy query compatibility. Repository searches find no production clinic-report query links. All 21 API tests and 60 frontend tests pass, with ESLint, TypeScript, and `git diff --check` also clean.

**Follow-up:** After deployment and recrawl, the query examples should age out while resolving through the existing `/contact` canonical. Do not start validation for the entire crawled-not-indexed category until the remaining canonical pages have been evaluated individually.

**Rollback:** Replace the three `ReportIssueLink` call sites with their former query-string `Link` values and remove the router-state branch from `Contact.tsx`. This restores shareable prefilled URLs but also recreates crawl variants and URL-level data exposure.

## 2026-07-21T20:30:59+02:00 - Consolidate Hamburg emergency-vet search intent

**Context:** Two routes targeted the same Hamburg emergency-vet query: `/guides/emergency-vets-hamburg` and `/blog/emergency-vet-hamburg-english`. Search Console listed the blog article as crawled but not indexed and separately reported a 65 percent impression decline. The blog article is the stronger asset because it is newer, substantially more complete, and already has historical search impressions. Live verification also found that the `/guides/` URL currently returns a generic homepage render with the homepage canonical, while the blog URL returns its intended article and self-canonical.

**Decision:** Make `/blog/emergency-vet-hamburg-english` the only indexable Hamburg emergency guide. Remove the older thin `PetEmergencyHamburg` component and its duplicate blog card and sitemap entry. Point all internal Hamburg emergency links to the canonical article. Permanently redirect both trailing variants of `/guides/emergency-vets-hamburg` directly to the canonical URL in Nginx, while retaining a React `Navigate` fallback for client-side navigation that bypasses the server redirect.

**Trade-offs:** The retired guide's shorter presentation is removed rather than merged because the canonical article already contains its only unique clinic details plus broader emergency guidance. A React fallback keeps local and client-side navigation resilient, but production canonicalization depends on applying and validating the Nginx configuration. The consolidation follows Google's recommended combination of permanent redirect, consistent internal links, self-canonical metadata, and sitemap inclusion.

**Verification:** TDD RED confirmed two independent sitemap entries, duplicate application components, stale internal links, and missing permanent redirects. GREEN verifies the exact redirect pair, one canonical sitemap entry, one blog card, canonical internal links, removal of the obsolete component, and the React fallback. All 22 API tests and 60 frontend tests pass, with ESLint, TypeScript, `git diff --check`, and artifact cleanup also clean.

**Production rollout:** Apply the updated site and Nginx configuration, run `sudo nginx -t`, and reload only after syntax validation succeeds. Verify `/guides/emergency-vets-hamburg` and its trailing variant each return one 301 to a 200 `/blog/emergency-vet-hamburg-english` response with a self-referential canonical. No deployment was performed during this change.

**Follow-up:** After deployment, request reindexing for the canonical blog article through URL Inspection. Do not validate the entire crawled-not-indexed category because it contains unrelated pages with different causes.

**Rollback:** Restore `PetEmergencyHamburg.tsx`, its lazy import and route, its blog card and sitemap entry, and the two former internal links; remove the Nginx redirect pair. Run `sudo nginx -t` before reloading. This rollback recreates the overlapping search intent and is not recommended except to recover missing content.

## 2026-07-21T20:34:47+02:00 - Consolidate Berlin emergency-vet search intent

**Context:** Berlin had two pages targeting the same emergency-vet query: `/guides/emergency-vets-berlin` and `/blog/emergency-vet-berlin-english`. Both live URLs currently return the homepage render and homepage canonical because their prerendered route artifacts have not been deployed. Search Console still distinguishes their historical signals: over the last three months the guide URL received 41 impressions at average position 53.4, while the blog URL received 12 impressions at average position 40.1; neither received clicks. The blog component contains the newer and more complete emergency article, but the guide URL has the stronger established discovery signal and already owns most internal links.

**Decision:** Keep `/guides/emergency-vets-berlin` as the sole canonical URL while serving it with the richer `EmergencyVetBerlinGuide` content. Remove the older thin `EmergencyVetsBerlin` component and the duplicate blog card and sitemap entry. Update the richer article's canonical, Open Graph URL, Article schema URL, and related-post identity to the guide URL. Permanently redirect both trailing variants of `/blog/emergency-vet-berlin-english` to the guide in Nginx, with a React `Navigate` fallback for client-side navigation.

**Trade-offs:** The canonical URL does not match the retained component filename, but keeping that filename avoids a large content-file rename while its exported component remains clear. The guide URL's historical position was weaker than the blog URL's, but it had more than three times the impressions and stronger internal linking. Consolidating those signals onto the richer content is preferable to maintaining two overlapping assets.

**Verification:** TDD RED confirmed two sitemap entries, two application components, conflicting self-canonicals, and missing redirects. GREEN verifies one guide sitemap and blog-card URL, canonical metadata throughout the richer article, two direct 301 rules, the React fallback, and removal of the old component. All 23 API tests and 60 frontend tests pass, with ESLint, TypeScript, `git diff --check`, and artifact cleanup also clean.

**Production rollout:** Apply the built site and Nginx configuration, run `sudo nginx -t`, and reload only after syntax validation succeeds. Verify both blog URL variants return one 301 to a 200 guide page whose rendered canonical is `https://englishspeakinggermany.online/guides/emergency-vets-berlin`. No deployment was performed during this change.

**Follow-up:** After deployment, request indexing for the guide URL in Search Console. Monitor the retired blog URL until Google transfers its signals and reports it as redirected or an alternate rather than a separate content page.

**Rollback:** Restore `EmergencyVetsBerlin.tsx`, its lazy import and guide route, restore the blog route and card, restore the blog sitemap entry and the richer article's blog canonicals, and remove the two Nginx redirects. Validate Nginx before reload. This recreates the competing search targets.

## 2026-07-21T20:38:38+02:00 - Make retired content redirects direct and symmetric

**Context:** Search Console's nine "Duplicate without user-selected canonical" examples contained five malformed district URLs already covered by the new district rules and four retired blog URLs. Live checks showed that three trailing-slash blog URLs required two redirects before reaching their canonical pages. The fourth URL, `/blog/public-transport-dogs-frankfurt-rmv`, returned 404 and was still linked from the Cologne transport article. Source inspection found three more broken sibling aliases for Hamburg, Munich, and Stuttgart in the same article.

**Decision:** Give every retired blog URL an exact trailing-slash twin that returns one 301 directly to the canonical destination. Add exact redirect pairs for all four obsolete transport aliases and update the Cologne article to link directly to the canonical city guides. Add the trailing variant for the retired Nuremberg district because it shares the deployment smoke-test contract. Expand the SEO smoke test so every listed retirement is checked with and without a trailing slash, including the recent Hamburg and Berlin emergency-guide consolidations.

**Trade-offs:** The Nginx configuration gains explicit rules instead of relying on the generic trailing-slash rewrite. This is more verbose, but it prevents redirect chains and makes every historical mapping independently auditable. Redirects remain limited to known obsolete paths, so valid routes are unaffected.

**Verification:** TDD RED failed on the first missing trailing twin. GREEN verifies symmetry for every exact blog redirect, all four transport alias mappings, removal of obsolete production links, and coverage in the deployment smoke test. Live pre-change checks recorded two redirects for the three reported trailing URLs and a direct 404 for the Frankfurt alias. All 24 API tests and 60 frontend tests pass, with ESLint, TypeScript, shell syntax validation, `git diff --check`, and artifact cleanup also clean.

**Production rollout:** Apply the Nginx configuration, run `sudo nginx -t`, and reload only after syntax validation succeeds. Run `web-app/scripts/seo-smoke-test.sh` after the site build is active; it must report one direct 301 for every retired path variant and 200 for every canonical URL. No deployment was performed during this change.

**Follow-up:** After deployment and smoke-test success, start Search Console validation for "Duplicate without user-selected canonical." The entire nine-URL sample is now covered by either the district redirect set or this retired-content redirect set.

**Rollback:** Restore the four obsolete links in `PublicTransportCologne.tsx`, remove the new alias and trailing redirect entries, and revert the smoke-test loop to one variant. Validate Nginx before reload. This reintroduces broken links and redirect chains and is not recommended.

## 2026-07-21T20:49:22+02:00 - Redirect the remaining historical noindex slug

**Context:** Search Console listed 17 URLs under "Excluded by noindex tag." Live browser checks found that 15 now render active, indexable vet listings and that the report is stale because Google last crawled them between 26 March and 24 May 2026. The remaining two examples are the same historical Frankfurt district path with and without a trailing slash: `/vets/frankfurt/am-nordpark-10,-60437-frankfurt-am-main`. Both render an empty district page, while the normalized comma-free slug is active and present in the sitemap.

**Decision:** Permanently redirect both historical variants directly to `/vets/frankfurt/am-nordpark-10-60437-frankfurt-am-main`. Include the mapping in the deployment SEO smoke test and extend the legacy-district redirect contract so the canonical sitemap inclusion and legacy exclusion remain verified.

**Trade-offs:** Exact Nginx locations add two lines, but they avoid a broad punctuation rewrite that could alter unrelated valid URLs. Search Console validation remains unstarted until the rules are live, because starting it before rollout could fail on the two currently noindexed examples.

**Verification:** TDD RED failed because both exact mappings and the smoke-test case were absent. The targeted GREEN test passed after adding them. Full project verification is recorded with the audit handoff.

**Production rollout:** Apply the Nginx configuration, run `sudo nginx -t`, reload only after syntax validation, then run `web-app/scripts/seo-smoke-test.sh`. No deployment was performed during this change.

**Follow-up:** After the smoke test passes on the live site, start validation for "Excluded by noindex tag" in Search Console. Google should retain the 15 valid listing URLs and recategorize the two retired paths as redirects.

**Rollback:** Remove the two exact Nginx locations and the matching smoke-test entry, then run `sudo nginx -t` before reloading. This restores the empty noindex responses for the historical slug.

## 2026-07-21T20:51:30+02:00 - Keep frontend tests outside the production TypeScript project

**Context:** The full verification gate found that `tsconfig.app.json` excluded `.test.ts` and `.spec.ts` files but not their `.tsx` equivalents. As a result, an existing React analytics test was compiled as production application code and failed on its test-only Node imports, even though the frontend test suite itself passed.

**Decision:** Extend the existing exclusion policy to `.test.tsx` and `.spec.tsx`. Vitest remains responsible for compiling and running test files, while the application TypeScript project validates production source only.

**Trade-offs:** Production type checking no longer checks test files, which matches the existing intent for `.ts` tests. Test syntax and types continue to be checked by Vitest during the test gate.

**Verification:** The TypeScript build check failed before the change with missing `node:fs`, `node:path`, and `process` types from the test file. It passed after the exclusion patterns were made extension-complete. ESLint and all 60 frontend tests also passed.

**Rollback:** Remove the two `.tsx` exclusion patterns. This will restore the production type-check failure unless the test project is separately configured with Node types.

## 2026-07-21T21:00:12+02:00 - Redirect retired search-template placeholders exactly

**Context:** Search Console reports two Soft 404 examples, `/?s={search_term_string}` and `/?q={search_term_string}`, first crawled in February 2026. They are literal placeholders discovered from the retired `SearchAction` schema, not user searches. The schema has already been removed, but the historical URLs still return the valid homepage with HTTP 200. The same audit reviewed all 57 "Crawled - currently not indexed" examples: 25 are trailing-slash aliases covered by the generic redirect, one is a retired blog path with an exact redirect, seven are legacy contact-report queries now absent from internal links and canonicalized to `/contact`, and the remaining canonical content and listing pages are technically indexable. No additional indexing directive is justified for that group.

**Decision:** Add one Nginx request-URI condition that permanently redirects only the literal `s` and `q` placeholder forms, including percent-encoded braces, to the canonical homepage. Preserve every real homepage search query, including `?s=berlin` and `?q=hamburg`. Do not start Search Console validation until the rule is live and verified.

**Trade-offs:** Waiting for recrawl after schema removal would avoid a server rule but could leave the two historical URLs returning misleading 200 responses indefinitely. A 410 would describe the synthetic URLs accurately but would discard their direct relationship to the homepage. The narrow 301 resolves the historical crawl state while avoiding a broad query-string redirect.

**Verification:** TDD RED failed because the placeholder redirect and deployment checks were absent. GREEN verifies that the configured regular expression matches only the literal and encoded placeholder forms, rejects real searches, extra parameters, and non-homepage paths, and that the smoke test checks both redirects plus two valid query passthroughs. All 25 API tests and 60 frontend tests pass. ESLint, TypeScript, and shell syntax checks are clean. A local Nginx binary is unavailable, so production syntax validation remains a mandatory rollout gate.

**Production rollout:** Apply the Nginx configuration, run `sudo nginx -t`, and reload only after syntax validation succeeds. Run `web-app/scripts/seo-smoke-test.sh` against the live site. No deployment was performed during this change.

**Follow-up:** After the live smoke test passes, start Search Console validation for Soft 404. Do not validate "Crawled - currently not indexed" as a fixed technical defect; monitor its valid canonical pages through normal recrawling and content performance instead.

**Rollback:** Remove the placeholder-only `if` block from `web-app/nginx_site.conf` and the corresponding smoke-test arrays and loop, then run `sudo nginx -t` before reloading. The two synthetic URLs will return the homepage with HTTP 200 again.

## 2026-07-21T21:07:23+02:00 - Do not validate intentional redirects as fixed pages

**Context:** Search Console marks the 69-URL "Page with redirect" group as failed validation. The validation ran from 21 June to 1 July 2026 and failed on only `/blog/pet-insurance-germany-2025` and `/blog/pet-friendly-apartments-germany-2025`. Both URLs are intentionally retired and permanently redirect to their evergreen replacements, so remaining in the redirect category is correct behavior rather than a defect.

**Decision:** Do not restart validation for "Page with redirect." Treat this Search Console category as informational for intentional migrations. Continue testing redirect correctness directly: one permanent redirect, a valid final destination, no retired URL in the sitemap, and no current internal link to the retired form.

**Evidence:** All 69 Search Console examples were reviewed. Live HTTP checks show that 45 canonical-looking pages return 200, all 18 contact and query examples return 200, and four retired aliases return one 301 to a destination that returns 200. Two recently retired aliases, `/blog/emergency-vet-berlin-english` and `/vets/berlin/friedrichshain-/-others`, still return 200 on the live site because their exact redirect rules are present only in the current undeployed project changes. They are already covered by the redirect contract and deployment smoke test.

**Trade-offs:** Search Console will continue counting intentional redirects as excluded pages, which is expected and harmless. Restarting validation would create another failure because Google interprets "fixed" as the source URL no longer redirecting. Removing the redirects merely to satisfy the report would revive duplicate or malformed URLs and lose the intended canonical consolidation.

**Follow-up:** After the existing Nginx changes are eventually rolled out, run `web-app/scripts/seo-smoke-test.sh` and monitor the redirect count for unexpected growth. Investigate only new URLs, redirect chains, loops, broken destinations, or canonical URLs that redirect unexpectedly.

**Rollback:** This entry records an operational interpretation and makes no production change. If Google changes the validation semantics, reassess against its current documentation before starting a new validation.

## 2026-07-21T21:11:54+02:00 - Let the clean redirect-error validation finish

**Context:** Search Console retains three "Redirect error" examples last crawled on 11 April 2026: the retired `/blog/eu-pet-passport-germany-2025` URL and the canonical `/vets/frankfurt` and `/vets/hamburg` pages. Validation started on 21 July and currently shows all three pending with zero failures. The examples predate the 21 June Nginx canonical-path correction that stopped no-trailing-slash pages from being redirected through their prerendered directories.

**Decision:** Make no additional code or Search Console changes while the active validation runs. The correct current contract is one direct permanent redirect from the retired passport URL and no redirect for either canonical city URL.

**Evidence:** Live Googlebot-style requests show the retired passport URL reaches its evergreen replacement in exactly one redirect and finishes with 200. Frankfurt and Hamburg both return 200 with zero redirects. The sitemap contains only the evergreen passport URL plus both canonical city URLs. Current internal links use the evergreen passport path, and exact Nginx rules cover both trailing variants of its retired path.

**Trade-offs:** Search Console may continue showing the stale error until Google recrawls all three URLs. Forcing another validation or changing already-correct routes would not accelerate that crawl and could reintroduce the canonicalization regression.

**Follow-up:** Allow the current validation to finish. Reopen this issue only if Search Console records a new failed sample or a live smoke test finds a loop, chain longer than one hop, broken destination, or redirect on a canonical city URL.

**Rollback:** This decision adds documentation only and changes no runtime behavior. If a live regression appears, use the SEO smoke test and Nginx access logs to isolate the exact request before modifying the canonical-path rule.

## 2026-07-21T21:22:55+02:00 - Require route-specific metadata before prerender capture

**Context:** Search Console lists 84 "Alternative page with proper canonical tag" examples: 77 historical contact query URLs canonicalized to `/contact` and seven trailing-slash location aliases. Live redirect checks show all seven aliases now reach their no-slash canonical in one hop, while contact queries remain functional and correctly canonicalize to `/contact`. During raw HTML verification, canonical location and blog URLs such as `/vets/berlin/tempelhof` and `/blog/eu-pet-passport-germany` were found serving the homepage title and canonical before JavaScript rendering. The same defect was reproduced in the existing local `dist` output.

**Root cause:** The prerender readiness check accepted any Helmet-managed canonical. After the homepage was rendered into the fallback `index.html`, later lazy routes immediately satisfied that check with the stale homepage canonical and could be captured before their route component updated the head.

**Decision:** Calculate the expected canonical for every prerender route and wait until Helmet emits that exact URL. The noindexed `/404` route, which intentionally has no canonical, waits for its route-specific title instead. Fail the prerender command when any route fails or the rendered count is incomplete. Support an explicit `PRERENDER_DIST_DIR` so CI and audit verification can generate into an isolated directory without overwriting an existing build.

**Trade-offs:** Prerendering waits for the correct lazy route instead of using a short generic readiness signal, so builds take longer but become deterministic. A route with missing or incorrect canonical metadata now fails the build rather than silently publishing homepage metadata or missing output.

**Verification:** TDD RED first failed because the route-readiness module did not exist, then failed because the isolated output resolver was absent. GREEN covers root, location, blog, and no-canonical 404 expectations plus incomplete-run rejection and isolated output selection. An isolated production build prerendered all 230 routes successfully. A post-render audit found zero canonical mismatches and zero non-homepage fallback titles. The full gates pass: 25 API tests, 63 frontend tests across 14 files, ESLint, TypeScript, Node syntax, shell syntax, and `git diff --check`. The 12 MB temporary build was moved to macOS Trash after verification and can be recovered there until Trash is emptied.

**Search Console handling:** Leave the active validation unchanged while Google recrawls. The 77 contact alternatives are legitimate legacy URLs and no longer originate from crawler-facing report links. The seven trailing aliases are now redirects and should leave the alternative category after recrawl. Do not redirect all contact queries because that would break supported legacy prefilled forms.

**Production rollout:** Deployment remains out of scope. When the normal deployment process eventually runs, the postbuild prerender must complete all routes and the generated HTML audit should confirm representative city, district, blog, and contact canonicals before release.

**Rollback:** Revert `scripts/prerender-readiness.js`, its test, and the exact-canonical integration in `scripts/prerender.js`. This restores timing-based prerendering and is not recommended because it can silently publish homepage metadata on non-homepage routes.

## 2026-07-21T21:35:24+02:00 - Measure prerender metadata before rewriting strong landing pages

**Context:** The Search Console 28-day baseline is 28 clicks, 2,741 impressions, 1.0% CTR, and average position 15.3. Mobile produced 19 clicks from 972 impressions at 2.0% CTR; desktop produced 9 clicks from 1,761 impressions at 0.5% CTR. Germany is the main market with 1,183 impressions and 13 clicks, while the United States contributes 584 impressions and 4 clicks, consistent with people researching a move before arriving.

**Evidence:** The strongest zero-click query is `24hr vet near me` with 87 German impressions at position 6.5, all landing on the Hamburg emergency guide. The guide already uses a 24-hour Hamburg emergency title, description, H1, and detailed clinic content, but its live raw HTML serves the homepage title and canonical. Pet-friendly Berlin apartment variants contribute about 80 recent impressions at positions 17 to 23, and the target article already names Berlin in its title, description, H1, and FAQ while its live raw head also contains homepage metadata. Other page-one pages with low CTR, including tick prevention, breed restrictions, and cat microchipping, share the same prerender failure pattern.

**Decision:** Do not rewrite these already aligned titles or content until the route-specific prerender correction is released and recrawled. Treat correct raw metadata as the primary CTR experiment. Preserve the current content so the effect can be measured without a simultaneous copy change.

**Trade-offs:** Waiting delays speculative snippet experiments, but avoids weakening pages whose visible content already matches demand. It also prevents attributing any CTR movement to the wrong change. The homepage remains a separate future optimization candidate at 444 impressions, 1.6% CTR, and position 12.3.

**Follow-up:** After the normal release and Google recrawl, compare a fresh 28-day period against this baseline. Prioritize title or description experiments only for pages that still have at least 50 impressions, average position 12 or better, and below 1% CTR with verified route-specific raw metadata.

**Rollback:** This entry records a measurement strategy and changes no runtime behavior. If query intent or the page content changes materially, establish a new baseline before testing copy.

## 2026-07-21T22:00:10+02:00 - Remove the mobile homepage's avoidable performance costs

**Context:** Search Console has insufficient Chrome UX Report field data for both mobile and desktop, so the audit used a PageSpeed Insights mobile lab run as its baseline. The live homepage scored 59 for Performance with FCP at 4.6 seconds, LCP at 8.2 seconds, TBT at 200 milliseconds, and CLS at 0. The largest concrete findings were a 343 KiB square JPEG served as `/logo.png` at roughly 112 pixels, a Google Fonts stylesheet discovered serially through a CSS `@import`, and 270 KiB of estimated unused JavaScript. The unused-JavaScript detail attributed about 185 KiB to Google Maps, 65 KiB to Analytics, and 20 KiB to first-party code. The map was hidden on mobile with CSS but its provider still loaded the full Maps SDK.

**Decision:** Keep the original logo for Open Graph and structured-data references, but use a 256 by 256 WebP asset with explicit dimensions for visible logo placements. Move the Google Fonts stylesheet from the CSS `@import` to the document head with preconnect hints so discovery occurs in parallel. On mobile, do not load the Maps provider, its local chunks, or the external SDK during initial page load. Replace location autocomplete with an accessible activation control that loads the feature on demand. Continue loading the map immediately on desktop where it is visible. Remove interactive Maps preload hints from prerendered HTML. Leave Analytics behavior unchanged because delaying it would alter consent-mode measurement and requires a separate product decision.

**Trade-offs:** The first mobile tap on location search now initiates the Maps download before the autocomplete becomes available. This adds a small interaction delay for visitors who use that optional feature, while removing the much larger third-party cost for every mobile visitor who does not. Desktop behavior and all city filters remain unchanged. Retaining Google-hosted fonts preserves the current visual design but does not achieve the maximum savings possible from system fonts or self-hosting.

**Verification:** TDD RED confirmed the missing optimized logo component, serial font import, unconditional mobile Maps mounting, and unwanted interactive preload hints. GREEN covers mobile and desktop activation behavior, visible-logo attributes, font discovery, and prerender filtering. An isolated production build completed and all 230 routes prerendered successfully. A 390 by 844 browser run recorded zero Maps-related local or external requests before activation; after activation it loaded the provider, vendor, autocomplete, and external API as intended, without loading the hidden desktop map component. The generated homepage contains the 2,194-byte 256 by 256 WebP, the font preconnects, and no interactive Maps preload. Full gates pass with 25 API tests and 71 frontend tests, plus ESLint, TypeScript, Node syntax, and production build checks.

**Production rollout:** No deployment was performed. After the normal release, rerun PageSpeed Insights on the live homepage and compare mobile FCP, LCP, transferred image bytes, and unused JavaScript against this baseline. Field Core Web Vitals will remain unavailable until Google has enough real-user samples.

**Rollback:** Restore the direct `/logo.png` image tags, remove `BrandLogo` and `logo-256.webp`, restore the Google Fonts CSS `@import`, and remove the head font links. Restore the unconditional `APIProvider` wrapper in `Home.tsx`, the direct `PlaceAutocomplete` render in `VetFilters.tsx`, and the previous prerender preload filter. This reintroduces the measured mobile costs but restores the exact prior loading sequence.

## 2026-07-21T22:11:43+02:00 - Correct the homepage accessibility audit findings

**Context:** The same mobile PageSpeed run scored the live homepage at 93 for Accessibility. Its detailed audit identified three problems: no main landmark, repeated `Visit Website` link names pointing to different practices, and insufficient foreground/background contrast. The contrast failures covered the orange brand wordmark, small filter labels and inactive city buttons, result and pagination metadata, district badges, card addresses and English-signal text, mobile navigation labels, and the cookie consent accept button.

**Decision:** Mark the directory column as the page's single `<main>` landmark. Give every practice website link an accessible name containing the practice name while keeping the visible `Visit Website` label. Preserve the established palette but use the existing dark `accent-ink` token whenever orange is rendered as text or as a button background, increase small green text from 40 or 60 percent opacity to accessible 70 or 80 percent variants, use gray 600 for verification dates, and render the mobile navigation labels at full cream opacity.

**Trade-offs:** Some orange text and buttons become a darker rust color, and secondary labels become slightly more prominent. This is a deliberate visual change required for readable contrast. The visible wording of repeated practice links remains compact, while screen readers receive a longer practice-specific purpose.

**Verification:** TDD RED reproduced all three audit failures through missing landmark, ambiguous link-name, and low-contrast class assertions. GREEN passes the targeted component tests. Calculated contrast ratios for the replacement combinations range from 4.61:1 to 7.56:1. An isolated production build rendered a browser accessibility tree with one main landmark and unique website-link names for every visible practice. All 230 routes prerendered successfully. Full gates pass with 25 API tests and 77 frontend tests across 21 files, plus ESLint, TypeScript, Node syntax, production build, and `git diff --check` validation.

**Production rollout:** No deployment was performed. After the normal release, rerun PageSpeed Insights against the live homepage to confirm the Accessibility score and verify that no new contrast failures are reported from the updated mobile location-search activation state.

**Rollback:** Change the homepage `<main>` back to its former `<div>`, remove the practice-specific website `aria-label`, restore the prior opacity and accent utility classes in the homepage, filters, cards, pagination, mobile navigation, and cookie consent components, and remove the new accessibility tests. This restores the exact previous presentation but also restores the verified audit failures.

## 2026-07-21T22:58:27+02:00 - Make directory interactions keyboard and dialog accessible

**Context:** The interaction audit found that the report overlay had no dialog semantics, initial focus, focus trap, Escape handling, background isolation, or focus restoration. The More Cities popup did not expose its state or option relationship and had no arrow-key navigation. Practice cards selected the directory map only through a pointer click, icon-only map and report controls were ambiguous or undersized, mobile navigation targets were undersized, and the application had no consistent high-visibility keyboard focus treatment.

**Decision:** Extract the report flow into a portaled modal dialog with a practice-specific accessible name, initial Close focus, Tab containment, Escape dismissal, background `inert` and `aria-hidden` isolation, scroll locking, and return focus. Treat More Cities as a listbox popup with expanded state, option roles, arrow, Home, End, Tab, and Escape behavior. Add a named explicit directory-map selection button on desktop while retaining card pointer selection as an enhancement. Give external map and report controls practice-specific names and 44 pixel minimum targets, extend that target size to mobile navigation, and apply a dual-ring `:focus-visible` indicator across native and custom interactive elements.

**Trade-offs:** The directory card gains one explicit desktop map action, and keyboard focus is visually stronger than the previous design. The modal manages body and application-root state while mounted, so its cleanup restores every prior value rather than assuming defaults. A native `dialog` element was considered, but the portaled ARIA dialog preserved the existing visual structure and routing links with less unrelated change.

**Verification:** TDD RED reproduced the missing dialog contract, focus containment and restoration, popup keyboard behavior, accessible control names, minimum targets, and focus styling. GREEN passes 82 frontend tests across 24 files and 25 API tests. TypeScript, ESLint, Node syntax, and `git diff --check` are clean. Browser inspection confirmed one named modal dialog, initial Close focus, `aria-modal`, locked scrolling, an inert and hidden application root, a named listbox with 29 options, and restored semantic control names. An isolated production build completed and all 230 routes prerendered successfully with 230 route index files.

**Production rollout:** No deployment was performed. After the normal release, repeat keyboard-only checks at 390 pixel and desktop widths, then rerun the live accessibility audit to confirm focus order, target sizing, and dialog behavior in the deployed bundle.

**Rollback:** Restore the inline report overlay in `Home.tsx`, remove `ReportIssueDialog` and its tests, restore the prior More Cities click-only implementation, remove the explicit directory-map button and practice-specific icon labels, revert the mobile target classes and global focus rule, and restore the former `VetCard` callback signature. This restores the previous presentation but also restores the verified keyboard and modal barriers.

## 2026-07-21T23:07:27+02:00 - Announce and focus public form failure states

**Context:** Browser and source audits found that failed Contact submissions disabled the focused Submit button, moved focus to the document body, and rendered an unannounced error. Successful Contact submissions replaced the form without a status announcement or focus target. Practice confirmations repeated the same focus loss and exposed neither alert nor status semantics, while their repeated button names omitted the practice name. Location search had no programmatic input label, used blocking browser alerts for geolocation failures, and provided undersized icon controls. The cookie notice was visible but had no named landmark. Native Contact field validation already focused the first invalid control correctly and did not need replacement.

**Decision:** Preserve native field validation and add focused result containers for Contact API errors and successful completion. Keep async submit controls in the focus order with `aria-disabled` and guard duplicate requests in their handlers. Give every confirmation action a practice-specific name, keep focus stable while it submits or fails, announce failure as an alert, and focus a polite status after success. Label both location-search states, replace blocking alerts with inline alert text, and give Clear and GPS controls explicit names and 44 pixel targets. Expose the cookie notice as a region named by its heading.

**Trade-offs:** Programmatically focusing result messages adds a deliberate focus move after the server resolves, which is appropriate because the result is the next required information. `aria-disabled` controls remain technically clickable, so event handlers must enforce the disabled state; both Contact and confirmation handlers now do so. Inline location errors take a small amount of vertical space but preserve context and remain available for review, unlike transient blocking alerts.

**Verification:** TDD RED produced seven failures for the missing result roles, focus behavior, practice-specific names, location label and error, target sizes, and cookie region. GREEN passes 86 frontend tests across 26 files and 25 API tests. TypeScript and ESLint pass. Browser interaction confirmed that a Contact network failure focuses its alert and that a confirmation failure remains focused on a uniquely named retry control while exposing an alert. An isolated production build completed and all 230 routes prerendered successfully with 230 route index files.

**Production rollout:** No deployment was performed. After the normal release, verify one failed and one successful Contact request with a screen reader, reject geolocation permission once to confirm the inline error, and confirm that repeated practice actions are announced with distinct names.

**Rollback:** Remove the Contact result ref, roles, focus effect, busy state, and `aria-disabled` guard; restore the disabled confirmation and Contact controls; remove confirmation result semantics and practice-specific names; restore location `alert()` calls and the previous icon sizes; and remove the cookie region attributes and new tests. This restores the prior interactions and their verified focus and announcement failures.

## 2026-07-21T23:17:32+02:00 - Reject unreachable production components

**Context:** A placeholder-behavior audit found `EmailCourseSignup.tsx`, which simulated a successful subscription after a timeout without contacting any service. Dependency tracing showed that it had no import, route, or render site, so no visitor could reach it. The same trace found `VetSchema.tsx`, an unused structured-data component that duplicated the active schema utilities and expected an obsolete vet data shape. Keeping either file created a risk that future work could accidentally expose deceptive behavior or reuse incompatible schema code.

**Decision:** Delete both unreachable components rather than integrate or repair features that the product does not expose. Add a production reachability test that starts at `src/main.tsx`, follows static and dynamic local imports, and fails when any non-test component under `src/components` is outside the application graph.

**Trade-offs:** The reachability guard assumes production components belong in the entry-point graph. Intentionally dormant components will now require an explicit architectural decision instead of silently remaining in the source tree. A real email course can still be built later, but it must start with a provider, consent requirements, failure handling, and a user-visible product decision rather than the deleted simulation.

**Verification:** TDD RED identified exactly `components/EmailCourseSignup.tsx` and `components/VetSchema.tsx`. GREEN passes after deleting those two files. The full gates pass with 87 frontend tests across 27 files, 25 API tests, TypeScript, ESLint, and `git diff --check`. Searches find no remaining fake-success markers or references to either component. An isolated production build completed and all 230 routes prerendered successfully with 230 route index files.

**Production rollout:** No deployment was performed. The deleted components were unreachable, so release behavior should remain unchanged. If an email signup becomes a real product requirement, define its provider, lawful consent copy, double-opt-in behavior, API contract, analytics event, and failure states before implementation.

**Rollback:** Restore `web-app/src/components/EmailCourseSignup.tsx` and `web-app/src/components/VetSchema.tsx` from version control and remove `sourceReachability.test.ts`. The files are recoverable from repository history, but restoring the fake signup without a real service is not recommended.

## 2026-07-21T23:26:21+02:00 - Extend reachability checks to modules and assets

**Context:** After the component cleanup, the same application-graph audit was expanded to all production TypeScript modules and source assets. It found one unreachable utility, `utils/geojson.ts`, which had not been imported since its initial map implementation and duplicated the map's current direct marker conversion. Asset tracing found the original React and Vite scaffold SVGs. `public/vite.svg` was copied into every build despite having no reference. Seven unreferenced JSON files under `src/data` were reviewed separately and contain historical verification, removal, and URL-audit evidence rather than application code.

**Decision:** Delete the unreachable GeoJSON utility and both default scaffold SVGs. Expand the reachability test to reject any non-test TypeScript module or source asset that cannot be reached from `src/main.tsx`, including dynamically imported routes. Add a specific guard against shipping the default public Vite asset. Preserve the historical vet datasets because they provide operational provenance and are not included in the production bundle.

**Trade-offs:** The application graph is now intentionally closed, so future standalone TypeScript modules must either become a documented operational entry point outside `src` or be integrated before they are retained. Historical audit JSON remains in `src/data`, which is not ideal organization, but moving or deleting it without a retention policy would risk losing useful sourcing evidence. Production-output verification confirms those files are not exposed.

**Verification:** The expanded module test failed first on `utils/geojson.ts`; after deletion it passed. The new asset tests failed first on `assets/react.svg` and `public/vite.svg`; after deletion all three reachability checks passed. Full gates pass with 89 frontend tests across 27 files, 25 API tests, TypeScript, ESLint, and `git diff --check`. An isolated build contains neither scaffold SVG nor any preserved audit dataset. All 230 routes prerendered successfully with 230 route index files.

**Production rollout:** No deployment was performed. The deleted files were unreachable or unreferenced, so runtime behavior is unchanged. The normal release should simply omit the previously copied `vite.svg` file.

**Rollback:** Restore `web-app/src/utils/geojson.ts`, `web-app/src/assets/react.svg`, and `web-app/public/vite.svg` from version control, then narrow or remove the corresponding reachability assertions. All three files remain recoverable from repository history.

## 2026-07-21T23:33:19+02:00 - Retire unsafe legacy web-app maintenance scripts

**Context:** The maintenance-script security audit mapped every executable under `web-app/scripts`. Eight files were obsolete one-off utilities outside the package scripts and build graph. Three depended on an old `C:\Users\...` workspace and missing CSVs. Four could directly overwrite `src/data/vets.json` or the retired internal CSV without a dry-run, backup, atomic replacement, schema validation, or rollback. `maintenance.js` was especially misleading: it used random numbers and mock OSM output, then reported 99 percent database integrity as though it had performed a real check. The web-app README instructed operators to run that fake command monthly.

**Decision:** Delete the eight superseded scripts: `audit_frankfurt.py`, `audit_urls.py`, `cleanup-vets.js`, `cleanup_vets_v2.py`, `fix_db.py`, `geocode.js`, `maintenance.js`, and `sync_vets_data.py`. Replace the README's fake maintenance instructions and outdated architecture claims with a clear operational warning that dataset changes require a reviewed, recoverable workflow. Add a script-safety test that rejects the retired filenames, developer-specific Windows user paths, and simulated maintenance claims within executable web-app scripts.

**Threat model:** The primary actor is a well-intentioned operator following stale documentation. The attack-equivalent path is accidental tampering: run an apparently routine command, silently rewrite the canonical dataset using stale heuristics or missing inputs, and accept fabricated health output. Impact is high because every public listing and generated route derives from `vets.json`; likelihood was medium because the README explicitly recommended the command. Removing the execution path is safer than retrofitting ambiguous historical migration logic.

**Trade-offs:** The deleted scripts can no longer be used as informal examples, but version control preserves them if historical logic must be inspected. Repository-root maintenance scripts remain a separate audit scope and are not implicitly approved by this decision. Real link-health monitoring is still absent; the change removes a false claim rather than pretending to replace it.

**Verification:** TDD RED first identified all eight retired files plus four path or simulation violations. After excluding the test fixture itself, the same intended failures remained. GREEN passes after deletion and documentation correction. Full gates pass with 91 frontend tests across 28 files, 25 API tests, TypeScript, ESLint, JavaScript syntax checks, shell syntax validation, and `git diff --check`. An isolated production build completed and all 230 routes prerendered successfully with 230 route index files.

**Production rollout:** No deployment was performed. The scripts were outside the runtime and build graph, so public behavior is unchanged. Do not substitute an unreviewed repository-root script for any removed command.

**Rollback:** Restore the eight files and the former web-app README from version control, then remove `scripts/script-safety.test.js`. All deleted files are recoverable from repository history. Restoring `maintenance.js` or its README instruction is not recommended because its results were fabricated.

## 2026-07-21T23:42:56+02:00 - Restrict repository maintenance to the reviewed confirmation sweep

**Context:** The repository-root maintenance audit found 18 historical one-off Python scripts with no current CI, application, package, or operational call sites. These scripts could overwrite the canonical vet JSON, internal CSV data, generated files, or a local SQLite table without a required dry run, backup, atomic replacement, schema validation, or rollback. Several embedded developer-specific Windows paths, accepted a Google API key through a process-visible command argument, or issued external geocoding requests without a timeout. The root README still directed operators to run `cleanup_vets.py` against the canonical dataset.

**Decision:** Retire the 18 unreferenced mutators and retain only `sweep_confirmations.py`, which has a dry-run mode, explicit subprocess timeouts, `shell=False`, unknown-ID safeguards, and behavioral tests. Replace the unsafe README cleanup command with a dry-run-first confirmation workflow and a maintenance-test command. Add a repository guard that permits only reviewed production maintenance scripts and rejects developer-specific paths in supported workflows.

**Threat model:** The main threat is accidental or compromised-operator tampering with the canonical directory dataset. Missing backups and audit records weaken repudiation controls, command-line API keys risk information disclosure, and unbounded external requests create denial-of-service and cost exposure. Because the obsolete utilities were undocumented migrations with no active callers, removing their executable surface is lower risk than retrofitting undefined historical behavior.

**Trade-offs:** Historical repair logic is no longer directly executable from the working tree, but every retired script remains recoverable from Git. The supported confirmation sweep still deserves a separate atomic-write and malformed-log-record review; retaining it here does not approve every implementation detail. Ingestion workflows are outside this focused maintenance cleanup.

**Verification:** TDD RED first failed with all 18 unsupported production scripts present. GREEN passes all 6 maintenance tests after retirement and documentation correction. Repository-wide reference search finds no hidden caller for the deleted files. Full gates pass with 91 frontend tests across 28 files, 25 API tests, TypeScript, ESLint, Python and JavaScript syntax checks, and `git diff --check`. An isolated production build completed and all 230 routes prerendered successfully. Its temporary build was moved to Trash and the preview port closed.

**Production rollout:** No deployment was performed. The retired scripts are outside the runtime and build graph, so public behavior is unchanged.

**Rollback:** Restore the deleted `scripts/maintenance` files and the former root README from version control, then remove `test_script_safety.py`. Restoring the unsafe cleanup instruction or running a retired mutator against canonical data is not recommended.

## 2026-07-21T23:59:22+02:00 - Make the confirmation sweep fail closed and recoverable

**Context:** The retained confirmation sweep crosses two trust boundaries: an append-only JSONL log fetched over SSH and the canonical `vets.json` dataset used to generate the public directory. It parsed remote records permissively, read the entire remote log into memory, relied on an `assert` for CRLF validation, overwrote the canonical file directly, deleted malformed records during a successful trim, and reported a remote trim failure as a successful process exit. An interrupted local write could corrupt the dataset, while a far-future date could permanently poison a practice's `last_scanned` value.

**Decision:** Validate the entire remote batch before reading local data and reject malformed JSON, non-object records, missing or oversized vet IDs, invalid or future dates, oversized lines, and batches beyond 1,000 records. Limit the SSH read to 1,001 lines so overflow can be detected without loading the full log. Replace assertion-based line-ending checks with explicit runtime validation. Stage the original and updated datasets in the target directory, flush them to disk, atomically rotate the original to `vets.json.bak`, atomically replace the canonical file, preserve its permissions, and ignore the generated backup in Git. Treat remote trim failure as an incomplete sweep and avoid rewriting an idempotent replay so the pre-change backup remains useful.

**Threat model:** A compromised remote log or careless operator can attempt tampering through malformed structures, future timestamps, or resource-exhausting payloads. Direct writes create denial-of-service and integrity risks if interrupted. Silent trim failure weakens repudiation because the operator cannot distinguish a completed acknowledgment from a partial transaction. The implemented controls bound input, fail before mutation, keep unacknowledged records remote, preserve local rollback data, and return a failing status for incomplete acknowledgment.

**Trade-offs:** One malformed or unknown record can intentionally block remote-log trimming until a human reviews it. This favors data preservation over unattended progress. The backup is rotating rather than historical, so Git remains the durable history after a successful reviewed change. The local commit and remote trim are not a distributed transaction; idempotent replay and nonzero trim failure are the focused mitigation without redesigning the VPS queue.

**Verification:** TDD RED reproduced 17 failures across untrusted-record parsing, batch and line bounds, explicit CRLF validation, atomic replacement, backup and permission preservation, temporary-file cleanup, idempotent replay, backup tracking, and remote trim failure. GREEN passes all 21 maintenance tests. Full gates pass with 91 frontend tests across 28 files, 25 API tests, TypeScript, ESLint, Python and JavaScript syntax checks, shell syntax validation, and `git diff --check`. An isolated production build completed and all 230 routes prerendered successfully. Its temporary output and generated test caches were moved to Trash, and the preview port closed.

**Production rollout:** No deployment or live SSH execution was performed. Before the next real sweep, run the maintenance suite and `--dry-run`, inspect any invalid or unknown line numbers, and preserve the reported backup until the resulting dataset diff is accepted.

**Rollback:** Restore `sweep_confirmations.py`, `test_sweep_confirmations.py`, `test_script_safety.py`, `.gitignore`, and the README from version control. If a real sweep must be rolled back before committing, replace `web-app/src/data/vets.json` with the adjacent `vets.json.bak` and rerun the maintenance tests before any remote log is trimmed.

## 2026-07-22T00:08:19+02:00 - Validate confirmation IDs before producer side effects

**Context:** The public `/api/confirm-vet` endpoint required only a practice name. A missing or non-string `vetId` was sanitized to an empty string, an oversized ID was silently truncated, and malformed identifiers could be transformed into a different value before being appended to the confirmation JSONL log. The hardened maintenance sweep correctly rejects those records, but one invalid public submission could therefore block the entire batch until manual repair.

**Decision:** Require `vetId` to be a nonempty string, trim only surrounding whitespace, reject values beyond 100 characters instead of truncating them, and permit only ASCII letters, digits, dots, underscores, and hyphens. Apply this validation before JSONL logging or SMTP notification. The current dataset contains 250 nonempty IDs, all at most 34 characters and compatible with the selected syntax, and the frontend posts the selected practice's stored ID.

**Threat model:** The primary actor is an unauthenticated malicious client or malformed frontend request. The attack path submits an empty, transformed, oversized, or control-character ID, causing queue tampering and maintenance denial of service. Strict raw-value validation closes that path and the existing endpoint and Nginx rate limits bound repeated attempts. A syntactically valid but nonexistent ID remains a medium spoofing risk because the API does not have a synchronized server-side allowlist; the sweep preserves such records for review rather than applying them.

**Trade-offs:** The API remains independent of the frontend dataset, avoiding duplicated allowlists and deployment synchronization failures. That independence means syntax validation cannot prove practice existence. Loading or generating an allowlist, signing practice identifiers, or adding a quarantine acknowledgment flow requires a separate architectural decision.

**Verification:** TDD RED reproduced 10 failures covering missing, non-string, oversized, whitespace, HTML-like, path-like, and control-character IDs plus endpoint side effects. GREEN passes all 15 focused confirmation tests and the complete suite of 35 API tests, 21 maintenance tests, and 91 frontend tests across 28 files. TypeScript, ESLint, Python and JavaScript syntax checks, shell syntax validation, and `git diff --check` pass. An isolated production build completed and all 230 routes prerendered successfully. Its temporary output and generated test caches were moved to Trash, and the preview port closed.

**Production rollout:** No deployment or live API request was performed. After the normal release, verify one valid confirmation and confirm that a missing or malformed `vetId` returns HTTP 400 without a JSONL append or email.

**Rollback:** Remove `MAX_VET_ID_LEN`, `VET_ID_REGEX`, and the raw `vetId` validation block from `api/main.py`, restore the former sanitized and truncated return value, and remove the new confirmation validation tests. This restores compatibility with malformed requests but also restores the verified queue-blocking path.

## 2026-07-22T00:18:37+02:00 - Restrict confirmations to an active practice ID manifest

**Context:** Syntax validation prevented malformed confirmation IDs but still accepted any well-formed value. An anonymous caller could submit an invented value such as `Ghost-99`, causing the maintenance sweep to preserve the unknown record and leave the remote batch untrimmed. The API and canonical frontend dataset are deployed from the same pulled repository, so a committed API-local manifest can provide existence validation without request-time access to frontend files.

**Decision:** Generate `api/valid_vet_ids.json` from canonical entries whose verification status is not `Permanently Closed`. Load it once at API startup as an immutable set and reject confirmation IDs not present in it before logging or email. Validate that the manifest is a nonempty, sorted, unique JSON array whose entries satisfy the established ID length and syntax contract. Fail API startup if the manifest is missing, unreadable, malformed, duplicated, unsorted, or contains an invalid entry. Add a synchronization test that compares all 248 manifest IDs with the canonical active dataset and therefore fails whenever dataset maintenance changes the allowlist without updating the API artifact.

**Threat model:** The primary actor is an unauthenticated bot submitting syntactically valid invented or closed practice IDs. The attack targets availability by creating an unprocessable queue head and targets integrity by associating evidence with a nonexistent record. Constant-time membership validation removes that path. Startup validation treats the committed manifest as a trust boundary and fails closed rather than silently bypassing authorization if its integrity is lost.

**Trade-offs:** The manifest duplicates active IDs and must change with the canonical dataset, but the synchronization test makes drift visible before release and keeps request handling independent of filesystem layout. Permanently closed practices are intentionally excluded. The allowlist proves that a practice exists; it does not prove that an anonymous confirmer visited the practice or reported truthfully. Rate limiting and human-review semantics remain necessary controls for that product-level risk.

**Verification:** TDD RED reproduced 9 failures covering invented and closed IDs, endpoint side effects, missing manifest data, malformed JSON, wrong structure, duplicates, invalid entries, and missing loader behavior. GREEN passes all 19 focused ID tests and the full suite of 44 API tests, 21 maintenance tests, and 91 frontend tests across 28 files. TypeScript, ESLint, Python and JavaScript syntax checks, shell syntax validation, and `git diff --check` pass. An isolated production build completed and all 230 routes prerendered successfully. Its temporary output and generated test caches were moved to Trash, and the preview port closed.

**Production rollout:** No deployment or live endpoint request was performed. Before any later release that changes `vets.json`, run the API suite and update `valid_vet_ids.json` until the synchronization test passes. After release, verify a current practice ID succeeds and an invented or permanently closed ID returns HTTP 400 without a JSONL append or email.

**Rollback:** Remove `VALID_VET_IDS_PATH`, `load_valid_vet_ids`, `VALID_VET_IDS`, and the membership check from `api/main.py`; delete `api/valid_vet_ids.json`; and remove the manifest and unknown-ID tests. This restores acceptance of well-formed invented IDs and the verified queue-blocking risk.

## 2026-07-22T00:28:35+02:00 - Preserve anonymous confirmations as pending evidence only

**Context:** The confirmation endpoint is intentionally anonymous. Even after strict active-ID validation, any caller could submit a real practice ID. The maintenance sweep treated one such submission as authoritative by adding it to public `verification.english_signals`, advancing `verification.last_scanned`, and setting `community_status` to `Verified`. Those fields drive directory filters, visible badges, listing evidence, city summaries, district SEO copy, and factual claims about expat owners being seen at a practice.

**Decision:** Transfer anonymous submissions into a separate `pending_community_confirmations` array containing only the submission date and fixed `site_button` source. Deduplicate by practice, date, and source. Preserve `community_status`, `verification.status`, `verification.last_scanned`, and `verification.english_signals` exactly. Validate existing pending state before mutation and stop before local writes or remote trimming if it is malformed. Update the API notification and public success message to request human review rather than promising an automatic refresh or recommending verification promotion.

**Threat model:** A malicious or mistaken anonymous visitor can legitimately name an active practice but cannot prove a visit or truthful English-language experience. Automatically converting that assertion into verification evidence enables spoofing and data tampering that propagates into public content and search claims. Separating pending evidence removes the privilege escalation from anonymous input to trusted publication while preserving a reviewable, idempotent record.

**Trade-offs:** Confirmations no longer improve public verification automatically, so a human must review pending entries and deliberately promote supported evidence. The pending date and source are included in the frontend dataset bundle even though no public component displays them; they contain no personal data. A separate private review store would reduce public metadata exposure but would require a multi-file transaction and operational review system outside this focused change.

**Verification:** TDD RED reproduced failures for automatic status promotion, `last_scanned` mutation, trusted-signal insertion, duplicate handling, malformed pending state, unsafe remote acknowledgment, promotional email wording, and misleading success copy. GREEN passes all 25 maintenance tests, 45 API tests, and 91 frontend tests across 28 files. TypeScript, ESLint, Python and JavaScript syntax checks, shell syntax validation, and `git diff --check` pass. An isolated production build completed and all 230 routes prerendered successfully. Its temporary output and generated test caches were moved to Trash, and the preview port closed.

**Production rollout:** No deployment, live SSH sweep, or live endpoint request was performed. After the normal release, submit one valid test confirmation, verify it enters pending review without changing public verification fields, then remove or adjudicate the test record before publication.

**Rollback:** Restore the former `apply_confirmations` promotion logic and API and component messages, remove `pending_community_confirmations` from the `Vet` type, and restore the prior tests. This also restores the verified path from anonymous input to authoritative public evidence and is not recommended.

## 2026-07-22T00:48:56+02:00 - Prioritize existing search demand and remove fallback metadata conflicts

**Context:** The linked Search Console report in GA4 showed that the current and legacy pet-friendly housing URLs generated 681 impressions but only 2 clicks over the last 28 days. The Hamburg emergency-vet URL variants generated 226 impressions and 2 clicks. Named apartment queries generated another 93 impressions with no clicks, including 71 impressions for Berlin-specific pet-friendly apartment variants. The original titles placed the strongest query terms late or exceeded practical snippet length. Isolated prerender verification then found a second root cause: every route retained the generic homepage description and Open Graph metadata from `index.html` alongside its Helmet metadata, leaving crawlers with conflicting route descriptions.

**Decision:** Put the observed query language first in the housing and Hamburg emergency title, description, and H1. Keep titles at 52 and 59 characters, respectively. Add contextual links from the housing city's district cards to the Berlin, Hamburg, and Frankfurt vet directories. Change `generateArticleSchema` so `dateModified` defaults to the stable publication date and accepts a separately verified modification date; do not derive freshness from the build clock. Record 22 July 2026 as the explicit modification date for the two substantively edited pages. Mark generic route-sensitive metadata in `index.html` as prerender fallback data and remove it only after Helmet has emitted route-specific metadata.

**Trade-offs:** Google can rewrite titles and descriptions, so improved CTR is a measured hypothesis rather than a guarantee. Year-bearing titles require a real annual review instead of an automatic text change. Pages that do not emit a route-specific social tag no longer inherit misleading homepage social metadata in prerendered HTML. Stable schema dates may look older than build-generated dates, but they accurately represent verified content changes and avoid false freshness signals.

**Verification:** TDD RED reproduced build-clock schema dates, the two weaker snippets, missing contextual city links, and duplicate prerender metadata. GREEN passes 96 frontend tests across 30 files, ESLint, TypeScript, JavaScript syntax checks, and whitespace validation with CRLF-aware Git settings. An isolated production build completed and all 230 routes prerendered. A complete scan of the 230 HTML files found no retained fallback metadata and no duplicate description or Open Graph title tags. Both target pages contain their expected titles and explicit `dateModified` value. Temporary build output was moved to Trash and preview port 4174 closed.

**Production rollout:** No deployment or external Google setting change was performed. After the normal release and recrawl, compare a complete 28-day window against the 681-impression housing and 226-impression Hamburg baselines. Evaluate clicks and CTR by canonical landing page, while accounting for legacy URL signal consolidation and ranking changes.

**Rollback:** Restore the previous target-page metadata and H1 text, remove the three contextual directory links, restore build-clock `dateModified`, remove the prerender fallback markers and cleanup step, and remove the associated tests. Restoring duplicate fallback metadata or fabricated build-date freshness is not recommended.

## 2026-07-22T01:04:16+02:00 - Improve two page-one zero-click article snippets

**Context:** The linked Search Console data showed `/blog/breed-restrictions-germany` with 67 impressions, no clicks, and an average position of 9.99 over the last 28 days. `/blog/cat-microchipping-germany` had 23 impressions, no clicks, and an average position of 6.87. Both pages therefore already had page-one visibility but their titles and descriptions did not directly answer the observed search intent. Source verification also found that the cat article's legal summary was outdated: Berlin has a citywide cat-protection ordinance and Hamburg's citywide ordinance took effect on 1 January 2026, while the federal framework permits geographically defined local rules rather than imposing one nationwide microchipping duty.

**Decision:** Lead each title, description, and H1 with the specific search question and keep the year tied to a verified July 2026 review. Set `dateModified` explicitly to `2026-07-22` while preserving the original publication dates. Add primary-source links for Berlin and Hamburg dog rules and for the federal, Berlin, and Hamburg cat rules. Replace the inaccurate cat state list with the federal local-ordinance model and current Berlin and Hamburg requirements. Add contextual paths to the Berlin, Hamburg, and Munich directory pages where relevant. Keep static metadata and schema values outside component render functions.

**Trade-offs:** Google can rewrite snippets, and both baselines have low click and impression counts, so any CTR lift must be evaluated over a complete post-release window. The breed article links to primary rules for Berlin and Hamburg but remains a practical overview rather than legal advice for every state; users are still directed to verify their exact location with the local Ordnungsamt. Year-bearing titles and legal summaries require a real review when rules change.

**Verification:** TDD RED reproduced both old snippets, missing explicit modification dates, missing official sources, missing contextual directory links, and the outdated nationwide cat-law framing. GREEN passes all 98 frontend tests across 30 files. ESLint, TypeScript, and CRLF-aware whitespace validation pass. An isolated production build completed and all 230 routes prerendered successfully. A scan of 229 content-route HTML files found exactly one description, Open Graph title, Open Graph description, and canonical link per route, no fallback markers, and the expected target titles, descriptions, and `dateModified` values. The intentionally minimal 404 page was excluded from the content-metadata requirement.

**Production rollout:** No deployment or external Google setting change was performed. After the normal release and recrawl, compare a complete 28-day window against the 67-impression breed and 23-impression cat baselines. Evaluate canonical-page clicks, CTR, and average position together because a ranking change can affect CTR independently of the snippet.

**Rollback:** Restore the former titles, descriptions, H1 text, and visible verification dates; remove the official-source and contextual directory links; restore the previous cat-law summary only if it has been independently revalidated; remove the explicit modification dates and the two focused tests. Reverting the corrected Berlin and Hamburg cat requirements is not recommended.

## 2026-07-22T12:38:22+02:00 - Correct and strengthen the Berlin emergency-vet landing page

**Context:** Search Console showed the retired `/blog/emergency-vet-berlin-english/` URL with 120 impressions, 1 click, 0.8 percent CTR, and an average position of 8.5 during 22 June through 19 July 2026. That page already redirects to the canonical `/guides/emergency-vets-berlin` guide, so improving the canonical destination is the appropriate way to consolidate and convert the existing page-one demand. Accuracy review found that the guide incorrectly labelled FU Berlin as a 24-hour clinic, published a wrong Bärenwiese phone number, omitted two other phone numbers and VetZentrum Berlin, included unsupported treatment price ranges, and told readers that several symptoms could wait until morning.

**Decision:** Lead the title, description, and H1 with the 24-hour Berlin emergency intent and retain the canonical guide URL. Replace the clinic cards with the five 24-hour small-animal providers currently listed by the Berlin Veterinary Chamber, using click-to-call numbers and visible source links. Remove FU Berlin from the 24-hour list because its official emergency page publishes separate walk-in and after-hours arrangements. Replace the page's symptom-specific waiting advice with professional telephone triage, and replace estimated treatment prices with the statutory €50 net emergency-service fee, €59.50 gross, and the two-to-four-times GOT rate. Record `2026-07-22` as the explicit modification date, show the source-check date to readers, and give the Berlin directory route a clear contextual call to action. Keep static metadata, schema, and clinic data outside the React render function.

**Trade-offs:** Google may rewrite the snippet, and a 120-impression baseline is too small to promise a CTR increase. Emergency availability, capacity, and telephone details can change, so the page tells readers to call first and links directly to the official list. The page no longer provides illustrative total treatment prices because diagnostics and treatment vary too widely for those ranges to be reliable. Year-bearing metadata now requires a genuine source review before it is advanced.

**Verification:** TDD RED first failed against the old title and page contract. GREEN passes the focused traffic test and all 99 frontend tests across 30 files. TypeScript, ESLint, CRLF-aware whitespace validation, and the new-content em-dash check pass. An isolated production build completed and all 230 routes prerendered successfully. A scan of 229 indexable content-route HTML files found no missing or duplicate titles or descriptions and confirmed the Berlin guide's exact title, description, canonical, H1, `dateModified`, and `/vets/berlin` link. Browser inspection at 390 pixels confirmed five clinic cards within the viewport, no horizontal overflow, and an in-bounds H1. No deployment was performed.

**Production rollout:** After the normal release and Google recrawl, compare a complete 28-day window against the 120-impression, 1-click, 0.8 percent CTR, position-8.5 baseline. Evaluate the canonical guide and retired URL together until Google has fully transferred the legacy signals. Recheck the Berlin Veterinary Chamber emergency list and clinic phone numbers during the same review.

**Rollback:** Restore the prior Berlin guide metadata and content from version control and remove the Berlin regression test. This would also restore the verified clinic, triage, and fee inaccuracies, so a safer rollback is to keep the corrected facts and revert only the search-copy experiment if performance declines.

## 2026-07-22T15:17:29+02:00 - Replace false Hamburg 24-hour clinic claims with the official duty service

**Context:** Search Console showed `24hr vet near me` with 87 impressions, no clicks, and an average position of 6.5 during 22 June through 19 July 2026. The Hamburg emergency guide received 82 of those impressions on its trailing-slash URL and 5 on its no-slash URL; both resolve to the existing canonical `/blog/emergency-vet-hamburg-english`. Source review found that the page's three clinics could not be represented as permanent 24/7 providers. Tierklinik Fuhlsbüttel publishes limited emergency consultations and directs after-hours callers to the Hamburg Veterinary Chamber. Tierklinik Lademannbogen publishes weekday appointment hours and telephone instructions for emergencies. The supposed Kleintierklinik im Mühlenfeld had no credible current Hamburg source. The page also contained symptom-specific advice to wait until morning, unsupported treatment-price ranges, and unverified transport claims.

**Decision:** Preserve the ranked canonical URL but lead the title, description, and H1 with the demonstrated 24-hour Hamburg intent. Replace the static clinic list with the Hamburg Veterinary Chamber's rotating duty-service workflow and make `040 434379` the primary click-to-call action. Publish the official duty periods, link the current two-week schedule, and explain that the assigned practice changes. Replace symptom-specific waiting advice with professional telephone triage, replace estimated treatment totals with the official €50 net emergency-service fee, €59.50 gross, and two-to-four-times GOT rate, and remove unsupported transport statements. Keep English call phrases and add a clear path to the regular Hamburg directory. Hoist static metadata, schema, warning signs, call details, phrases, and travel guidance outside the React render function.

**Trade-offs:** The page no longer offers a permanent clinic list because publishing an apparently convenient but stale list is unsafe. The central number and current schedule create one extra step before travel, but they route users to the practice actually on duty. The `24-Hour` title describes the search need and Hamburg's combined daytime and out-of-hours access path; the page explicitly distinguishes ordinary daytime practices from the official night, weekend, and holiday duty periods. Google may rewrite the snippet, and an 87-impression baseline is too small to promise a CTR increase.

**Verification:** TDD RED first failed against the old title and unsupported clinic contract. GREEN passes the focused traffic test and all 99 frontend tests across 30 files. TypeScript, ESLint, CRLF-aware whitespace validation, and the new-content em-dash check pass. An isolated production build completed and all 230 routes prerendered successfully. A scan of 229 indexable content-route HTML files found no missing or duplicate titles or descriptions and confirmed the Hamburg guide's exact title, description, canonical, H1, `dateModified`, duty phone, and `/vets/hamburg` link while finding none of the retired clinic claims. Browser inspection at 390 pixels confirmed no horizontal overflow, an in-bounds H1 and CTAs, and 48- to 50-pixel emergency action heights. No deployment was performed.

**Production rollout:** After the normal release and Google recrawl, compare a complete 28-day window against the query baseline of 87 impressions, no clicks, and position 6.5. Evaluate both slash variants together until Google consolidates the historical signals. Recheck the Veterinary Chamber's duty number, service periods, and fee guidance during the same review.

**Rollback:** Restore the previous Hamburg page and traffic test from version control. This would restore the false permanent-clinic claims and unsafe guidance, so the preferred rollback is limited to the title and description if the search-copy experiment performs worse while retaining the corrected duty workflow, triage, and fee facts.

## 2026-07-23T02:06:28+02:00 - Turn homepage impressions into clearer directory paths

**Context:** Search Console showed the homepage with 444 impressions, 7 clicks, 1.6 percent CTR, and an average position of 12.3 over the reviewed 28-day period. The page already ranked for the core directory topic, but its 62-character title used generic expat wording, its only H1 was visually hidden, and prominent crawlable links to the highest-demand city directories were absent. The introductory count also described every displayable record as community verified even though the dataset includes a small unverified subset.

**Decision:** Use a 50-character query-first title and a 143-character description centered on finding English-speaking vets and local practices. Make `Find an English-Speaking Vet in Germany` a visible H1. Derive the public trust count from records whose `community_status` is `Verified`, advise visitors to confirm English availability when booking, and link directly to the verification methodology. Add crawlable, 44-pixel city links for Berlin, Hamburg, Munich, Frankfurt, and Cologne between the filters and results. Hoist static metadata, verified counts, and city-link data outside the component so interactive filtering and map state do not recreate them.

**Trade-offs:** The extra H1 and city navigation increase the height of the fixed mobile header and first results area, but the directory remains scrollable and the paths expose high-value destinations without adding a separate landing-page redesign. Google can rewrite snippets, and position changes can affect CTR independently, so the copy change remains a measured hypothesis. The homepage still includes unverified listings when a visitor deliberately disables the verified-only filter, but the headline count now describes only verified records.

**Verification:** TDD RED reproduced the old title and failed the new metadata, H1, trust, and city-link contract. GREEN passes all 100 frontend tests across 30 files, TypeScript, ESLint run directly through Node, and whitespace validation. An isolated production build completed and all 230 routes prerendered successfully. A scan of 229 content pages found exactly one title, description, and canonical per route and confirmed the homepage metadata and internal links. A headless Chromium check at 390 pixels found no horizontal overflow, kept the H1 and all five city links in bounds, confirmed 44-pixel city touch targets, and reported no console errors. Temporary output was moved to Trash and preview ports 4174 and 4175 were closed. No deployment was performed.

**Production rollout:** After the normal release and recrawl, compare a complete 28-day window against the 444-impression, 7-click, 1.6 percent CTR, position-12.3 baseline. Review homepage clicks and CTR together with average position, and check whether the five city pages gain internal discovery impressions.

**Rollback:** Restore the previous homepage title, description, hidden H1, introduction, and removal of the five city links, then remove the focused homepage test. The accurate verified-only count and booking confirmation advice are trust improvements and should be retained if only the search-copy experiment is rolled back.

## 2026-07-23T02:19:20+02:00 - Replace unsupported Munich dog-transit advice with current MVV rules

**Context:** Search Console showed the retired `/blog/public-transport-with-dogs-munich-2025/` URL with 159 impressions, 4 clicks, 2.5 percent CTR, and an average position of 12.4 over the reviewed 28-day period. It already redirects to the canonical `/blog/public-transport-with-dogs-munich` route. The canonical guide used an overlong branded title and contained unsupported claims that large dogs are generally expected to wear muzzles, inspectors apply a special rush-hour rule, IsarCard has a unique dog benefit, and MVV Bergbus accepts dogs. It also hardcoded the Deutschlandticket price, described Munich as Germany's financial hub on the blog index, and omitted the MVV FLEX exception.

**Decision:** Preserve the canonical route and legacy redirects. Lead the 49-character title, description, and H1 with the demonstrated Munich dog-transit intent. Use MVV's current carriage page and 2026 joint-fare conditions as the local source of truth: one dog travels free with the passenger's valid MVV ticket or Deutschlandticket; each additional dog needs a child ticket unless carried in a basket or bag; dogs must be kept on a lead; a muzzle is required if the dog presents a risk; and dangerous dogs are excluded. Separate MVV FLEX because it generally does not accept dogs except guide dogs, assistance dogs, or dogs in suitable carriers. Explain that Deutschlandticket dog benefits are regional and use Deutsche Bahn's current rules for travel beyond MVV. Remove fixed prices and unsupported operator behavior. Add an explicit `2026-07-23` modification date, official source links, a Munich directory call to action, and corrected blog discovery copy. Hoist metadata, schemas, source URLs, FAQs, and navigation data outside the React component.

**Trade-offs:** The guide is shorter and less colorful because anecdotal claims and unverified service details were removed. It does not publish a child-ticket amount because fares and zones can change; readers are directed to current MVV information. Carrying a muzzle is presented as a practical precaution, not as a blanket official rule. Deutsche Bahn guidance does not replace the conditions of every regional operator, so the guide tells readers to check the specific connection outside MVV.

**Verification:** TDD RED reproduced the old title, metadata, unsupported advice, missing FLEX distinction, missing official sources, stale blog card, and missing modification date. GREEN passes all 102 frontend tests across 30 files, TypeScript, ESLint, whitespace validation, and the new-content em-dash check. An isolated production build completed and all 230 routes prerendered successfully. A scan of 229 content pages found exactly one title, description, and canonical per route and confirmed the Munich guide's metadata, canonical, H1, modification date, source links, and `/vets/munich` path while finding none of the retired claims. Headless Chromium at 390 pixels found no horizontal overflow, kept the H1 and article in bounds, contained the wide table in a horizontal scroller, confirmed a 48-pixel directory CTA, and reported no console errors. Temporary build output was moved to Trash and preview ports 4174 and 4175 were closed. No deployment was performed.

**Production rollout:** After the normal release and Google recrawl, compare a complete 28-day window against the 159-impression, 4-click, 2.5 percent CTR, position-12.4 baseline. Evaluate the canonical and legacy URL together until signals consolidate. Recheck the MVV carriage page, joint-fare conditions, and FLEX exception during the same review.

**Rollback:** Restore the previous Munich guide and blog discovery entry from version control and remove the Munich regression tests. That would restore unsupported and potentially misleading transit advice, so the preferred rollback is limited to the title and description if search performance declines while retaining the corrected rules and sources.

## 2026-07-23T11:39:55+02:00 - Rebuild the dog-food guide around verifiable selection criteria

**Context:** Search Console showed 116 impressions, 2 clicks, 1.7 percent CTR, and an average position of 9.9 for the retired `/blog/best-pet-food-germany-dinner-for-dogs/` URL during the reviewed 28-day period. The canonical `/blog/best-dog-food-germany` route received another 27 impressions, 1 click, 3.7 percent CTR, and an average position of 10. The legacy route already redirects to the canonical guide. Content review found an overlong title, a commercial recommendation dominating the search description, unsupported product and health claims, ingredient-order advice that conflicts with WSAVA's selection guidance, and unsafe simplification of raw diets and food transitions.

**Decision:** Preserve the canonical route and existing legacy redirects. Lead the title, description, and H1 with the demonstrated dog-food comparison intent. Base the guide on the EU distinction between `Alleinfuttermittel` and `Ergänzungsfuttermittel`, FEDIAF's current nutritional reference, and WSAVA's manufacturer and raw-diet guidance. Explain that dry, wet, and cooked foods can all be appropriate when complete and suitable, and that ingredient order or marketing terms do not establish nutritional quality. Add manufacturer quality-control questions, raw and homemade diet risks, veterinary guidance for medical diets, and an explicit `2026-07-23` modification date. Retain Zooplus and Dinner for Dogs links only in a separate commercial disclosure that states the site has not independently laboratory-tested, ranked, or nutritionally endorsed them. Update the blog discovery card to reflect the evidence-based scope. Hoist static metadata, schemas, sources, FAQs, and navigation data outside the React component.

**Trade-offs:** The article no longer provides a simple brand ranking or colorful promises about meat percentage, dental benefits, coat changes, or fresh-food outcomes because those claims were not substantiated. The guide requires readers to evaluate labels, manufacturer practices, and individual needs, which is less immediate but more defensible. FEDIAF is an industry federation, so its nutritional guidance is paired with EU law and WSAVA veterinary resources. Google can rewrite snippets, and the combined 143-impression baseline is small, so a CTR increase is a measured hypothesis rather than a promise.

**Verification:** TDD RED first reproduced the old metadata, unsupported claims, missing sources, commercial framing, stale blog card, and absent modification date. GREEN passes all 9 focused traffic tests and all 104 frontend tests across 30 files in the default concurrent run and in a serial confirmation run. Initial concurrent runs exposed a homepage test-ordering weakness: that test waited for Helmet's title and then read its description before waiting for the separate head update. The assertion now waits for both values and the default suite is green. TypeScript, ESLint, changed-file whitespace validation, and the new-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, and canonical per route and confirmed the dog-food guide's metadata, H1, schema date, official sources, affiliate labels, disclosure, and removal of the retired claims. Headless Chromium at 390 pixels found no horizontal overflow, kept the H1, article, sources, and commercial links in bounds, confirmed 48- and 50-pixel affiliate touch targets, and reported no console or page errors.

**Production rollout:** No deployment or external Google setting change is included. After the normal release and recrawl, compare a complete 28-day window against the combined 143-impression, 3-click, 2.1 percent CTR baseline. Evaluate the canonical and retired URL together until Google has consolidated their signals, and review CTR alongside average position.

**Rollback:** Restore the previous dog-food page and blog discovery entry from version control and remove the two dog-food regression tests. That would also restore unsupported nutrition and product claims, so the safer rollback is limited to the title and description if the search-copy experiment underperforms while retaining the corrected guidance, sources, and affiliate disclosure.

## 2026-07-23T12:19:24+02:00 - Rebuild the cat-food guide around complete diets and individual needs

**Context:** Search Console showed `/blog/best-cat-food-germany` with 51 impressions, 2 clicks, 3.9 percent CTR, and an average position of 8.8 during the reviewed 28-day period. The page already ranked between positions 6 and 10 for its clearest queries, including `best cat food in germany`, `best cat food germany`, `cat food germany`, and `best kitten food germany`. Content review found an overlong branded title, an unsupported ingredient-first quality test, a blanket recommendation of wet food as the main diet, an unsupported dry-only urinary-risk claim, and minimal source and affiliate disclosure.

**Decision:** Preserve the canonical route and lead the title, description, and H1 with the demonstrated best-cat-food search intent. Base the guide on the EU complete and complementary feed definitions, FEDIAF's 2025 cat nutrient reference, WSAVA's manufacturer-selection guidance, and Cornell Feline Health Center guidance on complete diets, wet and dry formats, and urinary emergencies. Explain that both wet and dry foods can be nutritionally complete, that wet food contributes more water, and that format alone does not establish overall quality. Explain taurine as part of the complete formulation rather than a single additive-line test. Add kitten life-stage guidance, manufacturer questions, urgent obstruction signs, an explicit `2026-07-23` modification date, and a clear directory call to action. Retain the Zooplus destination only in a separate commercial disclosure that states the site has not independently laboratory-tested, ranked, or nutritionally endorsed the products sold there. Update the blog discovery card and hoist static metadata, schemas, sources, FAQs, and navigation outside the React component.

**Trade-offs:** The article no longer gives readers a universal wet-over-dry rule or a simple meat-first shopping shortcut. It requires checking the complete-food statement, life stage, calories, manufacturer practices, water intake, and the individual cat, which is less immediate but more accurate. FEDIAF is an industry federation, so its nutrient reference is paired with EU law, WSAVA veterinary resources, and Cornell veterinary guidance. The urinary section describes emergency warning signs without claiming that one retail format prevents or treats disease. Google can rewrite snippets, and the 51-impression baseline is small, so a CTR increase remains a measured hypothesis.

**Verification:** TDD RED first reproduced the old metadata, unsupported format and ingredient claims, missing source contract, weak affiliate disclosure, stale discovery card, and absent modification date. GREEN passes all 11 focused traffic tests and all 106 frontend tests across 30 files. TypeScript, ESLint, changed-file whitespace validation, and the new-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, and canonical per route and confirmed the cat guide's metadata, H1, schema date, veterinary sources, affiliate label, disclosure, and removal of the retired claims. Headless Chromium at 390 pixels found no horizontal overflow, kept the H1, article, sources, vet call to action, and affiliate link in bounds, confirmed 72- and 48-pixel action heights, and reported no console or page errors.

**Production rollout:** No deployment or external Google setting change is included. After the normal release and recrawl, compare a complete 28-day window against the 51-impression, 2-click, 3.9 percent CTR, position-8.8 baseline. Review clicks and CTR alongside average position and the four core query variants.

**Rollback:** Restore the previous cat-food page and blog discovery entry from version control and remove the two cat-food regression tests. That would restore unsupported nutrition and urinary claims, so the safer rollback is limited to the title and description if the search-copy experiment underperforms while retaining the corrected guidance, sources, and disclosure.

## 2026-07-23T15:08:40+02:00 - Replace fixed tick-season and product advice with risk-based guidance

**Context:** Search Console showed `/blog/tick-season-germany-pets/` with 49 impressions, no clicks, no recorded CTR, and an average position of 6.3 during the reviewed 28-day period. Query rows were unavailable at this low volume. The existing page had page-one visibility but used an overlong branded title and unsupported claims about Germany's tick burden, nationwide season dates, temperature thresholds, regional pet-risk rankings, product strength, product combinations, and a universal Lyme transmission window. It also named and ranked commercial products without an evidence-based comparison and gave conflicting removal instructions.

**Decision:** Preserve the canonical route and lead the title, description, and H1 with the demonstrated tick-season topic and explicit dog and cat safety intent. Base the guide on ESCCAP's individual risk model, German BVL medicine-safety guidance, and RKI's stated scope for human TBE risk areas. Explain that activity varies with weather, region, habitat, travel, and the individual animal. Recommend inspection after exposure, prompt removal, only species-authorised products, and no product layering unless a veterinarian directs it. Add a prominent permethrin warning for cats, pathogen-specific transmission framing, symptom triage, an explicit `2026-07-23` modification date, FAQ schema, official sources, and a directory call to action. Update the blog discovery card and hoist metadata, schemas, sources, FAQs, and navigation outside the component.

**Trade-offs:** The guide no longer gives a simple national calendar, regional ranking, brand list, or automatic year-round medication rule. Readers need an individual veterinary plan that accounts for exposure and local conditions. The RKI map is retained only with a clear warning that it describes human TBE epidemiology, not pet tick density. Google can rewrite snippets, and 49 impressions are too few to promise a CTR increase.

**Verification:** TDD RED first reproduced the old metadata, unsafe claims, missing source contract, stale discovery card, and absent modification date. GREEN passes all 13 focused traffic tests and all 108 frontend tests across 30 files. TypeScript, ESLint, changed-file whitespace validation, and the new-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, and canonical per route and confirmed the tick guide's metadata, H1, schema dates, official sources, directory path, and removal of the retired claims. Headless Chromium at 390 pixels found no visible horizontal overflow, kept the H1, article, sources, and directory action in bounds, confirmed a 72-pixel action height, and reported no console or page errors.

**Production rollout:** No deployment or external Google setting change is included. After the normal release and recrawl, compare a complete 28-day window against the 49-impression, zero-click, position-6.3 baseline. Evaluate clicks and CTR alongside average position.

**Rollback:** Restore the previous tick page and blog discovery entry from version control and remove the two tick regression tests. That would restore unsupported and potentially unsafe medical guidance, so the safer rollback is limited to the title and description if the search-copy experiment underperforms while retaining the corrected safety content and sources.

## 2026-07-23T18:01:55+02:00 - Correct Cologne dog-transit fares and carriage rules

**Context:** Search Console showed `/blog/public-transport-with-dogs-cologne/` with 28 impressions, no clicks, no recorded CTR, and an average position of 5.9 during the reviewed 28-day period. Query rows were unavailable at this low volume. The page already had page-one visibility but incorrectly told readers to buy a child or short-trip ticket for a dog. It also published outdated ticket prices, treated €60 as a dog-ticket fine, overstated muzzle duties for large dogs, and presented unsupported inspector, boarding-door, route, peak-time, and destination advice as fact.

**Decision:** Preserve the canonical route and lead the title, description, and H1 with Cologne public-transport dog intent. Use KVB's current FAQ and the NRW transport conditions effective July 2026 as the carriage sources: dogs travel free; there is no separate dog ticket; a suitable person must supervise the dog on a short leash; a dog that could endanger other passengers needs a muzzle; dogs must not occupy seats; other animals need suitable containers; and assistance dogs are always admitted. Explain that animal carriage is not an automatic right and remains subject to safety, order, other passengers, and staff instructions. Use Cologne's official dog guidance to distinguish dangerous dogs and specified breeds from large dogs and explain official exemptions. Add an explicit `2026-07-23` modification date, FAQ schema, official sources, NRW boundary guidance, and a Cologne directory action. Update the blog discovery card and hoist metadata, schemas, sources, FAQs, and navigation outside the component.

**Trade-offs:** The guide no longer contains ticket prices, supposedly easier routes, fixed rush-hour windows, destination recommendations, or anecdotes about inspector behavior. Quieter travel remains optional comfort advice rather than an invented operator rule. The page distinguishes transport conditions from separate NRW and Cologne dog law, but readers with a classified dog must still confirm their individual exemption status with the public-order office. Google can rewrite snippets, and 28 impressions are too few to promise a CTR increase.

**Verification:** TDD RED first reproduced the old metadata, false ticket contract, overbroad muzzle advice, stale discovery card, missing official sources, and absent modification date. GREEN passes all 15 focused traffic tests and all 110 frontend tests across 30 files. TypeScript, ESLint, changed-file whitespace validation, and the new-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, and canonical per route and confirmed the Cologne guide's metadata, H1, schema dates, official sources, directory path, and removal of the retired fare and muzzle claims. Headless Chromium at 390 pixels found no visible horizontal overflow, kept the H1, article, free-travel section, sources, and directory action in bounds, confirmed a 48-pixel action height, and reported no console or page errors.

**Production rollout:** No deployment or external Google setting change is included. After the normal release and recrawl, compare a complete 28-day window against the 28-impression, zero-click, position-5.9 baseline. Evaluate clicks and CTR alongside average position.

**Rollback:** Restore the previous Cologne page and blog discovery entry from version control and remove the two Cologne regression tests. That would restore false fare and potentially misleading legal guidance, so the safer rollback is limited to the title and description if search performance declines while retaining the corrected rules and sources.

## 2026-07-23T23:09:12+02:00 - Rebuild the pet-insurance guide around policy comparison and verified rules

**Context:** Search Console showed `/blog/pet-insurance-germany` with 307 impressions, no clicks, no recorded CTR, and an average position of 33.5 during the reviewed 28-day period. Its leading queries included `pet insurance germany`, `cat insurance germany`, `insurance with dog`, `insurance for animals`, and `dog insurance germany`, all mostly ranking beyond page three. Content review found a binary recommendation to buy insurance, an outdated five-state liability summary, an overbroad description of Civil Code section 833, invented liability-loss examples, unsupported premium bands, an inaccurate one-to-four-times GOT summary, and provider rankings with unverified product and language claims.

**Decision:** Preserve the canonical route and lead the title, description, and H1 with dog and cat insurance intent. Separate dog-owner liability from dog and cat health insurance, and explain that health cover is optional while dog-liability requirements vary by federal state, dog classification, and permit situation. Use Civil Code section 833, the official GOT, Verbraucherzentrale, Berlin, and Hamburg as current sources. Explain OP-only and fuller health cover, ordinary and emergency GOT ranges, pre-existing conditions, waiting periods, age limits, deductibles, annual limits, exclusions, claim handling, renewal, and cancellation. Present insurance and a ring-fenced emergency reserve as risk choices without prescribing one universal answer. Retain three existing commercial destinations only in a separate disclosure that says they are not rankings and that policy wording, claim outcomes, pricing, exclusions, and language support were not independently audited. Add Article and FAQ schema with an explicit `2026-07-23` modification date, update the blog discovery card, and keep static metadata, schemas, navigation, FAQs, and comparison data outside the component render path.

**Trade-offs:** The guide no longer gives fixed premium estimates, illustrative loss totals, or a provider shortlist. Readers must compare current policy documents and local law, which is less immediate but avoids false precision and unstable recommendations. Berlin and Hamburg are verified examples rather than an exhaustive state matrix. The page remains informational rather than individualized legal, financial, or insurance advice. Google can rewrite snippets, and an average position of 33.5 means content coverage and authority must improve before a CTR experiment can be evaluated.

**Verification:** TDD RED reproduced both the old page contract and stale discovery card. GREEN passes the two focused tests and all 112 frontend tests across 30 files. TypeScript, ESLint, CRLF-aware whitespace validation, and the new-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, Open Graph title, Open Graph description, and canonical per route. The generated insurance page contains the exact metadata, schema date, official sources, three sponsored links, and none of the retired claims. Headless Chromium at 390 pixels found no global horizontal overflow, contained the 640-pixel GOT table in a 340-pixel scroller, confirmed 48-pixel commercial controls and a 72-pixel directory action, and reported no console or page errors.

**Production rollout:** No deployment or external Google setting change is included. After the normal release and recrawl, compare a complete 28-day window against the 307-impression, zero-click, position-33.5 baseline. Track the dog, cat, liability, OP-only, and general pet-insurance query groups separately because ranking movement is the primary success signal at this stage.

**Rollback:** Restore the previous insurance page and blog discovery entry from version control and remove the two insurance regression tests. That would restore unsupported legal, cost, medical-billing, and provider claims, so the safer rollback is limited to the title and description if search performance declines while retaining the corrected comparison guidance and sources.

## 2026-07-24T00:12:07+02:00 - Replace speculative veterinary prices with the statutory GOT billing model

**Context:** Search Console showed no impressions for `/blog/vet-costs-germany` during the reviewed 28-day window, so this is a trust and topical-authority correction rather than a short-term CTR experiment. The page is now linked from the higher-volume pet-insurance guide. Content review found a misleading general `1x-4x` description, unsupported city and rural billing patterns, invented all-in treatment ranges, unsafe emergency-cost avoidance advice, an absolute claim that price discussion is prohibited, a supposedly binding estimate workflow, and unsupported claims about insurance, annual checks, dental care, weight, and telemedicine savings.

**Decision:** Preserve the canonical route and explain the official calculation instead of publishing typical treatment prices. Distinguish ordinary continuous 1x to 3x billing under GOT section 2 from qualifying 2x to 4x emergency-service billing and the €50 net fee under section 4. Use the €23.62 net 1x dog, cat, and ferret examination fee only as a transparent arithmetic example and state that it is neither a typical total nor a quote. Explain separately billable services and items, the section 7 invoice requirements, the right to request itemisation, non-binding estimates, written section 5 rate agreements, payment terms, and practical ways to reduce uncertainty without delaying urgent care. Base the guide on the consolidated federal regulation and the Bundestierärztekammer owner guidance. Add an explicit `2026-07-24` modification date, update the discovery card, and hoist metadata, schemas, navigation, FAQs, invoice data, and cost-control data outside the component render path.

**Trade-offs:** The guide no longer answers “what will treatment X cost?” with a simple range because the former values had no defensible source and could not account for the selected rate, diagnostic scope, medication, materials, external services, complications, or VAT. The statutory exam illustration is precise but intentionally narrow. The page does not promise an estimate, instalment plan, or insurance reimbursement because these depend on the clinic, clinical plan, and contract. Search Console currently provides no page-level demand baseline, so success should be judged first by accuracy, internal-link usefulness, and future impressions rather than an immediate CTR lift.

**Verification:** TDD RED reproduced the old metadata, stale discovery copy, unsupported price and savings claims, missing statutory sources, absolute negotiation language, and missing modification date. GREEN passes both focused tests and all 114 frontend tests across 30 files. TypeScript, ESLint, CRLF-aware whitespace validation, and the new-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, Open Graph title, Open Graph description, and canonical per route. The generated vet-cost page contains the exact metadata, schema date, statutory sources, and none of the retired claims. Headless Chromium at 390 pixels found no global horizontal overflow, contained the 640-pixel fee table in a 340-pixel scroller, confirmed a 72-pixel directory action, kept the source section in bounds, and reported no console or page errors.

**Production rollout:** No deployment or external Google setting change is included. After the normal release, use the insurance guide and other relevant internal links to support discovery. Establish a Search Console baseline only after the page begins receiving impressions, then evaluate query coverage and average position before changing the snippet.

**Rollback:** Restore the previous vet-cost page and blog discovery entry from version control and remove the two regression tests. That would restore unsupported financial and emergency guidance, so the safer rollback is limited to the title and description if future search performance declines while retaining the corrected statutory billing explanation.

## 2026-07-24T00:26:35+02:00 - Route homepage authority to the veterinary cost guide

**Context:** The reviewed Search Console window showed the homepage as the site's strongest page with 340 impressions, 7 clicks, a 2.1 percent CTR, and an average position of 11.9. The rebuilt vet-cost guide had no impressions in the same window. Internal-link review found that the homepage Resource Center linked to the related insurance guide but not the vet-cost guide, while the latter depended on the low-visibility guide index and contextual links from a small set of articles.

**Decision:** Add a descriptive `Vet Costs & GOT Fees` link from the homepage Resource Center to `/blog/vet-costs-germany`. Hoist the static Resource Center data outside the Home render path and give every resource link a 44-pixel minimum tap target. Keep the desktop-only blog sidebar unchanged to avoid adding a repetitive sitewide link without evidence.

**Trade-offs:** The Resource Center grows from seven to eight entries and becomes slightly taller on mobile. This is an intentional use of homepage authority for a practical guide that supports the higher-volume insurance topic, but internal links cannot guarantee indexing or ranking gains. Avoiding the sidebar link limits raw link count while preserving stronger topical context.

**Verification:** TDD RED first proved the homepage lacked the route, and a second RED cycle captured the 28-pixel mobile tap target found during browser QA. GREEN passes the focused Home test and all 115 frontend tests across 30 files. TypeScript and ESLint pass. An isolated production build completed from the final source, generated a 229-URL sitemap, prerendered all 230 routes, and found no title, description, or canonical-count failures across 229 content pages. Headless Chrome at 390 pixels confirmed the final 44-pixel link target, no horizontal overflow on the homepage or guide, successful navigation to the correct guide title and H1, and no console or page errors. Changed-file whitespace validation and the new-content em-dash check pass. Temporary build data was moved to Trash, the local QA server was stopped, and its port was confirmed closed.

**Production rollout:** No deployment or Search Console setting change is included. After the normal release and recrawl, first watch for impressions on `/blog/vet-costs-germany`; once volume exists, evaluate query coverage and average position before testing its snippet.

**Rollback:** Remove the `Vet Costs & GOT Fees` item from `resourceLinks` and remove the corresponding Home regression test. The shared 44-pixel resource-link target can remain because it corrects an independent mobile usability issue.

## 2026-07-24T01:23:45+02:00 - Make district search pages evidence-led and status-accurate

**Context:** The three-month Search Console report showed 58 clicks, 6,804 impressions, a 0.9 percent CTR, and an average position of 14.4. Grouping all 280 visible query rows found that English-speaking vet and district searches were the largest relevant cluster: 551 impressions, one click, a 0.2 percent CTR, and an impression-weighted average position of 21. Conversational Prenzlauer Berg and Neukölln queries alone appeared repeatedly with substantial impressions. Template review found that curated district titles sometimes omitted the city, generic neighborhood copy replaced listing evidence, every result card displayed `Verified`, and unverified listings were described as definitively English-speaking.

**Decision:** For every district with active listings, build the title, description, and introduction from the current listing data instead of the legacy neighborhood-marketing map. Include the listing count, district, and city in the title. Keep the legacy copy only as a display fallback for an empty, noindex district. Define verification from exact community or verification status, use that rule consistently for filtering, display `Community Listed` for entries that are not verified, and tell visitors to confirm English availability when booking. Rewrite the shared district-content generator so unverified entries are explicitly community-sourced and English-language signals are evidence to assess rather than a guarantee.

**Trade-offs:** Titles and copy change across all 148 district routes, not only the districts already visible in Search Console. Count-led titles can change when the directory data changes, but they remain factual and keep the district and city search terms. The legacy copy remains in the source for empty noindex fallbacks, which limits this change's deletion risk but leaves a later cleanup opportunity. More cautious language is less promotional, but it avoids unsupported fluency, recommendation, and verification claims.

**Verification:** TDD RED first reproduced the missing city and count in the Prenzlauer Berg title, the universal `Verified` label in a mixed-status district, and the definitive English claim for an unverified listing. GREEN passes 12 focused tests and all 117 frontend tests across 31 files. TypeScript and ESLint pass. Headless Chrome at 390 pixels confirmed exact titles and H1s for Prenzlauer Berg and Bramfeld, zero horizontal overflow, one accurate `Verified` card, one accurate `Community Listed` card, the confirmation footer, and no console or page errors. An isolated production build generated the 229-URL sitemap, prerendered all 230 routes, found no metadata-count failures across 229 content pages, and confirmed the new title, canonical, community status, and confirmation copy in generated HTML.

**Production rollout:** No deployment or Search Console setting change is included. After the normal release and recrawl, track the English-vet cluster separately from housing, insurance, emergency, and food. For Prenzlauer Berg and Neukölln, compare clicks and CTR alongside average position because the immediate opportunity is a clearer result title and trustworthy listing evidence.

**Rollback:** Restore the previous content-selection, heading, badge, tooltip, and footer logic in `DistrictVets.tsx`; restore the previous introduction wording in `districtContent.ts`; and remove the new district SEO regression test plus the two added generator assertions. No route or canonical URL changes are involved.

## 2026-07-24T01:30:58+02:00 - Make city landing pages count-led and evidence-accurate

**Context:** The three-month Search Console review identified English-speaking vet and district searches as the largest relevant query cluster, with 551 impressions, one click, a 0.2 percent CTR, and an impression-weighted average position of 21. Every eligible district already had crawlable links from its city page, so adding more links would have been redundant. Template review instead found that curated city titles omitted the live practice count, generic copy appeared before listing-derived evidence, every card displayed `Verified`, and FAQ schema claimed every listing was confirmed and that several clinics offered round-the-clock English-speaking care regardless of the underlying city data. Hamburg currently has 33 active listings, of which 31 are Verified and two are community-listed.

**Decision:** Preserve all city routes and district links, but derive every indexed city title and description from the live listing count. Put the generated, city-specific evidence summary first and stop rendering the old unsupported promotional layer. Use exact verification status for headings, badges, tooltips, and footers. Build FAQ answers from the current verified and community-listed counts, include an emergency answer only when a listing actually records emergency or out-of-hours service, name the relevant practices, and remind readers to confirm hours and English availability. Keep the existing static city copy in source temporarily as a rollback-safe fallback map, but do not render it when active listing data exists.

**Trade-offs:** Titles will change when the listing dataset changes, but the core city search phrase and canonical URL remain stable. Replacing promotional prose with evidence-derived content is less aspirational but more trustworthy and more resistant to data drift. Keeping the retired city copy in source avoids a large deletion in this cycle, at the cost of some removable bundle text that can be cleaned up separately. The shared template affects all 38 city routes, so a regression would have broad reach.

**Verification:** TDD RED reproduced the missing count and generic Berlin lead, universal Hamburg verification labels, unsupported FAQ answers, and the stale “carefully vetted” claim. GREEN passes nine focused city-page and summary tests and all 119 frontend tests across 32 files. TypeScript, project-wide ESLint, changed-file whitespace validation, and the new-content em-dash check pass. An isolated production build generated the 229-URL sitemap, prerendered all 230 routes, and found no title, description, or canonical-count failures. The generated Berlin and Hamburg pages contain the exact count-led metadata, evidence summary, verification split, confirmation copy, and accurate FAQ count, with the retired claim absent. Headless Chrome at 390 pixels confirmed exact titles and H1s, all district links, 63 verified Berlin cards, Hamburg's 31 verified and two community-listed cards, zero page-width overflow, and no console or page errors.

**Production rollout:** No deployment or Search Console setting change is included. After the normal release and recrawl, compare city-page impressions, clicks, CTR, and average position for English-vet queries, with Berlin and Hamburg reviewed separately from district-level demand.

**Rollback:** Restore the previous city content ordering, title and description selection, FAQ answers, heading, card badge, tooltip, and footer logic in `CityVets.tsx`, then remove `CityVets.seo.test.tsx`. No route, canonical, sitemap, or dataset change is involved.

## 2026-07-24T01:49:46+02:00 - Rebuild the housing guide without resetting its search snippet

**Context:** The three-month Search Console query table contained 27 housing-related queries with 248 impressions, zero clicks, and an impression-weighted average position of 15.1. The largest terms were `pet-friendly berlin apartments` with 54 impressions, `pet friendly apartments berlin` with 39, and `pet friendly apartment guide` with 32. Historical page attribution showed the retired 2025 URL, but the latest 28-day attribution placed nearly all current impressions on the canonical route. The live trailing-slash legacy URL still takes two redirects, while the local nginx configuration already specifies a direct redirect and deployment is outside this project cycle. Content review found categorical German tenancy-law claims, an unsupported Berlin and German city ranking, invented refusal examples, unverified pet-rent and deposit advice, universal permission claims, and unsupported application-volume and termination claims.

**Decision:** Preserve the title, description, route, and canonical introduced on 22 July so the unmeasured snippet experiment remains stable. Rebuild the article around the official Bundesgerichtshof judgment VIII ZR 168/12, German Civil Code section 535, Berlin Welcome Centre apartment-search guidance, and Berlin's English rental-contract guidance. State the narrow holding accurately: a categorical dog-and-cat ban in a pre-formulated residential lease was invalid, but the judgment does not create automatic permission for every animal. Replace categorical advice with a lease-reading and written-consent workflow, a factual one-page pet resume, official Berlin search steps, a location checklist, source links, and an explicit legal-information disclaimer. Remove unsupported pet-friendly district rankings and update the blog discovery card to match the verified guide.

**Trade-offs:** The page gives fewer confident yes-or-no answers because German tenancy outcomes depend on lease wording and facts. It no longer ranks districts or promises that a pet resume, insurance certificate, or landlord reference will secure approval. The existing meta description still mentions “best districts” because it is part of the two-day-old snippet experiment; the article now answers that intent by explaining that there is no official acceptance ranking and providing a practical location checklist. Current Search Console data ends on 21 July, before the existing snippet change, so no CTR conclusion is yet possible.

**Verification:** TDD RED reproduced the missing official sources, stale discovery card, old modification date, categorical permission claims, pet-rent claim, application-volume claim, and unsupported district-acceptance ranking. GREEN passes all 20 traffic-focused tests and all 120 frontend tests across 32 files. TypeScript and project-wide ESLint pass. An isolated production build generated the 229-URL sitemap, prerendered all 230 routes, found no title, description, or canonical-count failures, and passed ten generated-page checks covering the exact metadata, canonical, modification date, official sources, legal limit, retired claims, and blog card. Headless Chrome at 390 pixels kept the article within the viewport, found all four source links, confirmed a 72-pixel directory action, found none of the retired permission, pet-rent, or district-ranking claims, and reported no console, page, or visible-overflow errors.

**Production rollout:** No deployment, redirect change, or Search Console setting change is included. After the normal release and recrawl, allow a complete 28-day measurement window before changing the title or description. Track the Berlin-specific queries separately from generic apartment-guide queries and watch whether the retired URL disappears from page attribution.

**Rollback:** Restore the previous `PetFriendlyApartments.tsx` article and the previous housing card in `Blog.tsx`, then restore the former housing assertions in `TrafficSeo.test.tsx`. That would reintroduce unsupported legal and market claims, so a safer rollback would retain the corrected body and only revert an isolated discovery-card experiment if necessary.

## 2026-07-24T02:06:47+02:00 - Rebuild the national emergency guide around local duty services

**Context:** Search Console showed `/guides/pet-emergency-germany/` with 124 impressions, no clicks, and an average position of 18 over the reviewed three-month period. The only visible queries asked how to find an emergency vet at night or on weekends and whether a same-day appointment can be booked online, but ranked at average positions 55.9 and 72.7. The page therefore had a ranking and usefulness problem rather than a snippet-only CTR problem. Content review found a blanket claim of 24/7 care in every major city, symptom-specific advice to wait until morning, an unsupported €100 to €150 initial minimum, a human poison centre labelled as pet poison control, a fixed €500 reserve recommendation, and promotional insurance claims inside the emergency workflow.

**Decision:** Preserve the canonical route but lead the title, description, and H1 with night and weekend emergency-vet intent. Explain that Germany has no single nationwide veterinary emergency number and that services are organised locally. Direct readers to their regular practice, verified Berlin and Hamburg pathways, and the official list of state veterinary chambers, with a call-before-travel requirement. Use the Federal Chamber of Veterinarians emergency guide for warning signs, remove the page's wait-until-morning list, and do not publish an unverified national animal poison hotline. Explain same-day regular appointments separately without promising online availability. Replace the cost estimate with federal GOT section 4: a €50 net fixed fee, €59.50 gross at 19 percent VAT, and two-to-four-times service rates for qualifying emergency-service care. Update the blog discovery card and keep metadata, schema, navigation, warning signs, and preparation items outside the React render path.

**Trade-offs:** The page no longer offers a simple national phone number, permanent clinic list, or total treatment estimate because those would be misleading. Readers outside Berlin and Hamburg must use their local practice or state chamber, which adds a step but follows Germany's regional duty-service structure. Google can rewrite the snippet, and the two visible queries rank too low for a metadata change alone to guarantee traffic growth. The guide now prioritises verified routing and medical safety over keyword-heavy claims.

**Verification:** TDD RED reproduced the old search contract, unsafe triage, hotline label, unsupported cost range, missing official sources, and stale blog card. GREEN passes 122 frontend tests across 32 files, 45 API tests, and 25 maintenance tests. TypeScript, ESLint, CRLF-aware whitespace validation, and the added-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, Open Graph title, Open Graph description, and canonical link per route. The generated emergency page contains the expected title, description, H1, canonical, source links, and `2026-07-24` modification date. Headless Chromium at 390 pixels found no horizontal overflow, kept the H1 within the viewport, measured all six key actions at 44 pixels or taller, and reported no console or page errors. Temporary build, screenshot, and Python test caches were moved to Trash, and preview port 4174 was closed.

**Test maintenance:** The full API suite exposed two stale source-shape assertions from earlier emergency-page refactors. One required a canonical URL literal to appear three times even though it is now safely hoisted into one constant; the other required the Hamburg URL in the unrelated vet-cost guide. The tests now verify the shared Berlin canonical constant and its use sites, while the Hamburg contract continues to verify its redirect, sitemap, route, blog, and national-guide references.

**Production rollout:** No deployment, Search Console validation, or live endpoint change was performed. After the normal release and recrawl, compare a complete 28-day window against the three-month baseline of 124 impressions, no clicks, and position 18. Monitor the night-and-weekend and same-day intent separately, and recheck the Federal Chamber emergency guidance, GOT section 4, and local city pathways during the same review.

**Rollback:** Restore the previous national guide and blog card, remove the two frontend regression tests, and restore the former API source-shape assertions only if the earlier component structure also returns. Restoring the wait advice, false poison-control label, blanket availability claim, or unsupported cost range is not recommended.

## 2026-07-24T02:17:22+02:00 - Rebuild the Munich emergency guide around the current LMU workflow

**Context:** Search Console reported zero clicks and zero impressions over three months for both trailing-slash variants of the Munich emergency guide. This does not support a CTR experiment. Content review instead found unsupported claims about English-speaking staff, specialist availability, trauma capability, and MRI or CT access. The guide also omitted LMU's current service limits, triage workflow, statutory emergency fees, and warning that telephone access can be limited during emergency service.

**Decision:** Preserve the canonical route and rebuild the page as a focused LMU access guide for dog and cat emergencies. State that LMU's emergency team is available 24 hours a day, provide the official address and phone number, and direct owners with a life-threatening emergency to travel immediately. Reconcile LMU's English request for short notice with its German warning about limited telephone access by recommending a call only when safe and explicitly saying not to delay urgent travel while waiting for an answer. Explain triage, emergency stabilisation, the current exclusion of dental and eye emergencies, and the statutory fee structure of €50 net, €59.50 gross at 19 percent VAT, and two-to-four-times GOT service rates. Link the official English and German LMU emergency pages, update the blog discovery card, and remove the unsupported service claims and insurance promotion.

**Trade-offs:** The page is narrower and less promotional because it describes only the emergency access and services that LMU currently documents. It does not promise English availability, specialist coverage, imaging access, a final treatment cost, telephone pickup, or instalment payment. LMU can change service limits and fees, so the guide displays its modification date and sends readers to the official pages for a final check. With no Search Console impressions, any future traffic gain must be measured from a new baseline rather than attributed to this rewrite immediately.

**Verification:** TDD RED reproduced the unsupported claims, stale metadata and discovery copy, missing official sources, missing service limits, and incomplete arrival and fee guidance. GREEN passes the two focused regression tests and all 124 frontend tests across 32 files. TypeScript, ESLint, 45 API tests, 25 maintenance tests, CRLF-aware whitespace validation, and the added-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, canonical, Open Graph title, and Open Graph description per route. The generated Munich page contains the exact metadata, H1, canonical, `2026-07-24` modification date, and official LMU sources, with the unsupported claims absent. Headless Chromium at 390 pixels found no horizontal overflow, kept the H1 within the viewport, measured all four critical actions at 48 pixels or taller, and reported no console or page errors.

**Production rollout:** No deployment or Search Console setting change is included. After the normal release and recrawl, establish a page-level impression baseline before testing the snippet. Recheck the official LMU English and German emergency pages during that review because operating limits and fees can change.

**Rollback:** Restore the previous `PetEmergencyMunich.tsx` page and Munich blog card, then remove the two Munich regression tests from `TrafficSeo.test.tsx`. Restoring the unsupported service claims is not recommended; if search performance later declines, retain the corrected body and test only the title or description.

## 2026-07-24T11:47:22+02:00 - Separate federal import restrictions from state dog-keeping rules

**Context:** Search Console reported 107 impressions, one click, a 0.9 percent CTR, and an average position of 10 over the reviewed three-month period for `/blog/breed-restrictions-germany/`. Google withheld the individual query rows. The report ends on 21 July 2026, while the page title and description were changed on 22 July, so the current snippet has not yet had a measurable search window. Content review found a more urgent problem: the article said there was no national breed list, treated state keeping restrictions as if they also answered the border question, and published an inaccurate nine-state table. It also claimed that affected dogs were usually grandfathered, gave an unsupported Wesenstest price, implied a temperament test broadly removed restrictions, and promoted insurance using a universal minimum-coverage claim.

**Decision:** Preserve the 22 July title, description, route, and canonical so the unmeasured snippet experiment is not reset. Rebuild the body around two distinct legal checks. First, explain the federal import and movement restriction for Pitbull Terrier, American Staffordshire Terrier, Staffordshire Bull Terrier, Bull Terrier and their crosses, together with the limited federal exceptions and German Customs guidance. Second, explain that keeping rules are set by the destination state and sometimes implemented locally. Replace the unsafe state table with sourced Berlin, Hamburg, and Bavaria examples that show materially different breed lists, permit effects, muzzle rules, and Wesenstest consequences. Add a pre-travel workflow requiring breed documentation, a federal check, a destination-authority check, and written confirmation. Remove the affiliate promotion and state clearly that a vet cannot replace Customs or the competent authority.

**Trade-offs:** The guide no longer claims to provide a complete state-by-state answer. It offers fewer destinations but each example links directly to current official rules and illustrates why a single summary table can mislead. The existing title still uses the search term “banned,” but the body carefully distinguishes a federal border prohibition from state permit and keeping regimes. Search performance cannot yet be attributed to the 22 July snippet, and Google may rewrite it. Legal classifications, forms, and authority procedures can change, so the guide requires an individual official check before travel or acquisition.

**Verification:** TDD RED reproduced the missing federal law and exceptions, stale discovery card, old modification date, unsafe generalisations, unsupported cost claim, and inaccurate Baden-Württemberg summary. GREEN passes the two focused breed-guide tests and all 125 frontend tests across 32 files. TypeScript, ESLint, 45 API tests, 25 maintenance tests, CRLF-aware whitespace validation, and the added-content em-dash check pass. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, canonical, Open Graph title, and Open Graph description per route. The generated breed guide retains the existing title and description, contains the `2026-07-24` schema modification date and official federal, Berlin, Hamburg, and Bavaria sources, and excludes the retired claims. Headless Chromium at 390 pixels found no horizontal overflow, kept the H1 within the viewport, measured all seven checked source and directory actions at 44 pixels or taller, and reported no console or page errors.

**Production rollout:** No deployment, Search Console validation, or external setting change is included. After the normal release, preserve the current title and description until they have a complete 28-day Search Console measurement window. Compare clicks, impressions, CTR, and average position against the current 107-impression baseline, and separately recheck the official federal and destination rules before the next content update.

**Rollback:** Restore the previous body in `BreedRestrictionsGermany.tsx`, restore the former breed-restrictions Blog card, and remove the two new breed regression tests. That rollback would restore misleading legal guidance, so the safer search-only rollback is to change the Blog discovery copy while retaining the corrected federal and state distinction.

## 2026-07-24T11:59:56+02:00 - Rebuild the moving-with-pets guide around the correct 2026 entry route

**Context:** Search Console reported 50 impressions, no clicks, a 0 percent CTR, and an average position of 9.5 over three months for the legacy `/blog/moving-to-germany-with-pet-2025/` URL. The latest 28-day view reported eight impressions, no clicks, and an average position of 15.1. Google withheld the individual query rows, and the canonical `/blog/moving-to-germany-with-pet` route had no impressions over the same three-month window. The live trailing-slash legacy URL currently takes two 301 redirects to reach the canonical page. The local nginx configuration already maps both legacy variants directly to the canonical route, so the extra live hop is a pending-release issue rather than a missing local change. Content review found that the guide merged materially different travel routes, overstated quarantine and return outcomes, treated seven months as a universal minimum age, and used the retired Annex IV framing without explaining the 2026 certificate transition.

**Decision:** Preserve the canonical route and replace the guide with three explicit paths: movement from an EU country or Northern Ireland, movement from a listed non-EU country or territory, and movement from another non-EU country or territory that requires a rabies antibody titration test. Align the requirements with current European Commission and German federal guidance: identification before vaccination, the primary rabies timing rule, an EU pet passport or the applicable animal-health certificate, the listed-country test exemption, the non-listed-country blood-test timetable, the owner or authorised-person five-day rule, the five-pet limit and event exception, and entry through a designated travellers' point when required. Explain that Annex IV certificates issued before 1 October 2026 remain valid during the transition to the certificate model in Commission Delegated Regulation (EU) 2026/131. Add a separate breed-restriction check, clarify that other species use different rules, update the search title and description, and align the Blog discovery card with the revised guide.

**Trade-offs:** The guide is longer because choosing the origin route is necessary before the documents can be stated accurately. It no longer gives a universal age or timeline, a fixed endorsement-country list, or categorical quarantine and return claims. That makes the answer less compact but avoids unsafe generalisation. The canonical page has no current Search Console impressions, while the legacy URL still receives impressions, so gains depend on the live redirect configuration reaching production and Google consolidating the signals. Rules, country listings, travellers' points, and certificate formats can change, so the guide sends readers to the current official sources for final confirmation.

**Verification:** TDD RED reproduced the old title, merged route logic, stale Blog card, and outdated requirements. GREEN passes the two focused moving-guide tests and all 127 frontend tests across 32 files. TypeScript, project-wide ESLint, 45 API tests, 25 maintenance tests, CRLF-aware whitespace validation, and the added-content em-dash check pass. Five official source URLs returned HTTP 200. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, canonical, Open Graph title, and Open Graph description per route. The generated moving guide contains the exact metadata, canonical, H1, `2026-07-24` modification date, current source links, and route-specific guidance. Headless Chromium at 390 pixels found no page-level horizontal overflow, kept the H1 and table container within the viewport, confirmed intentional table-only horizontal scrolling, measured all seven checked source and directory actions at 44 pixels or taller, and reported no console or page errors.

**Production rollout:** No deployment, redirect change, Search Console setting change, staging, or commit is included. After the normal release, verify that both legacy variants redirect to the canonical URL in one hop. Then request or observe recrawling and compare a complete 28-day Search Console window against the legacy baselines of 50 three-month impressions and eight latest-period impressions. Track whether impressions consolidate on the canonical route before drawing a CTR conclusion.

**Rollback:** Restore the previous `MovingWithPetChecklist.tsx` page and the previous moving-with-pets Blog card, then remove the two moving-guide regression tests from `TrafficSeo.test.tsx`. Restoring the merged route logic and categorical travel claims is not recommended. A safer search-only rollback would retain the corrected body and revert only the title, description, or Blog discovery copy.

## 2026-07-24T12:13:05+02:00 - Separate German dog etiquette from local dog law

**Context:** The three-month Search Console page report identified the already-reviewed cat-microchipping guide as the next page by impressions, with 55 impressions on its trailing-slash variant and 50 on its canonical variant. Its snippet and legal summary were changed on 22 July, while the available report ends on 21 July, so another change would erase the measurement window before it begins. The next genuinely unreviewed article was `/blog/german-dog-etiquette-rules/`, with 48 impressions, one click, a 2.1 percent CTR, and an average position of 10.2 over three months. Its latest 28-day view reported 17 impressions, one click, a 5.9 percent CTR, and position 8.8. Search Console disclosed only one query, `can i pet your dog in german`, with one impression and no click; the remaining query rows were withheld. The trailing-slash page redirects directly to the canonical route in one 301 hop. Content review found a false nationwide 1 April to 15 July leash period, an unsupported fine table, an overbroad Berlin leash statement, automatic restaurant and beer-garden access claims, a promised water-service custom, and social stereotypes presented as facts.

**Decision:** Preserve the canonical route but rebuild the guide around a clear separation between courtesy and law. Lead with the polite phrase `Darf ich Ihren Hund streicheln?`, explain how to ask and wait for consent, and provide additional phrases for dog greetings, distance, leashes and venue entry. Explain the four rule layers: federal welfare, federal-state law, municipal or district rules, and place or operator conditions. Use the federal Dog Welfare Ordinance for exercise and social-contact requirements, then show Berlin, Hamburg and Lower Saxony as three materially different official systems rather than a national rule table. Replace generic fine amounts with a local-authority check, state that seasonal wildlife rules vary by place, treat venue entry as a policy question, and direct transport readers to the verified Munich and Cologne guides. Add a separate breed-restriction check, update the title, description, H1, modification date and Blog discovery card, and keep metadata, schema, sources, phrases, examples and checklist data outside the React render function.

**Trade-offs:** The page no longer promises a simple national etiquette code. Readers must check the exact state, municipality, sign, operator or venue, which is less compact but legally safer. Berlin, Hamburg and Lower Saxony are examples rather than a complete sixteen-state survey. The title includes the one disclosed phrase intent, but that query produced only one impression, so the rewrite is primarily an accuracy and usefulness correction rather than a claim that one keyword will create significant traffic. Local laws, park rules, transport conditions and venue policies can change, so the guide links the current official sources and displays a verification date.

**Verification:** TDD RED reproduced the old title, stale Blog card, missing phrase-first answer, missing official sources and unsafe nationwide claims. GREEN passes the two focused dog-etiquette tests and all 129 frontend tests across 32 files. TypeScript, project-wide ESLint, 45 API tests, 25 maintenance tests, CRLF-aware whitespace validation, and the added-content em-dash check pass. The four official source URLs returned HTTP 200. An isolated production build completed and all 230 routes prerendered. A scan of 229 content pages found exactly one title, description, canonical, Open Graph title and Open Graph description per route. The generated guide contains the exact metadata, H1, canonical, `2026-07-24` modification date and eight critical source or internal links, with the retired claims absent. Headless Chromium at 390 pixels found no page-level horizontal overflow, kept the H1 and phrase-table container within the viewport, confirmed intentional table-only horizontal scrolling, measured all eight critical actions at 44 pixels or taller, found both phrase placements, and reported no console or page errors.

**Production rollout:** No deployment, Search Console setting change, staging or commit is included. After the normal release and recrawl, compare a complete 28-day window against the latest baseline of 17 impressions, one click, 5.9 percent CTR and position 8.8. Review the trailing-slash and canonical attribution together until Google consolidates the route. Leave the cat-microchipping snippet unchanged until it receives its own complete post-release measurement window.

**Rollback:** Restore the previous `GermanDogEtiquette.tsx` article and previous dog-etiquette Blog card, then remove the two focused tests from `TrafficSeo.test.tsx`. That would restore the unsupported fine, seasonal, venue and Berlin claims. A safer search-only rollback would retain the corrected guide and revert only the title, description or Blog discovery copy.

## 2026-07-24T12:40:32+02:00 - Rebuild the first-vet-visit guide as a verified appointment checklist

**Context:** The Blog index had no impressions in the latest 28-day Search Console window, so changing its snippet would not provide a measurable current experiment. The next unreviewed article, `/blog/first-vet-visit-germany/`, had four impressions, no clicks and an average position of 8 in the latest 28-day trailing-slash report. Google withheld its query rows. The trailing-slash URL redirects directly to the canonical route in one 301 hop. Content review found unsupported claims about the quality and verification status of every listed practice, appointment and English-email norms, shared waiting rooms, clinician staffing, prescribing culture, reminder systems, payment preferences, insurer billing and urgent access. It also published fixed €15 to €25 and €40 to €80 visit ranges, a generic vaccination schedule and an incomplete claim that any new vet could issue a German EU pet passport.

**Decision:** Preserve the canonical route and rebuild the page as a practical first-appointment checklist. Tell readers to inspect each directory listing status, read the quality promise and confirm English, services and access directly with the practice. Ask readers to bring a symptom timeline, vaccination and medical records, current medicines, relevant insurance information and a securely restrained pet, while checking with the practice before collecting a sample. During non-urgent decision-making, prompt questions about purpose, benefits, risks, alternatives and expected cost. Replace fixed prices with the federal GOT framework, explain ordinary one-to-three-times billing and the required invoice fields, and link the official invoice rule. Replace the generic vaccination table with the current StIKo Vet guidance. Explain that EU pet passports are travel documents issued by authorised vets for EU residents and that the travel-valid rabies vaccination follows identification by microchip. Treat payment and insurance as practice-specific and policy-specific. Keep emergencies in the separate national emergency guide. Update the Blog discovery card and hoist metadata, schema and static article data outside the React render path.

**Trade-offs:** Search demand is very small and the page has no disclosed query set, so this change cannot promise traffic growth. The new guide gives fewer universal answers because practice policies, treatment plans and insurance terms vary. It is longer than a snippet-only edit, but it removes medical, financial and operational generalisations that could mislead a reader. Official fee, travel and vaccination guidance can change, so the article displays a review date and links readers to the current sources.

**Verification:** TDD RED reproduced the stale title and discovery card before production code changed. GREEN passes the two new contracts and all 131 frontend tests across 32 files. All 45 API tests and 25 maintenance tests pass. TypeScript, project-wide ESLint, scoped whitespace validation and the added-content em-dash check pass. An isolated production build completed and prerendered all 230 routes. A scan of 229 content pages found exactly one non-empty title, description, Open Graph title, Open Graph description and canonical link per route. The generated first-visit page contains the exact metadata, H1, canonical, `2026-07-24` modification date and four official source URLs, with the retired fixed prices and universal verification claim absent. Headless Chromium at 390 pixels found no page-level horizontal overflow, kept the H1 and phrase-table container inside the viewport, confirmed intentional table-only horizontal scrolling, measured all eight checked actions at 44 pixels or taller, and reported no console or page errors.

**Production rollout:** No deployment, Search Console setting change, staging or commit is included. After the normal release and recrawl, compare a complete 28-day page-level window against the current four-impression baseline. Review the trailing-slash and canonical attribution together until Google consolidates the route. With this volume, prioritise changes in impressions and average position before interpreting CTR.

**Rollback:** Restore the previous `FirstVetVisitGermany.tsx` article and the previous first-visit Blog card, then remove the two focused tests from `TrafficSeo.test.tsx`. That would restore unsupported medical, payment, passport and access claims. A safer search-only rollback would retain the corrected body and revert only the title, description or Blog discovery copy.

## 2026-07-24T13:04:15+02:00 - Describe district practice lists with visible-only structured data

**Context:** The three-month Search Console query report showed 90 impressions at position 45.7 for `kleintierpraxis plagwitz` and 62 impressions at position 60.3 for `veterinärmediziner plagwitz`. The trailing-slash and canonical Plagwitz district URLs had 124 and 43 impressions respectively. The pending district-page rewrite already places the visible practice count and practice names in route metadata and page copy, so changing the snippet again before release and measurement would reset that experiment. The city template also had a nested practice list in its structured data, while the district template exposed only breadcrumbs and FAQs.

**Decision:** Add one `CollectionPage` JSON-LD object to each non-empty district route. Nest an `ItemList` whose positions and practice count match the unfiltered records visible on initial page load. Describe each item as `VeterinaryCare` using only the visible practice name, physical address, city, country and website link. Omit address data for mobile, home-visit or unknown-location records, and omit any absent website. Do not add hidden phone numbers, prices, ratings, reviews, opening hours or emergency claims. Keep empty district routes on `noindex` and emit no collection schema. Reuse one canonical URL value across the canonical link, Open Graph URL, breadcrumb and collection markup.

**Trade-offs:** The change creates no new routes and does not alter titles, descriptions or visible content. Structured data can help search engines understand the page, but it does not guarantee a ranking increase or rich result. District pages remain summary pages rather than individual practice profiles. Creating clinic-detail routes could address branded searches more directly, but that requires a separate content-quality, ownership and maintenance design to avoid hundreds of thin pages.

**Verification:** TDD RED reproduced the missing Plagwitz collection schema while the empty-district guard already passed. GREEN passes all four focused district tests and all 133 frontend tests across 32 files. All 45 API tests and 25 maintenance tests pass. TypeScript, project-wide ESLint and scoped whitespace validation pass. An isolated production build completed and prerendered all 230 routes. A source-to-output audit verified all 148 generated district `CollectionPage` schemas against their exact visible records, including item order, counts, names, physical-address omission rules, website presence and the absence of hidden phone, price and review fields. A separate scan found exactly one title, description and canonical on each of 229 content pages.

**Production rollout:** No deployment, Search Console setting change, staging or commit is included. After the normal release, inspect a sample of district routes with URL Inspection and validate the rendered JSON-LD. Measure the Plagwitz branded queries over a complete post-release window while combining trailing-slash and canonical attribution until redirects consolidate the signals.

**Rollback:** Remove `generateDistrictCollectionSchema`, `hasPhysicalAddress`, `collectionLd` and the collection script from `DistrictVets.tsx`, then remove the two collection tests from `DistrictVets.seo.test.tsx`. Breadcrumb and FAQ schema, visible content, route metadata and empty-route `noindex` behavior remain unchanged.

## 2026-07-24T13:44:33+02:00 - Describe the visible Blog guide collection without resetting its snippet

**Context:** Search Console showed the `/blog/` index with 18 impressions, no clicks and an average position of 8.7 over three months, but no impressions in the latest 28-day window. The higher-volume pages and query clusters had already been improved or were awaiting a complete post-release measurement window. Changing the Blog title, description or H1 would create an unmeasurable snippet experiment. The existing Blog JSON-LD described only the hub and did not connect its 36 visible guide cards to an ordered collection.

**Decision:** Preserve the Blog route, title, description, H1, canonical and visible layout. Enrich the existing module-level `Blog` JSON-LD with a nested `ItemList` derived from the same `blogPosts` array that renders the cards. Give every visible guide one ordered `ListItem` containing only its displayed title, description and canonical absolute URL. During isolated build verification, the existing route collector incorrectly treated the schema's absolute `url` property as a page because it scanned every `url:` field in `Blog.tsx`. Fix that root cause in the shared build helper by accepting only internal single-slash routes, and make both sitemap generation and prerender use the tested helper.

**Trade-offs:** Structured data can clarify the relationship between the hub and its visible guides, but it does not guarantee a rich result or ranking increase. The ItemList contains all 36 cards, which increases the prerendered head size slightly. Deriving both rendering and schema from one array prevents content drift. Restricting route discovery to internal paths rejects absolute and protocol-relative URLs, which are invalid inputs for the site's route list.

**Verification:** TDD RED first reproduced the missing Blog `ItemList`. GREEN verified exact item count, order, title, description and URL parity with the visible cards. The isolated production build then exposed the absolute-schema-URL route-discovery bug; a second RED-GREEN cycle added the internal-route extraction contract and shared helper. The final verification passes all 135 frontend tests across 32 files, 45 API tests, 25 maintenance tests, TypeScript and project-wide ESLint. An isolated production build discovered 36 Blog routes, prerendered all 230 routes, preserved the exact Blog title, description and canonical, and matched the generated 36-item schema to all 36 visible cards. The temporary builds were moved to recoverable Trash and port 4174 was confirmed closed.

**Production rollout:** No deployment, Search Console setting change, visible copy change, staging or commit is included. After the normal release, inspect `/blog` through URL Inspection and verify the rendered `Blog` and nested `ItemList` data. Measure impressions and position before interpreting CTR because the latest 28-day baseline is zero impressions.

**Rollback:** Remove `BLOG_SCHEMA`, restore the previous inline Blog JSON-LD and remove the Blog collection test. If the route extractor must also be reverted, remove `extractBlogRoutes` and restore both script-local parsers, but keep the internal single-slash restriction so absolute schema URLs cannot become prerender targets.

## 2026-07-24T14:31:23+02:00 - Organize the Blog hub around reader tasks

**Context:** The Blog hub presented all 36 guides as one flat grid and placed a large affiliate promotion before any editorial guide. At 390 pixels, the page was 17,338 pixels tall, and the promotion occupied the first content viewport after the hero. The uniform card layout made emergency help, moving guidance, paperwork and everyday topics difficult to distinguish. A content audit also found unsupported English-speaking and fixed 24-hour claims in the Berlin, Hamburg and Frankfurt emergency discovery cards. Search Console showed no Blog impressions in the latest 28-day window, so the current search title, description, canonical and H1 should remain stable.

**Decision:** Preserve the Blog route, search metadata, canonical and H1. Replace the flat grid with six task-oriented destinations: Start here, Emergency and vet care, Moving and paperwork, Health and safety, Everyday life, and New pet essentials. Feature the national emergency, moving and pet-friendly apartment guides first. Move the Figo promotion below that editorial section and label it `Sponsored partner`. Render every guide through one reusable semantic card, keep the grouping and order in module-level static data, and derive the Blog `ItemList` schema from the exact displayed order. Add a runtime invariant that fails clearly if a guide is missing or duplicated. Replace the unsupported Berlin, Hamburg and Frankfurt discovery claims with narrower wording supported by the current articles.

**Trade-offs:** The hub remains a long page because all 36 guides stay directly discoverable and indexable. Task navigation and compact cards reduce scanning cost without adding client-side filter state or hiding content. Regrouping changes the visible and structured-data order, but both now share one source of truth. The sponsor still appears on the page, but editorial guidance comes first and the commercial relationship is explicit.

**Verification:** TDD RED reproduced the missing task navigation, missing hierarchy, sponsor-first placement and stale emergency claims. GREEN passes the focused Blog and schema parity tests. Full verification passes 138 frontend tests across 33 files, 45 API tests, 25 maintenance tests, TypeScript and project-wide ESLint. An isolated production build found all 36 Blog routes and prerendered all 230 routes. Browser checks at 1,280 and 390 pixels found all 36 unique guide links in section counts of 3, 5, 7, 9, 9 and 3, no horizontal overflow, 44-pixel topic targets, correct sponsor placement and no console errors or warnings. The mobile page height fell from 17,338 to 12,536 pixels, a reduction of about 28 percent.

**Production rollout:** No deployment, Search Console change, staging or commit is included. After the normal release and recrawl, monitor the Blog page over a complete 28-day window. Use impressions and guide click-through behavior to decide whether the task labels or featured guide selection need another iteration.

**Rollback:** Restore the previous flat card grid and original promotion placement in `Blog.tsx`, remove `Blog.test.tsx`, and return the Blog schema to the original `blogPosts` order. Restoring the unsupported emergency-card claims is not recommended; those copy corrections should remain even if the layout is reverted.

## 2026-07-24T15:04:48+02:00 - Release the accumulated audit and traffic improvements

**Context:** All audit, security, accessibility, analytics, canonicalization, content, structured-data and Blog discovery changes since production commit `1419a71` remained in one local working tree. The live site still served that predecessor and the old Blog layout. The user authorized deployment of the complete accumulated release. The normal VPS pull timer deploys application code after a push to `main`, while Nginx configuration remains a separately managed production artifact.

**Decision:** Ship the verified working tree as one auditable release commit on `main`. Allow the active `esv-deploy.timer` to pull, build, prerender and activate the application. Separately back up the active EnglishSpeakingVets Nginx site configuration, apply the repository site snapshot after the repository update is present on the server, run `nginx -t`, and reload only when syntax validation passes. Keep the existing CSP in report-only mode. Do not alter any other site on the shared VPS.

**Trade-offs:** This is a large release rather than a sequence of small deployments because the changes were accumulated and validated together. A single commit preserves one tested state and one clear predecessor, but a regression would affect several subsystems at once. The manual Nginx step adds operational risk, so it is gated by an exact backup, syntax validation and targeted live smoke tests. The pull deployment can take several minutes because it installs dependencies and prerenders 230 routes.

**Verification:** The release passes 138 frontend tests across 33 files, 45 API tests, 25 maintenance tests, TypeScript, project-wide ESLint, shell syntax checks and whitespace validation. `npm audit --omit=dev` reports zero vulnerabilities. `pip-audit` reports no known vulnerabilities in either runtime or development requirements, and `pip check` reports no broken requirements. An isolated production build found all 36 Blog routes, generated the 229-URL sitemap and prerendered all 230 routes. Secret-pattern review found no new credential-bearing release files. The ignored internal CSV and processing database remain present locally and are not part of the release.

**Rollback:** The application predecessor is commit `1419a71`. If live verification fails, revert the release commit on `main` and let the VPS timer redeploy the predecessor state. Restore the timestamped Nginx backup, run `nginx -t`, and reload Nginx. Confirm the homepage, API health, canonical routes and critical redirects after either rollback action.

## 2026-07-24T15:11:30+02:00 - Give exact retired routes precedence over trailing-slash canonicalization

**Context:** The post-release live SEO smoke test showed that every retired URL without a trailing slash redirected directly to its replacement, while every slash variant first redirected to the same retired URL without the slash. Nginx executes a server-level rewrite before exact location selection, so the generic trailing-slash rewrite created an unnecessary two-hop redirect chain even though exact rules existed for both variants.

**Decision:** Express the generic trailing-slash rule as a regex location instead of a server-level rewrite. Exact retired-route locations now take precedence and redirect both URL variants directly to the replacement. All other slashed content routes still canonicalize to their no-slash form.

**Verification:** The initial live smoke test supplied the failing RED case. After the configuration-only correction, `nginx -t` passed, Nginx reloaded successfully, and the complete live SEO smoke suite passed. The suite verifies 12 canonical routes, both variants of 21 retired routes, two literal search-placeholder redirects and two real search-query passthroughs.

**Rollback:** Restore `/etc/nginx/sites-available/englishspeakinggermany.online.bak-2f8bd50-before-direct-redirect-fix`, run `nginx -t`, and reload Nginx. This restores the deployed `2f8bd50` site configuration but also restores the two-hop retired-route behavior.

## 2026-07-24T17:30:00+02:00 - Align the affiliate privacy disclosure with Awin

**Context:** The site uses live Awin affiliate links and the publisher account is active, but the privacy policy still identified Admitad as the affiliate network. That stale disclosure linked to the wrong provider and reduced transparency about the tracking that can occur after a visitor follows an affiliate link.

**Decision:** Replace the Admitad section with an Awin-specific disclosure based on Awin's current official privacy and tracking materials. Explain the commission relationship, the redirect through an Awin tracking domain, the possible use of tracking cookies and other attribution methods, the principal categories of pseudonymous click and transaction data, and the purposes of attribution, reporting, commission calculation and fraud prevention. Link directly to Awin's official privacy policy and tracking opt-out page. Avoid claiming that this site receives a visitor's name, email address or payment information through ordinary affiliate reporting, and distinguish this site's legitimate interest in financing its free content from the legal responsibilities of Awin and each advertiser for their subsequent device access and processing.

**Trade-offs:** This is a transparency correction, not individualized legal advice or a complete consent-management review. Awin and advertiser tracking implementations can differ and can change, so the policy links to their current notices rather than promising one fixed technology or legal basis. The React page remains static and adds no script, request, cookie or client-side state.

**Verification:** TDD RED confirmed that the page still named Admitad and lacked Awin's official privacy and opt-out destinations. A second RED exposed missing mobile word wrapping for long legal terms and policy URLs. GREEN passes 140 frontend tests across 34 files, including the focused disclosure and mobile-wrap contracts. All 45 API tests, 25 maintenance tests, TypeScript and project-wide ESLint pass. The production build completed and prerendered all 230 routes. Headless Chromium at 390 pixels confirmed the Awin heading and official links, no remaining Admitad text, no page-level horizontal overflow, and no console or page errors.

**Rollback:** Restore the previous section in `web-app/src/pages/Privacy.tsx` and remove `web-app/src/pages/Privacy.test.tsx`. That rollback would knowingly restore an inaccurate provider disclosure and is not recommended.

## 2026-07-24T17:57:00+02:00 - Remove the unconnected Admitad site verifier

**Context:** The repository and live HTML contained an Admitad site-verification meta tag added in December 2025. Git history showed that an Admitad disclosure and affiliate labels were introduced around the same period, but no Admitad tracking URL, script or programme-specific placement was ever committed. Current tracked affiliate links use Awin domains, while the remaining direct brand URLs contain no Admitad attribution mechanism.

**Decision:** Remove only the `verify-admitad` meta tag and its token from `web-app/index.html`. Preserve the unrelated Impact site-verification tag, the active Awin links, and historical references in this decision log. Add a source-level regression test so future builds cannot silently reintroduce the obsolete Admitad verifier or token.

**Trade-offs:** Removing the tag ends public proof of domain control for any forgotten Admitad account, but it does not delete an account, programme membership, transaction history or balance. The tag can be restored if an active account is later recovered. Historical Git commits still contain the old verifier and disclosure, which is appropriate audit history rather than a live integration.

**Verification:** TDD RED confirmed that `index.html` still published both the verifier name and token. GREEN passes 141 frontend tests across 34 files, 45 API tests, 25 maintenance tests, TypeScript and project-wide ESLint. The production build completed and prerendered all 230 routes. Generated-output scanning found no Admitad verifier, token, disclosure or tracking reference, while the separate Impact verifier and active Awin links remained present.

**Rollback:** Restore the single Admitad meta tag to `web-app/index.html`. Do so only after confirming an active Admitad account that still requires domain verification.

## 2026-07-24T22:57:43+02:00 - Build a dog-liability topic cluster and private affiliate control workbook

**Context:** The site already had a broad pet-insurance guide, a dog-tax guide, a new-pet checklist and several active affiliate placements, but no dedicated guide for the high-intent question of dog-owner liability insurance. Guide discovery data was duplicated across the Blog index, sidebar, related-post component, sitemap and prerender scripts, which made new-guide publication error-prone. The user also wanted Awin revenue and expenses tracked carefully. The available Awin merchant tab redirected to sign-in when the publisher dashboard was opened, so no current revenue total or transaction export could be verified. Newsletter capture was explicitly deferred because it would create an ongoing publishing and data-maintenance obligation.

**Decision:** Publish `/blog/dog-liability-insurance-germany` as an independent, non-ranking guide based on current primary legal and state sources. Explain the different rules in Berlin, Hamburg, Lower Saxony, North Rhine-Westphalia and Bavaria, distinguish a duty to insure from civil liability, avoid guessed premiums and provide policy, quote and incident checklists. Create one typed `GUIDE_CATALOG` as the shared source for Blog cards, sidebar discovery, related-post selection, sitemap generation and prerender route discovery. Rank related guides by shared topics with deterministic fallbacks. Add direct contextual links to the new guide from the pet-insurance, dog-tax and new-pet pages. Keep the existing 36 discovery titles and descriptions unchanged, then add the new guide as item 37. Create a seven-sheet private Awin workbook outside version control with transaction and expense inputs, validations, formulas, model checks, source logging and an affiliate-program inventory. Mark actuals as unverified and keep the model status at FAIL until a signed-in Awin export reconciles. Add `outputs/` to `.gitignore` so private financial records cannot be committed accidentally.

**Trade-offs:** Centralizing discovery data removes duplication but makes the catalogue a shared dependency of both the application and build scripts. Focused contracts now protect route extraction, catalogue uniqueness, Blog grouping and canonical emergency routes. The state comparison is deliberately not a substitute for all 16 state laws, and official rules can change. The workbook displays formula zeroes while empty, but a prominent warning states that they mean no rows are loaded rather than zero revenue. No revenue chart is included because plotting unverified zeroes would be misleading. The Awin session must be restored before actuals can be loaded.

**Verification:** TDD RED reproduced the missing guide, route, catalogue entry, contextual links and sidebar behavior before each implementation. GREEN passes 152 frontend tests across 39 files, 45 API tests and 25 maintenance tests. Project-wide ESLint and whitespace checks pass. The production build found 37 guide routes, generated a 230-URL sitemap and prerendered all 231 application routes. The generated liability page contains the expected canonical, description, Article schema and FAQ schema. Headless Chromium at 390 pixels found no page-level horizontal overflow, kept the H1 within the 20-to-370-pixel content bounds, confined the wide state table to an intentional scroll container, measured all three owner-task links at 66 pixels high and reported no console or page errors. All seven workbook sheets were rendered and inspected; formula scanning found no spreadsheet errors, while the model correctly remains FAIL because the Awin source is not verified. Temporary screenshots, workbook previews and inspection files were moved to recoverable Trash, and the local preview port was confirmed closed.

**Production rollout:** No commit, push or deployment is included. After the normal release, submit or inspect the new canonical URL in Search Console and measure impressions, clicks and query coverage over a complete 28-day window. After the next Awin login, export a defined reporting period, paste the original transaction rows, reconcile the checks and only then change the source status to VERIFIED.

**Rollback:** Remove the new route, page, tests, catalogue entry and the three contextual links. Restore the duplicated guide arrays and script-local route parsing only if necessary, although retaining the centralized catalogue is safer. Delete the private workbook if it is not wanted; it is ignored by Git and does not affect the application. Restoring newsletter capture is not part of this rollback because it was not implemented.

## 2026-07-25T00:19:42+02:00 - Add three first-party-verified English-speaking Leipzig practices

**Context:** Search Console recorded 29 impressions for two Plagwitz-related practice queries in the latest seven-day report, while the directory contained only ten Leipzig records and several relied on community or inferred English-language signals. A new research pass found three additional practices whose own current websites make explicit English-service claims.

**Decision:** Add Tierarztpraxis Leutzsch, Tierarztpraxis am Kirschberg and Tierärztliche Gemeinschaftspraxis Dr. Göpner & Dr. Schroth. Store the official practice and evidence pages in an optional `verification.source_urls` field so each language claim remains auditable. Mark all three records verified because the claims come directly from the practices: Leutzsch names multiple English-speaking clinicians, Kirschberg invites clients to request an English appointment, and Dr. Göpner & Dr. Schroth identifies a veterinarian who conducts full consultations in fluent general and medical English. Do not add Dr. Christine Fabritius or Dr. Fränze Hering because the available English-language evidence was community or directory supplied rather than first party.

**Trade-offs:** The source field is present only on newly researched records until older entries are re-verified. A first-party language claim confirms that English service is offered, but it does not guarantee that a particular clinician is available at every appointment. Coordinates are derived from current OpenStreetMap address results and should be rechecked if a practice moves.

**Verification:** TDD RED confirmed that all three records and their first-party sources were absent. GREEN passes all 155 frontend tests across 40 files, project-wide ESLint and whitespace validation. The dataset export contains 253 records, including 13 in Leipzig, with no duplicate IDs. The production build generated a 233-URL sitemap and prerendered all 234 application routes. The Leipzig city page and the new Leutzsch, Grünau-Mitte and Reudnitz-Thonberg district pages contain their matching practice records, and the temporary preview server closed cleanly. An unrelated pre-existing duplicate Düsseldorf address remains outside this change.

**Rollback:** Remove the three records, remove the focused data test and remove the optional `source_urls` field from the Vet type. This returns the directory to 250 records without affecting routes or application logic.

## 2026-07-25T00:44:08+02:00 - Distinguish official website evidence from community confirmation

**Context:** The three newly added Leipzig practices were verified through explicit statements on their own websites, but the existing card presentation described every verified record as community verified. That wording incorrectly implied an independent pet-owner confirmation and repeated an unsupported claim about analyzing thousands of reviews.

**Decision:** Add an explicit `verification.evidence_type` field and set it to `official_website` only for the three practices with stored first-party sources. Centralize all badge wording in one reusable component and one presentation utility. Display `Official Website` with an `Official Website Confirmed` explanation for those records, `Community Confirmed` for existing verified community records and `Community Listed` for unconfirmed leads. Update city summaries, district summaries and FAQ structured data so they count official and community evidence separately. Continue advising users to confirm which English-speaking clinician will be available when booking.

**Trade-offs:** Older records keep their current community classification until their sources are individually re-audited. The new evidence field is optional so this correction does not force an unsupported bulk migration. A first-party claim still is not an independent service test, which is why the label identifies the evidence source rather than promising availability.

**Verification:** TDD RED reproduced the incorrect wording in the shared card, city card, district card and generated Leipzig copy. GREEN passes all 161 frontend tests across 40 files and project-wide ESLint. The production build generated the 233-URL sitemap and prerendered all 234 routes. Chromium at 390 pixels found exactly three official badges and ten community-confirmed badges on the Leipzig page, no legacy tooltip text, no horizontal overflow, no badge outside the viewport and no console or page errors. The screenshot was inspected and moved to recoverable Trash, the preview server stopped and port 4174 closed.

**Rollback:** Revert this change to return to commit `32e99d0`. That restores the previous single verified label but also restores the misleading community attribution.

## 2026-07-25T00:58:19+02:00 - Expand first-party English-vet coverage beyond the largest hubs

**Context:** The directory had no records in Bonn, Karlsruhe or Gelsenkirchen, only three in Hannover and only two in Bremen. A nationwide research pass found seven practices whose own current websites explicitly state that English service is available. The same pass found stronger first-party evidence for four existing records and identified an incorrect Munich postcode. One Bremen candidate treats exotic pets, zoo animals and wildlife rather than operating as a general dog-and-cat practice.

**Decision:** Add Medivet Hannover, TierStadt Nürnberg, Medivet Gelsenkirchen, Tierarztpraxis Dr. Antonia Klaus in Bonn, Kleintierzentrum Arndt in Karlsruhe, Kleintierpraxis Sindelfingen and Tierarztpraxis Klein Mexiko in Bremen. Store the language-evidence page for every record and classify each as `official_website`. Add an optional `practice_focus` field and display it prominently on directory cards so the Bremen listing cannot be mistaken for general companion-animal care. Upgrade the existing Millerntor Hamburg, Kleintierzentrum Oberkassel, Medivet Bremen and Munich Maul and Herget records to official evidence. Correct the Munich address to the practice-published postcode `81669`.

**Trade-offs:** First-party evidence confirms that a practice offers English service, but it does not guarantee that an English-speaking clinician is available for every appointment. Users should still confirm availability when booking. The specialist field is optional and currently used only where omitting the scope would materially mislead users. Dortmund and Essen leads remain unpublished because only third-party language claims were found.

**Verification:** TDD RED produced 13 failures for the missing records, evidence metadata, specialty label and Munich correction. Browser testing then exposed that city pages used a separate card renderer, so a second RED test captured the missing Bremen specialty warning before the label was moved into one reusable component shared by both renderers. GREEN passes 176 frontend tests across 40 files, 45 API tests, 25 maintenance tests, project-wide ESLint and whitespace validation. The API allowlist is synchronized with all 260 active, unique practice IDs, including three Leipzig IDs that the previous release had omitted. OpenStreetMap address results supplied the new coordinates and district assignments. The production build generated a 245-URL sitemap and prerendered all 246 application routes. Chromium at 390 pixels returned HTTP 200 for all seven new city routes, found each new practice and its Official Website badge, found the Bremen specialist label and scope, reported no horizontal overflow, console errors, page errors or failed resources. The inspected screenshot and temporary QA directories were deleted, the preview server stopped and port 4174 closed.

**Rollback:** Revert the release commit to restore production commit `b3222f8`. This removes the seven listings and specialty label, restores the previous evidence classifications and returns the Munich record to its prior address.

## 2026-07-25T01:29:00+02:00 - Add a community-confirmed English-speaking Dortmund practice

**Context:** Dortmund had no directory record after a Ruhr research pass. The current website for Tierarztpraxis Dr. Friederike Lawrence-Mayfeld confirms the practice identity, address, telephone number and appointment model, but it does not advertise English service. A Dortmund community recommendation explicitly identifies Dr. Lawrence-Mayfeld as English-speaking and able to issue EU pet passports.

**Decision:** Add the practice as a verified community confirmation with `verification.evidence_type` set to `community`. Store both the official practice page and the community evidence URL, and phrase the English signal as a community report that users should reconfirm while booking. Do not display the stronger `Official Website` badge because the practice has not published a first-party English-service claim.

**Trade-offs:** A specific community recommendation is weaker and more time-sensitive than an explicit statement from the practice. The listing therefore identifies the named veterinarian and the interface advises users to reconfirm staff availability. This approach improves Dortmund coverage without misrepresenting the evidence source.

**Verification:** TDD RED confirmed the Dortmund record was absent. A second RED from the API suite identified the required confirmation and reporting allowlist update. GREEN passes 177 frontend tests across 40 files, 45 API tests, 25 maintenance tests, TypeScript, project-wide ESLint and whitespace validation. The production build exported 261 unique records, generated a 247-URL sitemap and prerendered all 248 application routes. The generated Dortmund page contains one practice, labels it `Community Confirmed`, distinguishes it from official website evidence in the page copy and structured data, and links to a dedicated Wellinghofen district route.

**Rollback:** Remove the `dortmund-lawrence-mayfeld` object from `web-app/src/data/vets.json`, remove its focused expectation from `web-app/src/data/vets.test.ts` and remove this decision entry. This returns the directory to 260 practices.

## 2026-07-25T01:51:31+02:00 - Upgrade Dr. Fricke to first-party English evidence

**Context:** The existing Dr. Cornelia Fricke record in Leipzig was marked verified and claimed that the website listed German and English, but it did not store the supporting URL or identify the evidence as first party. The practice currently publishes a complete official English-language team page.

**Decision:** Classify the existing `Leipzig-2` record as `official_website`, store the official English team page as its evidence source, replace the vague language signal with a precise first-party statement and refresh the scan date. Do not add a duplicate practice or imply that a particular clinician is always available.

**Trade-offs:** An English website is strong evidence that the practice communicates with English-speaking clients, but it does not guarantee English availability for every appointment. The directory continues to advise users to confirm availability when booking.

**Verification:** TDD RED failed because the existing record lacked `evidence_type` and `source_urls`. GREEN passes 178 frontend tests across 40 files, all 45 API tests, all 25 maintenance tests and project-wide ESLint. The production build exported 261 records, generated a 247-URL sitemap and prerendered all 248 application routes.

**Rollback:** Remove `evidence_type` and `source_urls` from `Leipzig-2`, restore its previous language signal and scan date, and remove the matching test expectation. This would return the record to an unauditable generic verification state.

## 2026-07-25T02:08:13+02:00 - Add first-party English-vet coverage in four unserved cities

**Context:** The directory had no records in Münster, Mannheim, Aachen or Kiel. A first-party evidence search found four current practices whose own websites provide explicit English-language evidence: Medivet Münster lists English among the team languages, Kleintierpraxis Wendel lists English among its consultation languages, Koch + Kollegen names an English-speaking veterinarian, and AniCura Kiel provides both a location-specific English clinic page and an English registration form.

**Decision:** Add one `official_website` record in each city with the precise evidence URL, current practice contact details and OpenStreetMap-derived coordinates. Phrase each signal narrowly around what the source proves. Do not claim that a particular clinician is always available, and do not add the weaker Bochum, Wuppertal or Freiburg candidates whose English evidence remains third party.

**Trade-offs:** Team languages and English onboarding material are strong first-party evidence, but staffing can change and an English page does not guarantee English availability at every appointment. Users should still confirm English availability when booking. The AniCura Kiel evidence confirms English client support through the clinic's own English materials without naming a specific English-speaking clinician.

**Verification:** TDD RED produced four missing-record failures. The API allowlist RED then failed on the four new IDs and was synchronized explicitly. GREEN passes 182 frontend tests across 40 files, all 45 API tests, all 25 maintenance tests and project-wide ESLint. The production build exported 265 unique records, generated a 255-URL sitemap and prerendered all 256 application routes. The four new city pages each render the correct practice with an `Official Website` evidence badge, and the temporary preview port closed cleanly.

**Rollback:** Remove the four records from `web-app/src/data/vets.json`, remove their expectations from `web-app/src/data/vets.test.ts`, remove their IDs from `api/valid_vet_ids.json` and remove this decision entry. Regenerate the sitemap and exported database afterward.

## 2026-07-25T02:25:05+02:00 - Add seven directly verifiable English-speaking practices

**Context:** The next directory expansion was limited to practices whose own current websites explicitly state that English service is available. This avoids publishing additional community-only candidates while replies from the outreach batch are pending. A nationwide first-party search found seven practices that met the evidence threshold and covered previously unserved cities or nearby regional gaps.

**Decision:** Add Kleintierpraxis im Dichterviertel in Erfurt, Tierarztpraxis Kerstin Gemmer in Meerbusch, Tierarztpraxis Dr. Pfaffernoschke in Gauting, Kleintierpraxis Dr. Winkler & Dr. Messemer in Seeheim-Jugenheim, Kleintierpraxis Dr. Michael Wenz in Neu-Isenburg, Tierarztpraxis Schmitten im Taunus and Kleintierpraxis Gangelt. Classify each record as `official_website`, store the exact first-party English-language evidence URL and use the current practice-published contact details. Use OpenStreetMap address results for map coordinates. Keep the language claim narrow and continue advising users to confirm English availability when booking.

**Trade-offs:** A current first-party statement is strong evidence that English service is offered, but it does not guarantee that an English-speaking clinician is available for every appointment. Small practices can change staffing or opening arrangements without notice, so every record retains the scan date and source URL. The Meerbusch coordinate resolves to the shared building at the published address rather than a practice-specific map object.

**Verification:** TDD RED produced seven missing-record failures before data was added. The API allowlist test then failed on the same seven IDs and was synchronized explicitly. GREEN passes 189 frontend tests across 40 files, all 45 API tests, all 25 maintenance tests and project-wide ESLint. The production build exported 272 records, generated a 269-URL sitemap and prerendered all 270 application routes. Each of the seven new city pages exists in the build and renders an `Official Website` badge. The temporary preview server stopped and port 4174 closed.

**Rollback:** Remove the seven records from `web-app/src/data/vets.json`, remove their expectations from `web-app/src/data/vets.test.ts`, remove their IDs from `api/valid_vet_ids.json` and remove this decision entry. Regenerate the sitemap and exported database afterward.

## 2026-07-25T02:32:50+02:00 - Add six more current first-party English-service records

**Context:** A second first-party-only research pass found current explicit English-service statements for practices in five previously unserved cities and one additional specialist practice in Meerbusch. The same pass identified a seemingly suitable Oldenburg practice, but its official website states that treatment currently occurs only at two other locations, so it was excluded.

**Decision:** Add Tierarztpraxis Dr. Luke Kerkman in Gevelsberg, Tierarztpraxis am Vogelsfeldchen in Leverkusen, Kleintierklinik Frankenthal, Kleintierpraxis Dr. Trixi Hollwich in Bad Tölz, AniCura Kleintierzentrum Weingarten and Kleintierspezialisten Meerbusch. Classify each record as `official_website`, store the exact first-party evidence page and phrase the English signal according to what the practice publishes. Keep the Weingarten street-level OpenStreetMap coordinate together with the exact official address and a practice-specific Google Maps query because the geocoder does not expose a named building result.

**Trade-offs:** The Bad Tölz page addresses English-speaking clients directly but does not identify a particular clinician, and the Frankenthal clinic offers a multilingual colleague as an interpreter rather than promising that every treating veterinarian speaks English. The records state only the supported level of service and users should still confirm arrangements when booking. Adding a second Meerbusch practice improves choice but does not expand the city count.

**Verification:** TDD RED produced six missing-record failures, followed by the expected API allowlist mismatch. GREEN passes 195 frontend tests across 40 files, all 45 API tests, all 25 maintenance tests and project-wide ESLint. The production build exported 278 records, generated a 280-URL sitemap and prerendered all 281 application routes. Each affected city page exists and contains the official-evidence presentation. The preview server stopped and port 4174 closed.

**Rollback:** Remove the six records from `web-app/src/data/vets.json`, remove their expectations from `web-app/src/data/vets.test.ts`, remove their IDs from `api/valid_vet_ids.json` and remove this decision entry. Regenerate the sitemap and exported database afterward.

## 2026-07-25T03:02:22+02:00 - Link every verified city from the homepage

**Context:** Search Console showed that recently added city pages were discoverable through the sitemap but lacked direct crawlable homepage links. The homepage linked only five popular city pages, while the broader city filter used buttons rather than links. This left 54 verified city directories without a direct internal-link path from the homepage.

**Decision:** Add a reusable, compact city-directory component beneath the popular city shortcuts. Derive its alphabetized city list from active verified records at module load time and use the canonical `slugify` utility for every route. Render all city destinations as real React Router links inside a native disclosure so crawlers receive the full link graph in prerendered HTML while the mobile interface stays compact.

**Trade-offs:** The five popular cities appear in both the shortcut row and the complete list. This small amount of duplication preserves fast access to high-demand cities while keeping the complete list semantically honest. The expanded list is long, but it remains collapsed by default and uses a two-column layout at 390 pixels.

**Verification:** TDD RED failed because no `All city directories` navigation existed. GREEN passes all 196 frontend tests across 40 files, all 45 API tests, all 25 maintenance tests and project-wide ESLint. The production build exported 278 records, generated a 280-URL sitemap and prerendered all 281 application routes. The generated homepage contains all 59 alphabetized city links, including Erfurt, Leverkusen, Frankenthal, Gevelsberg and Weingarten. Chromium at 390 pixels confirmed no horizontal overflow, a 44-pixel disclosure control and 44-pixel minimum link targets. The expanded layout was visually inspected.

**Rollback:** Remove `CityDirectoryLinks.tsx`, its import and invocation from `Home.tsx`, the all-city coverage test and this decision entry. This restores the previous popular-city-only homepage without changing city routes or data.

## 2026-07-25T03:22:02+02:00 - Connect every city directory to nearby verified cities

**Context:** The homepage now links to all 59 verified city directories, but city pages did not consistently connect visitors or crawlers to neighboring locations. Small-city pages sometimes displayed one larger fallback hub, while larger city pages had no city-to-city links. Visitors in cities with limited listings therefore lacked a consistent way to compare nearby options.

**Decision:** Build one module-level map of city centers from active verified practice coordinates and give every verified city its four closest other verified directories. Exclude permanently closed, unverified, zero, non-finite and out-of-range coordinate records. Use a reusable `NearbyCityLinks` component with crawlable React Router links, approximate distances, confirmed-practice counts and an urgent-care travel warning. Remove the old standalone hub button to avoid repeating the same destination, while retaining the factual hub reference in generated prose where it is useful.

**Trade-offs:** A city center is the average of its verified practice coordinates rather than a municipal boundary or town hall, so displayed distances are explicitly approximate. In sparsely covered regions, the fourth closest directory can still be a substantial drive away. Showing the measured distance is more honest than hiding this limitation, and the interface advises users to call before travelling for urgent care.

**Verification:** TDD RED failed on the missing proximity utility and missing nearby-city navigation. GREEN passes all 200 frontend tests across 41 files, all 45 API tests, all 25 maintenance tests and project-wide ESLint. The dataset invariant confirms all 59 verified city pages receive four unique, non-self destinations. The production build exported 278 records, generated a 280-URL sitemap and prerendered all 281 routes. Static HTML inspection found four unique nearby links on every city page. Chromium at 390 pixels verified Berlin and Leverkusen with 82-pixel minimum link targets, no horizontal overflow, no out-of-viewport cards and no application console or page errors. The expanded mobile layout was visually inspected.

**Rollback:** Remove `nearbyCities.ts`, `NearbyCityLinks.tsx` and their tests, remove the module-level map and component from `CityVets.tsx`, restore the previous single `nearestHub` link block and remove this decision entry. This returns city pages to the previous one-hub behavior without changing the dataset or routes.

## 2026-07-25T13:45:28+02:00 - Publish an official-source Cologne emergency guide

**Context:** Cologne search traffic had no dedicated emergency guide even though the city has a rotating veterinary duty service and two clinics that currently publish 24-hour emergency care. Existing directory records could not support a claim that every emergency shift offers English-speaking staff. Emergency information is safety-critical and must distinguish the English language of the guide from the language availability of the service.

**Decision:** Add `/guides/emergency-vets-cologne` as one canonical, statically prerendered guide. Lead with the official Cologne duty line and its published hours, then present Vet Zentrum Köln and Tierklinik Köln-Süd with their current first-party emergency numbers, addresses and source links. Include Nordrhein Veterinary Chamber warning signs and GOT fee rules, call-ahead instructions, German phrases, and a prominent statement that English availability is not guaranteed. Add crawlable discovery links from the national emergency guide, the task-based guide catalogue and the Cologne directory. Generalize the city guide configuration to support multiple contextual guide links so Cologne can expose both emergency and public-transport guidance.

**Trade-offs:** The two clinics describe their services as 24/7, but current capacity, triage order and language coverage can change by shift. The guide therefore requires readers to call before travel and does not label either clinic as English-speaking. The official rotating service publishes coverage until 22:00, so the guide reports its exact hours and directs readers to call a 24-hour clinic outside them rather than inferring an undocumented extension.

**Verification:** TDD RED failed on the absent component, route, catalogue entry, national emergency link and Cologne city links. GREEN passes all 203 frontend tests across 41 files, all 45 API tests, all 25 maintenance tests, project-wide ESLint and whitespace validation. The production build exported 278 records, generated a 281-URL sitemap and prerendered all 282 application routes. The Cologne static HTML contains the exact canonical URL, official duty telephone link and Cologne directory link. Chromium at 390 pixels found no horizontal overflow, rendered all three emergency telephone targets at 48 pixels high, confirmed the English-availability caveat and produced no console errors. The full-page screenshot was visually inspected and deleted, the preview server stopped and port 4174 closed.

**Rollback:** Revert the unpublished changes to return to commit `3589cf8`. This removes the Cologne guide, its internal links and sitemap entry, and restores the previous single-link city guide configuration.

## 2026-07-25T14:35:10+02:00 - Add eight current first-party English-service listings

**Context:** A nationwide research pass found eight practices whose current official websites explicitly support an English-language listing. Five Medivet locations publish English as a team language, Tierarztpraxis Hofheim directly offers its services to English-speaking clients, AniCura Lörrach names two current English-speaking veterinarians, and AniCura Karlsruhe publishes an English-treatment statement for Dr. Marie Gilles. Exact-name, address and website checks found no duplicate of these practices in the directory.

**Decision:** Add Medivet Hoppegarten, Medivet Elmshorn, Medivet Unterhaching, Medivet Bergedorf, Medivet München Westkreuz, Tierarztpraxis Hofheim - Dagmar Vegner, AniCura Kleintierzentrum Lörrach and AniCura Karlsruhe. Classify each record as `official_website`, store the exact first-party language-evidence page, use current published contact details and use OpenStreetMap address results for coordinates. State that the Lörrach and Karlsruhe evidence is clinician-dependent and tell users to request an English-speaking veterinarian when booking. Do not promote the weaker Wuppertal, Kassel or Freiburg leads, whose English evidence remains third party or community-only.

**Trade-offs:** Practice-wide team-language statements are strong current evidence but cannot guarantee English availability on every shift. The two AniCura records are narrower because the official evidence names specific clinicians, so their listing copy preserves that limitation. The new Hoppegarten record changes Berlin's nearest-city recommendations, and the four newly covered cities increase the directory city count from 59 to 63.

**Verification:** TDD RED produced eight missing-record failures. The API allowlist test then failed on the same eight IDs and was synchronized explicitly. GREEN passes all 211 frontend tests across 41 files, all 45 API tests, all 25 maintenance tests and project-wide ESLint. All eight official evidence URLs return HTTP 200. The production build exported 286 records, generated a 293-URL sitemap and prerendered all 294 application routes. Every affected static city page contains the intended practice and an `Official Website` evidence badge. The prerender preview server closed and port 4174 is free. Duplicate analysis found no duplicate involving any new record; one pre-existing Düsseldorf address duplicate remains outside this change.

**Rollback:** Revert the new records, their data expectations, the synchronized API allowlist IDs, the generated sitemap and this decision entry, or return to commit `874b64d`. Rebuild afterward to restore the previous 278-record, 59-city export.

## 2026-07-26T01:10:00+02:00 - Publish the official Dresden emergency-duty pathway

**Context:** Dresden had no dedicated English emergency guide. The City of Dresden currently directs small-animal emergencies to Saxony's statewide rotating duty service and publishes its central telephone number, live practice lookup, night coverage, weekend coverage and public-holiday availability. A static clinic recommendation would become unsafe when the rota changes.

**Decision:** Add `/guides/emergency-vets-dresden` as a canonical, statically prerendered guide. Lead with the Saxony duty number `01805 84 37 36`, link directly to `vetnotdienst.de`, require readers to listen to the full recorded announcement and call before travelling, and publish only the hours supported by Dresden's current official material. Include official warning signs, federal GOT fee guidance, essential German phrases, and a clear statement that English availability is not guaranteed. Add crawlable links from the Dresden directory, the national emergency guide and the guide catalogue.

**Trade-offs:** The rotating service provides a safer current pathway than a saved clinic address, but it cannot promise that a particular practice, clinician or English-speaking team member will be available. The page therefore does not name a permanent receiving clinic or claim English service.

**Verification:** TDD RED failed because the Dresden guide component did not exist. GREEN passes all 239 frontend tests across 48 files and project-wide ESLint. The production build exported 291 records, generated a 308-URL sitemap and prerendered all 309 application routes. Static HTML contains the canonical metadata and crawlable Dresden links from the city directory, guide hub and national emergency guide. All three critical official sources return HTTP 200. A 390-pixel browser check found no horizontal overflow, kept both emergency actions at least 48 pixels high, hid the desktop sidebar and produced no console or page errors. Preview tabs closed, the temporary browser stopped and port 4174 is free.

**Rollback:** Revert this change or return to commit `4c4981c`. This removes the Dresden guide, route, internal links, catalogue entry, generated sitemap entry and this decision record.

## 2026-07-26T01:30:00+02:00 - Publish the Nuremberg critical-emergency pathway

**Context:** Nuremberg had no dedicated English emergency guide. Tierklinik Nürnberg Hafen's current first-party website publishes a 24/7 emergency pathway, but explicitly restricts out-of-hours staffing to acute, life-threatening cases. It also states that telephone advice is unavailable outside regular opening hours, admission is decided by the duty veterinarian and longer waits can occur.

**Decision:** Add `/guides/emergency-vets-nuremberg` as a canonical, statically prerendered guide. Publish the clinic's exact address and regular opening hours, use directions rather than a misleading after-hours call-to-action for critical cases, and label the telephone action for regular opening hours only. State repeatedly that 24/7 access is restricted to acutely life-threatening cases. Include current first-party source links, federal emergency warning signs, GOT fee guidance, essential German phrases and a clear statement that English availability is not guaranteed. Add crawlable links from the Nuremberg directory, national emergency guide and guide catalogue.

**Trade-offs:** The clinic is a concrete 24/7 destination for the most serious cases, but it is not safe to represent it as an unrestricted walk-in service. The guide prioritises the clinic's current triage limits over a broader marketing claim, and sends stable non-critical cases back to their regular veterinarian's current duty instructions.

**Verification:** TDD RED failed because the Nuremberg guide component did not exist. GREEN passes all 242 frontend tests across 49 files and project-wide ESLint. A fresh production build exported 291 records, generated a 309-URL sitemap and prerendered all 310 application routes. The first full build had one transient homepage readiness timeout; a fresh rebuild without code changes rendered the homepage and all other routes successfully. Static HTML contains the canonical metadata and crawlable Nuremberg links from the city directory, guide hub and national emergency guide. All three critical first-party and federal sources return HTTP 200. A 390-pixel browser check found no horizontal overflow, kept both primary emergency actions at least 48 pixels high, hid the desktop sidebar and produced no console or page errors. The preview process stopped and port 4174 is free.

**Rollback:** Revert this change or return to commit `8010398`. This removes the Nuremberg guide, route, internal links, catalogue entry, generated sitemap entry and this decision record.

## 2026-07-26T01:46:54+02:00 - Publish the official Karlsruhe emergency-duty pathway

**Context:** Karlsruhe had no dedicated English emergency guide. The City of Karlsruhe currently publishes a 24-hour veterinary duty number, while the linked regional service explains that a recording identifies the current duty veterinarian and that callers must contact that practice before travelling. Kleintierzentrum Karlsruhe-Durlach separately publishes daily emergency coverage from 07:00 to 22:00 and states that Karlsruhe has no fixed 24-hour clinic.

**Decision:** Add `/guides/emergency-vets-karlsruhe` as a canonical, statically prerendered guide. Lead with the municipal duty number `0721 49 55 66`, explain the rotating recorded-announcement workflow and require readers to call the assigned practice before travelling. Present the Durlach centre only for its published 07:00 to 22:00 coverage at Bergwaldstraße 30. Include official warning signs, federal GOT fee guidance, essential German phrases and a clear statement that English availability is not guaranteed. Add crawlable links from the Karlsruhe directory, national emergency guide and guide catalogue.

**Trade-offs:** The rotating line is the safest round-the-clock pathway, but it cannot promise a fixed destination, a particular clinician or English coverage. The Durlach centre provides a stable daytime and evening location, but describing it as a fixed 24-hour clinic would conflict with its current first-party guidance. The page keeps those services separate.

**Verification:** TDD RED failed first on the missing guide component, then on the missing route, catalogue entry and discovery links. Focused GREEN passes all 67 tests across the six affected test files. The full suite passes all 245 frontend tests across 50 files, project-wide ESLint passes, and the production build exports 291 records, generates a 310-URL sitemap and prerenders all 311 application routes. All five critical official and first-party source URLs return HTTP 200. Static HTML contains the canonical metadata, duty telephone link and Karlsruhe directory link. Chromium at 390 pixels found no horizontal overflow, kept the two primary emergency actions at 48 and 50 pixels high, hid the desktop sidebar and produced no console or page errors. The preview browser and server closed, and port 4174 is free.

**Rollback:** Revert this change or return to commit `23ebe2e`. This removes the Karlsruhe guide, route, internal links, catalogue entry, generated sitemap entry and this decision record.

## 2026-07-26T02:07:29+02:00 - Publish the official Bonn member-practice emergency rota

**Context:** Bonn had no dedicated English emergency guide. The Nordrhein Veterinary Chamber links to Bonn's current veterinary representation-circle rota and confirms that Bonn has no central emergency number. The local service publishes exact Wednesday, Friday, weekend and public-holiday coverage, but restricts access to patients of its member practices. A Bonn member practice separately identifies Tierklinik Köln-Süd as the nearest clinic for particularly severe cases.

**Decision:** Add `/guides/emergency-vets-bonn` as a canonical, statically prerendered guide. Make the live Bonn rota the primary action, require readers to call the displayed practice before travelling and place the member-patient restriction before the detailed instructions. Publish the exact rota hours and direct Monday, Tuesday and Thursday readers to their own veterinarian. Present Tierklinik Köln-Süd in a separate fallback section with its current 24-hour emergency number, address and first-party source. Include chamber warning signs, federal GOT fee guidance, payment rules, essential German phrases and a clear statement that English availability is not guaranteed. Add crawlable links from the Bonn directory, national emergency guide and guide catalogue.

**Trade-offs:** The live rota is safer than a static practice address, but it excludes pets that are not registered with a member practice and provides no citywide phone number. The Cologne clinic provides a documented severe-case fallback around 30 kilometres away, but travel time and current capacity can vary. The page therefore requires calling when possible and does not describe Bonn itself as having a fixed 24-hour service.

**Verification:** TDD RED failed first on the missing guide component, then on the missing route, catalogue entry and discovery links. Focused GREEN passes all 69 tests across the six affected test files. The full suite passes all 248 frontend tests across 51 files, project-wide ESLint passes, and the production build exports 291 records, generates a 311-URL sitemap and prerenders all 312 application routes. All four critical official and first-party source URLs return HTTP 200. Static HTML contains the canonical metadata, current-rota action, Cologne telephone link and Bonn directory link. Chromium at 390 pixels found no horizontal overflow, kept all three emergency actions at least 48 pixels high, displayed the member-only warning, hid the desktop sidebar and produced no console or page errors. The preview browser and server closed, and port 4174 is free.

**Rollback:** Revert this change or return to commit `7a84fa0`. This removes the Bonn guide, route, internal links, catalogue entry, generated sitemap entry and this decision record.

## 2026-07-26T02:22:22+02:00 - Publish the official Münster 2026 emergency calendar workflow

**Context:** Münster had no dedicated English emergency guide. The Westfalen-Lippe Veterinary Chamber currently links a Münster duty calendar updated on 4 June 2026 and a separate participating-practice list with phone numbers and addresses. The calendar uses practice names and abbreviations rather than a central citywide number. Chamber-linked Münster instructions require telephone registration, state that house visits are unavailable and tell owners to arrange transport.

**Decision:** Add `/guides/emergency-vets-muenster` as a canonical, statically prerendered guide. Make the official 2026 calendar the primary action, require readers to match the date against the chamber-linked participating-practice list and call before travelling, and avoid copying a daily practice into static site content. Publish the chamber's 08:00 to 08:00 duty-day handover, own-vet voicemail route, transport requirement, immediate-cash-payment caveat, warning signs, federal GOT rules, German phrases and an English-availability warning. Add crawlable links from the Münster directory, national emergency guide and guide catalogue.

**Trade-offs:** The chamber calendar is more current and safer than a copied practice name, but its abbreviations require a second lookup. The practice list currently linked by the chamber is marked 10 June 2025, so the guide discloses that date and requires telephone confirmation. The page does not infer a fixed 24-hour clinic or a language guarantee.

**Verification:** TDD RED failed first on the missing guide component, then on the missing route, catalogue entry and discovery links. Focused GREEN passes all 71 tests across the six affected test files. The full suite passes all 251 frontend tests across 52 files, project-wide ESLint passes, and the production build exports 291 records, generates a 312-URL sitemap and prerenders all 313 application routes. All five critical official and federal source URLs return HTTP 200. Static HTML contains the canonical metadata, official 2026 calendar action and Münster directory link. The in-app browser at 390 pixels found no horizontal overflow, kept all four primary source actions at least 48 pixels high, displayed the calendar cross-reference warning, hid the desktop sidebar and produced no console errors. The preview tab and server closed, and port 4174 is free.

**Rollback:** Revert this change or return to commit `5f38fbc`. This removes the Münster guide, route, internal links, catalogue entry, generated sitemap entry and this decision record.

## 2026-07-26T02:54:38+02:00 - Track successful deployments independently and retry prerender failures

**Context:** The first deployment of the Münster guide checked out commit `e5c18d9`, then failed because two unchanged Berlin district routes exceeded the prerender readiness timeout. The VPS poller compared `origin/main` with the checked-out repository HEAD, so the failed deployment appeared current and could not retry automatically. A manual rerun completed all 313 routes, proving that the route failures were transient. Additional local stress testing under heavy unrelated CPU load reproduced the same readiness timeouts across otherwise healthy routes.

**Decision:** Keep the existing strict prerender readiness checks, but queue first-pass route failures and retry only those routes once, sequentially, after the concurrent pass finishes. Persistent failures still fail the build. Record the deployed commit in an atomic, owner-readable success marker only after the build, production copy and live health check complete. Make the VPS poller compare `origin/main` with that success marker rather than repository HEAD, so a failed deployment remains eligible for the next timer run. Preserve the existing deployment lock and expose test-only path overrides without changing production defaults.

**Trade-offs:** A transient failure adds one sequential attempt for the affected route, so a degraded build can take longer. This is safer than increasing every route's timeout or rerendering all 313 pages. A missing or invalid marker deliberately triggers a deployment, including the first run after installation. The marker adds one small piece of host state, but its atomic replacement prevents partial SHAs and it contains no credentials.

**Verification:** TDD RED produced five intended failures covering the retry queue, persistent route failure, post-health-check marker ordering, a stale marker and retry after a failed deploy. Focused GREEN passes all 12 reliability tests. The complete frontend suite passes all 256 tests across 53 files, project-wide ESLint passes, all three shell scripts pass `bash -n`, and whitespace validation passes. A direct browser diagnostic of a timed-out local route found the correct canonical, complete content and no console errors, confirming resource contention rather than broken page code. Temporary browser and preview processes were closed and port 4174 is free.

**Rollback:** Revert this change or return to commit `e5c18d9`. Restore `/usr/local/bin/esv-poll-deploy.sh` from that commit and remove `/home/englishspeaking/.esv-last-successful-deploy` if the marker-based poller must be fully removed.

## 2026-07-26T13:35:50+02:00 - Publish the Mainz live-rota and Hofheim fallback workflow

**Context:** Mainz had no dedicated English emergency guide. The City of Mainz links residents to a daily veterinary rota for Mainz and the surrounding area, but the rota does not publish one universal set of service hours. Its daily practice can change, so copying the current entry into static content would become unsafe. Tierklinik Hofheim separately publishes a staffed 24-hour emergency department with different arrival instructions for weekdays, nights and weekends.

**Decision:** Add `/guides/emergency-vets-mainz` as a canonical, statically prerendered guide. Make the Mainz city-linked rota the primary action, require readers to match the current date and call the listed practice before travelling, and do not publish a dated receiving practice as static content. Present Tierklinik Hofheim as a separate out-of-city fallback with its address, weekday telephone window, direct-arrival rule for nights and weekends, live capacity light and species limits. Include emergency warning signs, federal GOT fee guidance, essential German phrases and a clear statement that English availability is not guaranteed. Add crawlable links from the Mainz directory, national emergency guide and guide catalogue.

**Trade-offs:** The Mainz rota is the safest current local pathway, but it cannot guarantee fixed hours, current capacity or English coverage. Hofheim publishes 24-hour emergency staffing, but its out-of-hours service is limited to life-threatening patients, it does not treat birds or reptiles, its telephone is not staffed at night or on weekends and travel from Mainz is required. The page keeps these two pathways separate and tells readers to use live first-party instructions.

**Verification:** TDD RED failed first on the absent guide, route, catalogue entry and discovery links. Focused GREEN passes all 70 tests across the five affected test files. The full suite passes all 259 frontend tests across 54 files, project-wide ESLint passes, whitespace validation passes and all five critical source URLs return HTTP 200. The production build exported 291 records, generated a 313-URL sitemap and prerendered all 314 application routes. Chromium at 390 pixels returned HTTP 200, found no horizontal overflow, kept the primary action at 48 pixels, confirmed the canonical and Article schema, and produced no console or page errors. The full mobile page was visually inspected, the screenshot was deleted, the preview server stopped and ports 4174 and 4175 are free.

**Rollback:** Revert this change or return to commit `1cb27d0`. This removes the Mainz guide, route, internal links, catalogue entry, generated sitemap entry and this decision record while preserving the deployment-reliability hardening.

## 2026-07-26T14:06:00+02:00 - Add explicit English-speaking Wiesbaden practices and separate government evidence

**Context:** Wiesbaden had one community-confirmed listing, while current first-party and government veterinary sources supported stronger, practice-specific additions. Tiergesundheitszentrum Wiesbaden-Bierstadt explicitly states that its team speaks English. Tierklinik Hofheim explicitly publishes "English spoken" and had a stale address in the directory. The U.S. military Veterinary Medical Center Europe directory states that all veterinarians in its host-nation list speak English and includes Tierdermatologie Dr. Wildermuth, whose current practice website confirms the same specialist practice and address.

**Decision:** Add Tiergesundheitszentrum Wiesbaden-Bierstadt as an Official Website listing and Tierdermatologie Dr. Wildermuth as a Government Listed specialist practice. Add `government_source` as a distinct evidence type with its own `Government Listed` badge, tooltip, city counts, summaries and FAQ language. Do not convert government evidence into a practice claim or community report. Keep AniCura Wiesbaden Schierstein community-confirmed, while correcting its current name, district, full address and website. Correct Tierklinik Hofheim to its current address, telephone number, explicit English page and 24-hour emergency page. Synchronize the API allowlist, including five earlier verified records that the canonical dataset test revealed were missing.

**Trade-offs:** The Tiergesundheitszentrum statement is current and first-party, but it cannot guarantee a particular English-speaking clinician on every shift. The Dr. Wildermuth language claim comes from a February 2024 government veterinary directory rather than the practice itself, so the UI identifies that source separately and tells readers to confirm current staff availability. The AniCura record remains community-confirmed because its current first-party pages do not explicitly identify English-speaking staff.

**Verification:** TDD RED produced eight intended failures for the missing records, stale data and missing government evidence state. The focused GREEN suite passes 99 tests. A later browser inspection exposed a separate FAQ explainer omission; its regression test failed before the copy fix and then passed. The complete frontend suite passes all 268 tests across 54 files, project-wide ESLint passes, all 45 API tests pass and all 25 maintenance tests pass. Five current first-party pages return HTTP 200. The production build exports 293 records, generates a 315-URL sitemap and prerenders all 316 application routes. At 390 pixels, the Wiesbaden page shows three practice cards and all three evidence badges without horizontal overflow or console errors; its structured FAQ explains the government evidence label. The temporary preview server stopped, the browser tab closed and port 4175 is free.

**Rollback:** Revert this change or return to commit `7ad8808`. This removes the two new Wiesbaden practices, restores the earlier Hofheim and AniCura records, removes the government evidence taxonomy and returns the API allowlist and generated sitemap to their previous state.

## 2026-07-26T14:30:00+02:00 - Allow bounded prerender concurrency for constrained verification hosts

**Context:** A final local build ran while unrelated ingestion, browser and Spotlight workloads drove machine load above 30. The default five-page prerender batches repeatedly exceeded the strict readiness timeout. Retrying prerender directly after a partial failure also reused an already overwritten `dist/index.html`, so even one-worker runs could not load unrelated routes reliably.

**Decision:** Keep the production prerender default at five workers, but accept an optional `PRERENDER_CONCURRENCY` value from 1 through 10 and reject invalid values immediately. For recovery after a partial prerender failure, rebuild a clean Vite `dist` before rerunning prerender. Use one worker for the final local verification on a constrained machine. This does not change production behavior unless an operator explicitly sets the environment variable.

**Trade-offs:** One-worker prerendering takes longer, but it reduces peak browser load and makes strict readiness verification possible on a busy workstation. The upper bound prevents accidental overload. A failed partial output still cannot be treated as reusable source; the clean compile requirement remains explicit.

**Verification:** TDD RED failed because the concurrency resolver did not exist. Focused GREEN passes all 10 prerender-readiness tests. The complete frontend suite passes all 268 tests across 54 files and project-wide ESLint passes. Starting from a fresh Vite build, `PRERENDER_CONCURRENCY=1` rendered all 316 routes without a retry or failure. The temporary Spotlight marker was deleted and is not part of the committed or deployed source.

**Rollback:** Revert the concurrency resolver and restore the hardcoded value of five, or return to commit `7ad8808`. Production behavior is already identical when `PRERENDER_CONCURRENCY` is unset.

## 2026-07-26T14:54:07+02:00 - Reverify Berlin listings from explicit first-party language statements

**Context:** Berlin had 63 active listings but none with structured first-party language evidence. Five existing practices currently publish explicit English consultation or team-language statements. Tierarztpraxis Peters had also moved from Lehderstraße to Bizetstraße, and the Hansavet and filu records linked stale or unrelated contact destinations. Tierarztpraxis Kiezfidel in Tegel was absent despite its current practice website explicitly stating that it speaks English and German.

**Decision:** Upgrade Tierarztpraxis Dr. Anja Peters, filu Veterinary Berlin Charlottenburg, Tierarztpraxis Sonnenallee, Mobile Tierarztpraxis Dr. Pascal Klunder and Tierärzteteam Hansavet to `official_website` evidence with current source URLs and contact details. Add Tierarztpraxis Kiezfidel as a sixth first-party-verified Berlin practice. Describe Kiezfidel as offering 24/7 telephone availability and emergency house calls, while keeping practice visits by appointment, rather than presenting it as a continuously open clinic. Use evidence-neutral coverage wording on mixed-evidence district pages instead of calling every listing community-sourced. Allow the maintenance reader to ingest standard LF, CRLF or mixed line endings while rejecting bare carriage returns; its atomic writer continues to emit CRLF.

**Trade-offs:** A current first-party language statement supports English communication but cannot guarantee that every clinician or shift is available in English, so visitors should still call before travelling. Kiezfidel publishes broad emergency availability, but its wording distinguishes phone and house-call access from practice opening; the directory preserves that distinction. Existing Berlin listings without equally explicit current evidence remain unchanged. Accepting both standard newline styles is less strict at read time, but avoids a broad dataset rewrite and restores the weekly confirmation workflow; write-time CRLF normalization remains unchanged.

**Verification:** TDD RED produced seven intended failures for the missing practice, stale address and absent evidence metadata, one failure for mixed-evidence district wording and two failures for the maintenance reader's line-ending compatibility. Focused GREEN passes 97 frontend trust and dataset tests. The complete frontend suite passes all 276 tests across 54 files, project-wide ESLint passes, all 45 API tests pass and all 26 maintenance tests pass. The maintenance reader successfully loads all 294 current records. All seven current first-party source URLs return HTTP 200. The production build exports 294 records, generates a 315-URL sitemap and prerenders all 316 application routes. At 390 pixels, Berlin shows 64 active practices, six Official Website badges and the new practice without horizontal overflow; Tegel shows its two practices, one official badge, evidence-neutral introduction, canonical metadata and no console errors. The temporary browser, preview server and line-ending recovery script were removed, and ports 4174 and 4175 are free.

**Rollback:** Revert this change or return to commit `c954533`. This removes the new Tegel listing and restores the five prior Berlin records, API ID manifest and this decision entry.

## 2026-07-26T17:30:00+02:00 - Reverify five major-city practices from current clinic-owned English pages

**Context:** Frankfurt, Stuttgart and Dresden had existing directory entries whose English-support evidence was generic, community-based or missing structured source metadata. Current clinic-owned pages now provide stronger evidence. Tierarztpraxis Sonja Krämer explicitly states that both veterinarians speak English. Tierarztpraxis Dr. Maike Höch, Kleintierpraxis Klaus Senger and Kleintierpraxis Dr. Ernst publish current English treatment, appointment and contact sections. Dresden VetPraxis explicitly lists English among the languages spoken. Klaus Senger's directory record also contained a former address and telephone number.

**Decision:** Upgrade those five existing records to `official_website` evidence, record their current source URLs and verification date, and replace stale contact details with the clinics' current published information. Move the Klaus Senger record to Smaragdweg 1 and update its map coordinates. Keep Cologne unchanged because the research found no clinic-owned page that explicitly supported an English-service claim.

**Trade-offs:** A current English page or explicit language statement is strong first-party evidence, but it does not guarantee that every clinician or shift will be available in English. Visitors should still call before travelling. Updating existing records improves evidence quality without increasing directory volume or creating duplicate practices.

**Verification:** TDD RED produced five intended failures for missing official evidence and stale contact fields. Focused GREEN passes all 64 dataset tests. The complete frontend suite passes all 281 tests across 54 files, project-wide ESLint passes, all 45 API tests pass in an isolated temporary environment and all 26 maintenance tests pass. All five clinic-owned source URLs return HTTP 200. The production build exports 294 records, generates a 316-URL sitemap and prerenders all 317 application routes without retries or failures. The temporary API environment and preview server were removed automatically.

**Rollback:** Revert this change or return to commit `73b2526`. This restores the earlier evidence and contact fields for the five practices and removes this decision entry.

## 2026-07-26T18:00:32+02:00 - Reverify six existing filu locations from current location pages

**Context:** Six existing filu records outside Berlin used generic, stale or unstructured English-support evidence. Current filu location pages explicitly state the team languages for Frankfurt Nordend, Hamburg Winterhuder Weg, Munich Schwabing, Munich Theresienwiese, Düsseldorf Pempelfort and Cologne Rudolfplatz. The Hamburg record still pointed to the former Mühlenkamp address, the Theresienwiese record still pointed to Lindwurmstraße, and several records lacked current telephone numbers or location-specific links.

**Decision:** Upgrade all six records to `official_website` evidence with current location-specific source URLs, phone numbers, practice names and verification dates. Correct Hamburg Winterhude to Winterhuder Weg 116 and Munich Theresienwiese to Paul-Heyse-Straße 28, with fresh geocoded map coordinates and search links. Move the Munich Schwabing record from the generic Munich district to Schwabing and publish the Saturday emergency consultation windows only where the location page states them. Do not add filu locations that are not already in the directory in this pass.

**Trade-offs:** A current first-party language statement strongly supports English communication, but it does not guarantee that every clinician or shift will be available in English. Visitors should still call before travelling. The Saturday consultation windows are not described as continuous or 24-hour emergency cover, so the directory preserves the exact limited hours. Updating existing records avoids duplicates while leaving a separate, evidence-led review of additional filu locations for a later pass.

**Verification:** TDD RED produced six intended failures for stale contact, district and evidence fields. Focused GREEN passes all 70 dataset tests. After updating Hamburg's intended trust counts, the complete frontend suite passes all 287 tests across 54 files, project-wide ESLint passes, all 45 API tests pass in an isolated temporary environment and all 26 maintenance tests pass. All six current filu location sources return HTTP 200. The production build exports 294 records, generates a 316-URL sitemap and prerenders all 317 application routes without retries or failures. Whitespace validation passes.

**Rollback:** Revert this change or return to commit `f735dc7`. This restores the previous six filu records, the former Hamburg and Munich addresses, the earlier Munich district route, the generated sitemap and this decision entry.

## 2026-07-26T18:19:14+02:00 - Add three missing filu locations with explicit English evidence

**Context:** The existing directory audit covered filu records already present in the dataset. A follow-up comparison against filu's current location pages found three active practices that were absent: Hamburg Hoheluft, Hannover List and Munich Wiener Platz. Each location publishes an explicit team-language statement that includes English, together with a current address and telephone number. filu also lists Berlin Prenzlauer Berg, but the review did not find an equally explicit location-specific English statement or complete telephone information.

**Decision:** Add Hamburg Hoheluft, Hannover List and Munich Wiener Platz as `official_website` records with current first-party source URLs, contact details, geocoded coordinates and verification date. Publish the Saturday 10:00 to 18:00 emergency consultation window for Hoheluft and Hannover List, and describe Wiener Platz only as handling emergencies during its opening hours. Synchronize the API confirmation allowlist and generate crawlable district pages for Hamburg Hoheluft and Hannover List. Exclude Berlin Prenzlauer Berg until explicit English evidence is available.

**Trade-offs:** The new records improve verified coverage without relying on reviews or chain-level assumptions. A location-page language statement still cannot guarantee a particular English-speaking clinician on every shift, so visitors should call before travelling. Wiener Platz does not publish Saturday opening or a continuous emergency service, so the directory does not imply either. Holding back Prenzlauer Berg leaves a known coverage gap but preserves the evidence standard.

**Verification:** TDD RED produced three intended missing-record failures, while the prior 70 dataset tests remained green. Focused GREEN passes all 73 dataset tests. The API synchronization test then failed on the three absent IDs and passed after the sorted manifest update. The complete frontend suite passes all 290 tests across 54 files, project-wide ESLint passes, all 45 API tests pass in an isolated temporary environment and all 26 maintenance tests pass. All three current filu source URLs return HTTP 200. The production build exports 297 records, generates a 318-URL sitemap and prerenders all 319 application routes without retries or failures. The sitemap adds only the Hoheluft and Hannover List district URLs. At a 390-pixel viewport, the Hoheluft, Hannover List and Munich Haidhausen pages show the expected records, Official Website evidence and source links with no horizontal overflow or browser console errors. The temporary preview tab and server were closed, port 4175 is free, and whitespace validation passes.

**Rollback:** Revert this change or return to commit `b4ea123`. This removes the three new records, their API IDs, the two generated district URLs, the generated sitemap changes and this decision entry.

## 2026-07-26T18:40:17+02:00 - Upgrade Frankfurt evidence without downgrading existing listings

**Context:** Several Frankfurt-area records already carried English-support signals but lacked structured source metadata. The audit initially prioritized clinic-owned statements, then expanded to clearly attributable community reports because the directory has historically accepted specific Google review and Reddit evidence. Current first-party pages explicitly identify English-speaking veterinarians at Rex Frankfurt Ostend and Tierarztpraxis Susann Gaudlitz. Frankfurt community reports specifically identify English communication at Kleintierklinik Bockenheim, Tierarztpraxis Berger and Tierarztpraxis Dr. Moormann.

**Decision:** Upgrade Rex Frankfurt Ostend and Tierarztpraxis Susann Gaudlitz to `official_website` evidence. Record Kleintierklinik Bockenheim, Tierarztpraxis Berger and Tierarztpraxis Dr. Moormann as `community` evidence, keeping those reports distinct from first-party proof and advising visitors to confirm current English availability when booking. Correct Rex's telephone number, Gaudlitz's full address and website, and Bockenheim's current official address, coordinates, phone and website. Make no removals, status reductions, evidence downgrades or weaker labels. Leave every unsupported or inconclusive listing unchanged.

**Trade-offs:** First-party staff profiles and explicit clinic statements are the strongest current evidence, but they do not guarantee the same clinician on every shift. Community reports are useful and specific, but staff and language availability can change, so those cards retain the community label and confirmation advice. Bockenheim now shares the current Juliusstraße location with the existing AniCura record; both existing records remain because the user explicitly requested an upgrade-only pass with no removal or downgrade. Dr. Moormann's existing website no longer resolves, so it remains untouched as a contact field but is not cited as evidence.

**Verification:** TDD RED produced five intended failures for missing evidence metadata and stale contact details. A separate RED-GREEN cycle removed Dr. Moormann's unresolved website from the evidence sources while preserving the existing contact field. Focused GREEN passes all 79 dataset tests. The complete frontend suite passes all 296 tests across 54 files, project-wide ESLint passes, all 45 API tests pass in an isolated temporary environment and all 26 maintenance tests pass. Five evidence sources return HTTP 200; both Rex pages are readable in the browser but return HTTP 403 to automated curl requests, and the unresolved Moormann domain is not cited as evidence. The production build exports 297 records, generates a 318-URL sitemap and prerenders all 319 application routes without retries or failures. At a 390-pixel viewport, the Frankfurt and Königstein pages show the expected evidence labels and confirmation advice with no horizontal overflow or browser console errors. The browser tab and viewport override were cleaned up, the preview server stopped, port 4175 is free and whitespace validation passes.

**Rollback:** Revert this change or return to commit `6269312`. This restores the five prior records and removes the added audit tests and this decision entry.

## 2026-07-26T20:01:45+02:00 - Resolve the visual audit and canonicalize the Frankfurt clinic alias

**Context:** The visual audit found malformed Frankfurt district values, two public cards for the same Juliusstraße clinic, inaccessible orange link text on cream surfaces, undersized navigation and report targets, an awkward mobile privacy heading, ambiguous coverage totals, a blank map loading phase, a dense district introduction, a stale footer year and use of Google's legacy autocomplete widget.

**Decision:** Keep the former Bockenheim record and its verification evidence in the source dataset, but mark it as an alias of Frankfurt-51 so it is excluded from public listings and public totals. Merge its community evidence and current AniCura contact details into the canonical record. Correct Sachsenhausen-Nord and Kalbach-Riedberg district data and the current Tierklinik Kalbach contact details. Distinguish mapped listings from community-verified listings with one shared count utility. Use the darker accent for link text on light surfaces while retaining bright orange for decorative accents. Enforce 44-pixel shared targets, add an explicit map loading state, progressively disclose secondary district copy on mobile, make the privacy heading responsive, derive the footer year at runtime and migrate location search to `PlaceAutocompleteElement` with Germany-only predictions and a graceful fallback.

**Trade-offs:** Public mapped and verified totals each decrease by one because the duplicate alias is no longer counted as a separate practice. The source record remains intact and verified for auditability, so no evidence was downgraded or deleted. The installed Google Maps type declarations predate the new widget, so a small local runtime interface describes only the fields used rather than upgrading the dependency during this focused pass.

**Verification:** TDD RED produced 15 intended failures across the audit areas while 91 surrounding tests passed. Focused GREEN passes 107 tests. The complete frontend suite passes all 309 tests across 59 files, project-wide ESLint passes, whitespace validation passes and the production build generates a 316-URL sitemap and prerenders all 317 application routes. Browser verification at 1280 pixels confirms 294 mapped listings, 292 community-verified listings, two unique Bockenheim cards, the corrected privacy heading and footer year, no alerts and no horizontal overflow on the homepage, Bockenheim directory, privacy policy or coverage report. Responsive tests verify the 390-pixel classes and collapsed district disclosure; the in-app browser itself did not expose a resizable viewport during this pass.

**Rollback:** Revert this change or return to commit `912164f`. This restores the duplicate public card, prior Frankfurt data, legacy autocomplete, earlier colors, targets, copy, map loading behavior and footer year.

## 2026-07-26T21:14:45+02:00 - Standardize directory cards and remove misleading public entry states

**Context:** City and district pages rendered separate card implementations, which allowed their evidence labels, contact actions, colors, report controls and mobile behavior to drift. The entry audit also found five additional duplicate aliases, 53 direct practice website links that failed DNS, TLS, timeout or visitor-response checks, several malformed evidence fragments, one corrupted address, one incorrect district and route generation that excluded aliases from the React UI but still included them in sitemap and prerender output. Two legacy Frankfurt redirects still targeted obsolete slugs derived from a practice name and an address instead of the corrected districts.

**Decision:** Render city and district entries through one shared `VetCard`. Preserve all 297 source records and their historical evidence, but exclude the six records with `canonical_listing_id` from public listings, totals, sitemap routes and prerender routes. Normalize legacy public records without an explicit evidence type to `community` in memory, while preserving explicit official and government evidence. Remove only direct practice website actions that failed the external audit, retaining telephone, map and source-evidence URLs. When no direct contact remains, show an explicit explanation and a full Google Maps search action. Prefer the strongest stored signal that explicitly mentions English, replace unsupported review fragments with a transparent booking reminder and clean only obvious punctuation truncation. Make evidence badges, district links, map actions and report controls keyboard-operable and at least 44 by 44 pixels. Redirect the former Dr. Jan Kullen URL to Sachsenhausen-Nord and the former Nordpark address URL to Kalbach-Riedberg.

**Trade-offs:** The public directory now presents 291 canonical records rather than exposing all 297 raw records as separate practices. The alias records remain available for auditability and no verification evidence is downgraded. Removing failed direct website actions reduces one-click contact options for affected practices, but avoids sending visitors to dead or unsafe destinations; phone and map paths remain where available. In-memory evidence normalization improves truthful public labeling without rewriting the historical dataset.

**Verification:** TDD RED reproduced duplicate visibility, route leakage, inaccessible controls, weak contact fallbacks and malformed evidence presentation before the minimal fixes were applied. The complete frontend suite passes all 381 tests across 60 files, all 45 API tests and all 26 maintenance tests pass, project-wide ESLint passes and TypeScript plus the final Vite client build pass. The full production build generated a 313-URL sitemap and prerendered all 314 application pages without failure. A local crawl returned valid main content for all 313 sitemap routes. The external audit checked all 230 remaining direct practice websites; one transient timeout returned HTTP 200 on a controlled retry and no confirmed broken visitor link remains. Browser checks on Hamburg, Berlin, Berlin-Mitte and Munich at 390 and 1280 pixels found no horizontal overflow, clipped evidence or undersized card controls, and confirmed the approved Work Sans font and dark green text palette. Visual inspection confirmed the corrected Hamburg evidence cards.

**Rollback:** Revert this change or return to commit `cf6cb6e`. This restores the earlier card implementations, public alias behavior, contact links, generated routes and evidence presentation.

## 2026-07-26T22:11:10+02:00 - Consolidate Berlin apartment search intent on the canonical housing guide

**Context:** Search Console reported 580 impressions but only one click for the canonical pet-friendly apartments guide during the latest 28-day period. Its strongest visible query cluster concerned pet-friendly apartments in Berlin. The existing search snippet also promised the best districts even though the verified article correctly explains that no official source ranks Berlin districts by landlord acceptance.

**Decision:** Keep one canonical guide at `/blog/pet-friendly-apartments-germany` rather than creating a competing Berlin article. Retarget its title, description and heading to the demonstrated Berlin search intent, remove the unsupported district-ranking promise, add current official search routes for Berlin's state-owned housing listings and WBS guidance, and explain that a portal or neighbourhood cannot replace a lease-level pet decision. Strengthen contextual internal links from the homepage resource centre and the moving-to-Germany guide.

**Trade-offs:** The page remains useful for German rental-law context while giving Berlin demand priority, so broader national searches may receive less emphasis in the search title. A single canonical URL avoids keyword cannibalisation and preserves the page's existing impressions. Official housing portals help readers find listings, but they do not guarantee landlord consent for a particular animal, so the guide states that limitation prominently.

**Verification:** TDD RED produced three intended failures for the new metadata, official search links and internal anchors. Focused GREEN passes all 39 affected tests. The complete frontend suite passes all 382 tests across 60 files, project-wide ESLint passes and the production build generates a 313-URL sitemap and prerenders all 314 application pages. Browser checks at 390 and 1280 pixels confirm the updated hierarchy, readable cards, working table-of-contents target and no horizontal overflow. The apartments page remains about 6.3 KB compressed.

**Rollback:** Revert this change or return to commit `8bd5d55`. This restores the prior housing snippet, removes the new official search section and contextual internal link, and removes this decision entry.

## 2026-07-27T00:07:24+02:00 - Add intent filters to city vet directories

**Context:** Search visitors frequently enter through city directory pages rather than the map-led homepage. Large city pages rendered every public practice card without interactive narrowing; Berlin currently exposes 63 canonical listings in one uninterrupted list. The underlying dataset reliably supports practice-name, address, district, evidence-source and 24-hour emergency filtering, while only two records currently carry structured practice-focus data.

**Decision:** Add one reusable city-page finder that searches practice names, addresses and districts, filters by district, exact 24-hour emergency availability and evidence source, reports the visible result count and resets every active filter in one action. Keep the existing shared `VetCard`, evidence labels, listing order and all public verification states unchanged. Render the complete unfiltered list initially so prerendered city pages and structured data retain every practice. Add `content-visibility` and a block-axis intrinsic-size hint around card containers so supporting browsers can defer off-screen rendering on long pages without imposing an intrinsic card width or changing the HTML inventory.

**Trade-offs:** Client-side filters improve task completion without introducing a new API or data model, but filter state is not encoded in shareable URLs. Evidence-source filtering distinguishes official, government and community evidence without ranking one practice as medically better than another. A specialty filter was deliberately excluded because the current structured coverage is too sparse to produce trustworthy results. The performance hint is progressive enhancement and browsers that do not support it continue to render the complete list normally.

**Verification:** TDD RED failed because the approved finder did not exist. Focused GREEN passes all 25 finder and city-page tests. The complete frontend suite passes all 386 tests across 61 files, project-wide ESLint passes, all 45 API tests pass from the repository's isolated API environment and all 26 maintenance tests pass. The production build exports 297 source records, generates a 313-URL sitemap and prerenders all 314 application routes. Production interaction checks confirmed name search, district selection, 24-hour emergency filtering and reset behavior. That first production pass also exposed that the original intrinsic-size shorthand assigned a 440-pixel inline estimate to off-screen cards. A second RED-GREEN cycle now asserts a block-axis-only estimate; local browser verification at 390 by 844 pixels reports document and body widths of exactly 390 pixels with no console errors.

**Rollback:** Revert this change or return to commit `9872056`. This removes the city-page finder, restores direct city card rendering and removes this decision entry.

## 2026-07-27T00:28:55+02:00 - Expose direct phone actions on every contact-ready vet card

**Context:** The shared card displayed a practice website instead of its telephone number whenever both fields existed. As a result, 185 public listings with both contact methods suppressed their direct call action, including high-intent directory visits where calling is often the fastest route to an appointment. Twenty practices marked with 24-hour emergency service have a published telephone number.

**Decision:** Render Call whenever a valid listing phone number exists, while retaining Website and Maps actions. Place Call first on all dual-contact cards. For exact `24/7` emergency listings, make Call a full-width red primary action before the secondary Website and Maps controls. Keep routine Call as the dark primary action and Website as a secondary action when both are present. Record a `vet_phone_click` analytics event containing only listing ID, city and card location; never transmit the telephone number.

**Trade-offs:** Dual-contact cards gain one more visible action, but the controls wrap cleanly within the existing card width and retain 44-pixel targets. The map action remains icon-only when direct contact exists to limit crowding. A phone click measures call intent rather than a completed conversation, so analytics must not be interpreted as confirmed appointments or revenue.

**Verification:** TDD RED produced five intended failures for the absent phone event, suppressed dual-contact action and missing emergency priority. Focused GREEN passes all 20 analytics and card tests. The complete frontend suite passes all 391 tests across 61 files, ESLint and TypeScript pass, all 45 API tests and all 26 maintenance tests pass, and no listing or evidence data changes. The production build exports 297 source records, generates a 313-URL sitemap and prerenders all 314 application routes. Browser verification at 390 by 844 pixels confirms routine Call, Website and Maps controls fit on one row; emergency Call is first, red and full-width; document and body widths remain exactly 390 pixels; and no console errors occur.

**Rollback:** Revert this change or return to commit `e66ab0e`. This restores the prior website-or-phone card behavior, removes phone-click analytics and removes this decision entry.

## 2026-07-27T01:37:05+02:00 - Expand the ranked dog-food guide without changing its successful snippet

**Context:** Search Console reported 117 impressions, six clicks, a 5.1 percent CTR and an average position of 9.4 for `/blog/best-dog-food-germany` during the latest available 28-day period. The exact query `best dog food germany` produced two clicks from nine impressions at position 4, so changing the title, description or H1 would put a successful search result at unnecessary risk. The same report still attributed impressions to retired section fragments including `#labels`, `#types` and `#how-to-choose`. The article explained label and manufacturer checks but did not give readers a compact decision sequence or a defensible way to compare value without unstable brand prices.

**Decision:** Preserve the title, description, H1, canonical URL, evidence-based position and existing affiliate destinations. Add a five-step, 60-second buyer checklist built from static module-level data. Explain daily feeding cost as pack price divided by the number of days the pack lasts for the same dog, while warning that price per kilogram can be misleading when calorie density and portions differ. Restore `#labels` and `#types` as compatibility anchors and make `#how-to-choose` the checklist destination. Link the visible review date to the Quality Promise, use more descriptive affiliate action text, and update both the visible review date and Article schema modification date to 27 July 2026.

**Trade-offs:** The page becomes longer and the table of contents gains two entries, but the additions answer purchase-stage questions without introducing brand rankings, volatile prices, new dependencies or client-side state. The value calculation is explicitly a starting estimate rather than individualized feeding advice. Historical fragment compatibility adds otherwise redundant anchors, but it protects visitors following Google links while the refreshed page is recrawled. The search snippet remains unchanged, so any short-term movement should be evaluated primarily through impressions, query breadth and average position rather than attributing it to title-copy testing.

**Verification:** TDD RED first failed for the missing checklist, value guidance, compatibility anchors, Quality Promise link and descriptive affiliate actions. GREEN passed all 33 focused traffic tests. A second RED-GREEN cycle required the truthful visible and schema modification dates. The final complete frontend suite passes all 391 tests across 61 files, ESLint and TypeScript pass, and the production build exports 297 source records, generates a 313-URL sitemap and prerenders all 314 application routes. Static HTML contains all new sections and compatibility anchors while retaining the established title, description, H1 and canonical. Browser verification at exactly 390 by 844 pixels reports zero horizontal overflow; the H1 and new headings stay within the 342-pixel content width; and both affiliate actions stay within the viewport with heights of 50 and 72 pixels. Visual inspection confirmed readable checklist cards and button wrapping. The temporary viewport was reset, the QA tab and preview server were closed, and port 4174 is free.

**Rollback:** Restore `web-app/src/pages/PetFoodGermany.tsx` and its focused expectations in `web-app/src/pages/TrafficSeo.test.tsx` to commit `f6213bb`, then remove this decision entry. This removes the checklist, daily-cost guidance, fragment compatibility, Quality Promise link, descriptive affiliate actions and July 27 modification date while preserving the previously deployed guide.

## 2026-07-27T01:53:40+02:00 - Honor direct section links after lazy route rendering

**Context:** Production verification of the restored dog-food fragment links found that opening `/blog/best-dog-food-germany#how-to-choose` retained the correct URL fragment but displayed the top of the page. The global `ScrollToTop` component watched only the pathname and always reset navigation to position zero. Route-level lazy loading also means that a fragment target may not exist during the component's first effect.

**Decision:** Make the global navigation handler fragment-aware. For a URL without a fragment, retain the existing scroll-to-top behavior. For a URL with a fragment, decode the target ID, wait for the next animation frame, and scroll to the matching element with a 100-pixel sticky-header offset. If a lazy-rendered target is not present yet, observe DOM additions for no more than two seconds and retry. Fall back to the page top if the target never appears. Disconnect the observer, timer and animation frame during cleanup.

**Trade-offs:** The MutationObserver adds brief work only when a requested fragment is initially absent, and its two-second limit prevents an indefinite observer. A fixed 100-pixel offset matches the current sticky-header clearance but must be updated if the header height changes substantially. The behavior remains immediate rather than animated so browser history and external search-result links settle predictably.

**Verification:** TDD RED kept ordinary navigation green while the initial and lazy-rendered fragment tests failed. GREEN passes all three focused navigation tests. The complete frontend suite passes all 394 tests across 62 files, project-wide ESLint passes, TypeScript and the production build pass, and all 314 routes prerender successfully. Production browser verification is required after this correction is deployed.

**Rollback:** Revert this change or return to commit `62ad256`. This restores the prior pathname-only scroll behavior and removes this decision entry without reverting the dog-food content improvements.

## 2026-07-27T02:15:45+02:00 - Add evidence-first guidance to the five priority city directories

**Context:** Search Console reported 16 impressions, no clicks and an average position of 33.5 for `english speaking vet berlin` during the latest 28-day period. Google attributed those impressions to district pages and the homepage rather than the main Berlin city directory. The `/vets/berlin` page received 24 impressions over three months and ranked at position 8.9 for a narrower Prenzlauer Berg query. Source review found that every city already used a data-derived summary and district navigation, but the highest-priority city pages lacked a scannable explanation of their evidence mix and a practical booking workflow. A large unreachable `cityContent` object also retained promotional claims even though the rendered pages had stopped using it.

**Decision:** Preserve all city URLs, listing records, filters, district links, search titles and descriptions. Add one reusable evidence overview and booking checklist to Berlin, Hamburg, Munich, Cologne and Frankfurt. Derive the official-website, government-source, community-confirmed and community-listed totals from the exact displayable records on each page, omit evidence categories with a zero count and link to the Quality Promise. Advise readers to inspect the evidence, confirm English for the intended appointment, and verify services, hours and likely fees without asking whether a practice accepts new patients. Remove the unreachable manual city copy, replace unsupported registration, appointment-access and fee statements in the shared summary, and add `inLanguage`, `numberOfItems` and unordered-list semantics to the CollectionPage schema.

**Trade-offs:** The five priority pages become taller before their district and listing sections, but the new cards make evidence limitations visible before a visitor contacts a practice. Counts remain current because they are calculated from the directory data rather than copied into prose. The framework is deliberately limited to the five selected cities so its search and engagement effects can be evaluated before a wider rollout. Removing the dead city copy reduces the city-page JavaScript chunk but also removes city-specific marketing prose that was no longer rendered or maintained.

**Verification:** TDD RED produced five missing-framework failures, one missing-schema failure and one unsafe-summary failure. GREEN passes all 35 focused tests. The complete frontend suite passes all 400 tests across 62 files, project-wide ESLint passes, TypeScript and the production build pass, the sitemap contains 313 URLs and all 314 application routes prerender successfully. The CityVets chunk falls from about 40.1 KB to 25.5 KB before compression. Browser checks at 390 by 844 pixels confirm 342-pixel evidence and booking sections, zero horizontal overflow, a 44-pixel Quality Promise action, correct Berlin schema totals, the two Hamburg listings awaiting confirmation and an empty console. Visual inspection confirmed readable stacked cards and checklist steps. The temporary viewport was reset, the QA tab and preview server were closed, and port 4174 is free.

**Rollback:** Revert this change or return to commit `b6a43c3`. This removes the priority-city evidence and booking sections, restores the previous summary wording and schema, and restores the unreachable manual city copy without changing any listing record.

## 2026-07-29T23:27:14+02:00 - Reassign a Rex site confirmation and retire an incorrect duplicate

**Context:** The confirmation endpoint recorded one anonymous English-speaking confirmation for `Berlin-3`, named `Rex Tierarztpraxis (Multiple Locations)`, on 29 July 2026. A current source audit found that its stored Friedenstraße 94 address is occupied by Lidl and is not a Rex practice. The active Rex Friedrichshain practice was already represented by `Berlin-122` at Revaler Straße 17. Rex's current official clinic page confirms the address and telephone number, while official profiles for Dr. Anne Rees and Dr. Julia Hupfeld explicitly list German and English.

**Decision:** Process and remove the server confirmation log entry, preserve it as dated pending site-button evidence on `Berlin-122`, and retire `Berlin-3` as an incorrect duplicate. Update the active listing to the geographic Friedrichshain district, current English clinic URL, current verification date and clinician-specific official source URLs. Classify the independent language proof as `official_website`; keep the anonymous button submission pending rather than treating it as automatic verification. Remove `Berlin-3` from the API confirmation allowlist. Redirect the retired `/vets/berlin/friedrichshain-others` route and its older punctuation variant directly to `/vets/berlin/friedrichshain`.

**Trade-offs:** Berlin now has 62 rather than 63 visible listings, and its evidence mix changes from six official and 57 community records to seven official and 55 community records. The retired route needs a permanent redirect to preserve any indexed or shared links. A dated anonymous confirmation remains auditable but does not identify the visitor or prove that every clinician is available in English.

**Verification:** TDD RED first reproduced the stale duplicate and missing evidence reassignment. GREEN passes the 145-record data suite. A second RED required the two clinician source URLs, and a redirect RED required both retired district variants to resolve to the new canonical route. The complete frontend suite passes 401 tests across 62 files, all 45 API tests pass, all 26 maintenance tests pass and project-wide ESLint passes. The production build exports 296 source records, generates a 313-URL sitemap and prerenders all 314 application routes. Generated Berlin HTML contains the 62-listing title, seven-official evidence summary and active Rex Friedrichshain card, with no Friedenstraße 94 entry. The confirmation server log is empty after the processed record was removed.

**Rollback:** Revert this change or return to commit `44352c1`. If the confirmation must be recovered, restore it manually as pending evidence on `Berlin-122`; do not restore the invalid Friedenstraße listing without new first-party location evidence.

## 2026-08-01T21:37:44+02:00 - Separate Awin placements and add disclosed mid-article offers

**Context:** The July Awin report showed 14 clicks and no sales: five for Zooplus and three each for Figo, Dinner for Dogs and Helden. The Blog and pet-insurance guide reused the same Figo short link and attribution, so their results could not be separated. The existing insurance and food article offers appeared around the final third of each guide, while Figo's German landing experience did not support the site's claim that its coverage "speaks your language."

**Decision:** Keep the approved Figo and Zooplus programs but assign a distinct Awin `clickref` to every measured placement. Store those destinations in one static link registry and add one reusable, dependency-free affiliate callout. Place clearly disclosed callouts near the middle of the pet-insurance, dog-food and cat-food guides, while retaining separately attributed lower-page offers. Describe Figo's current €30 affiliate campaign factually and tell readers to compare policy terms, exclusions and price. Do not present an advertiser or retailer as a ranking, endorsement or quality verdict. Update the three materially reviewed guides' visible and structured modification dates to 1 August 2026.

**Trade-offs:** The pages gain an additional commercial element, but each callout states that it is advertising, discloses the potential commission and keeps the editorial caveat beside the action. Direct Awin URLs are longer than short links, but they preserve exact placement attribution and deep destinations without a new redirect service or runtime request. Fourteen July clicks are too small a sample for a conversion conclusion. Three August Awin clicks, two for Zooplus and one for Figo, came from link-resolution checks during this audit and must be excluded from visitor-performance analysis.

**Verification:** TDD RED first failed for the absent component, unchanged short links, unsupported Figo copy and missing mid-article regions. GREEN passes the focused tests and the complete frontend suite passes 402 tests across 63 files. ESLint, TypeScript and `git diff --check` pass. The production build succeeds and a clean sequential run prerenders all 314 application routes after an isolated page check traced the earlier single timeout to long-running parallel-browser contention. Generated HTML contains every intended merchant ID, affiliate ID, unique `clickref`, sponsored relationship and 1 August structured modification date. Headless checks at 390 pixels confirm zero horizontal overflow; the three mid-article callouts appear at approximately 38, 46 and 39 percent of their article content, use at least 48-pixel actions and stay within the viewport. No application console errors occurred, all preview servers were stopped and ports 4174 through 4176 are free.

**Rollback:** Revert these affiliate component, link registry, page and test changes or return to commit `78b3001`. This restores the prior short links, copy, offer positions and modification dates. A rollback cannot remove link-resolution clicks already recorded by Awin, so retain the August audit-note exclusion when comparing reports.

## 2026-08-01T22:21:10+02:00 - Preserve recent search experiments until a complete measurement window exists

**Context:** Search Console's latest 28-day report, ending 30 July 2026, recorded 38 clicks, 3,832 impressions, a 1.0 percent CTR and an average position of 16.4. The impression-ranked opportunity was `/blog/pet-friendly-apartments-germany` with 657 impressions, two clicks, a 0.3 percent CTR and position 12.0. Its leading disclosed queries included `pet-friendly berlin apartments` with 58 impressions at position 23.3, `pet friendly apartments berlin` with 42 impressions at position 16.6, and `finding a pet friendly rental` with 16 impressions at position 8.8. However, the page's Berlin-focused snippet and verified article were refreshed only on 26 July. Its seven-day view contains 149 impressions, one click, a 0.7 percent CTR and position 14.8, which is not a complete post-change sample.

**Decision:** Do not rewrite the apartment guide or another leading page on 1 August. Preserve the current titles, descriptions, headings, internal links and content until a complete 28-day post-release window is available. Re-evaluate on or after 29 August 2026, rank pages by impressions, then filter to average positions 5 through 20 and judge CTR only where the sample is large enough. The apartment guide remains the provisional first candidate unless newer data identifies a stronger opportunity.

**Evidence limits:** The other visible candidates were also changed recently: dog food had 292 impressions, nine clicks, 3.1 percent CTR and position 10.2; cat food had 184 impressions, three clicks, 1.6 percent CTR and position 10.4; Munich transport had 134 impressions, two clicks, 1.5 percent CTR and position 10.5; and vet costs had 100 impressions, one click, 1.0 percent CTR and position 8.5. Search Console also split Hamburg emergency-guide attribution between its trailing and canonical URLs, but the live trailing URL returns one direct 301 to the canonical page, so no redirect correction is needed. Three-month attribution to retired apartment, Munich transport and dog-food URLs likewise reflects historical discovery; all three live aliases now return one direct 301 to their canonical destinations.

**Trade-offs:** Waiting delays another content iteration, but it prevents overlapping experiments and protects recent evidence-based rewrites from being reset before Google has had a reasonable recrawl and measurement period. Search Console suppresses many low-volume query rows, so page-level impressions, clicks and position are more reliable than inferring intent from the few disclosed queries.

**Verification:** The authorized Search Console property was inspected using the account that has access. The latest 28-day and three-month page tables were compared, the apartment page's 28-day and seven-day query views were checked, and the impression table was sorted directly in Search Console. Live HTTP checks confirm direct 301 redirects for the retired apartment, Munich transport and dog-food aliases and for the Hamburg trailing-slash variant. No production code, metadata, Search Console setting or indexing request was changed during this measurement decision.

**Rollback:** This entry records a measurement freeze and makes no production change. If urgent factual or safety information becomes incorrect, update it immediately regardless of the experiment window and document why the accuracy exception overrides the freeze.

## 2026-08-02T21:35:00+02:00 - Publish a verified dental-care cost guide as the August content addition

**Context:** The scheduled monthly content task required one new guide on a topic not already covered. The guide catalogue had no entry for dental care, while `Zahnsteinentfernung` and dental-cost searches are high-intent queries for expat owners and sit directly beside the site's existing GOT cost authority. The 1 August measurement decision froze rewrites of existing leading pages until 29 August; adding a new page does not touch that freeze.

**Decision:** Publish `/blog/pet-dental-care-germany` as an evergreen slug with no year. Every fee is quoted at the 1x net rate from section `14. Stomatologie` of the official schedule and from the examination, anaesthesia and radiography chapters, with two worked invoice examples computed at the 2x rate plus 19 percent VAT and labelled explicitly as illustrations rather than quotes.

**Evidence limits:** Item numbers and amounts were read from the official fee schedule and cross-checked item by item for 931 at 20.54, 932 at 61.97, 933 at 108.82, 951 at 10.26, 955 at 41.04, 337 at 61.57, 320 at 24.19, 166 at 26.53 and 167 at 18.03. The schedule contains no dental-specific radiograph item, so the guide states that dental images are billed under the general radiography numbers. FORL prevalence is published across a wide range depending on population and diagnostic method, so the guide gives the range rather than a single figure. The anaesthetic mortality figures are from the 2008 UK CEPSAF cohort study and are attributed as such. The federal ministry began evaluating the 2022 reform in mid-2025 with results expected by the end of 2026, and the page tells readers to re-check before relying on a figure for a large planned procedure.

**Trade-offs:** Quoting net 1x fees and showing the multiplier arithmetic is less immediately satisfying than publishing a single average price, but an average would be invented. The chosen approach matches the existing vet-cost guide and stays defensible when a reader's invoice differs.

**Verification:** TDD RED first failed on the absent page, then on an assertion that wrongly expected a `url` field on the shared article schema, which exposes the canonical as `mainEntityOfPage.@id`. GREEN passes six focused tests and the full suite of 408 tests across 64 files. TypeScript, ESLint and `git diff --check` pass. The sitemap regenerated with 314 URLs and includes the new canonical. Headless checks at a 375-pixel viewport confirm zero page-level horizontal overflow and that all five wide tables scroll inside their own `overflow-x-auto` containers. No em dash appears in the page, catalogue or route files.

**Prerender note:** Parallel prerendering timed out on this workstation under load, and three interrupted runs left a stale prerendered `index.html` acting as the SPA fallback, which made every route appear broken. A direct browser check confirmed the page itself mounts with the correct title, canonical and heading. A clean sequential run was used for the release gate. Ports 4174 and 4175 were released after each check.

**Rollback:** Revert the new page, its test, the route in `App.tsx`, the catalogue entry, the two Blog test counts and the sitemap, or return to commit `78b3001`. Nothing else on the site depends on this route.

## 2026-08-17T23:51:50+02:00 - Strengthen contextual discovery of the dental-care guide

**Context:** Search Console shows that `/blog/pet-dental-care-germany` was crawled successfully on 5 August 2026, is allowed to be indexed and has matching user-selected and Google-selected canonicals, but remains in the `Crawled - currently not indexed` state. The URL is present in the successful 314-URL sitemap, and another indexing request would not increase queue priority. Existing discovery from some related guides depended on the generic related-post selector rather than stable, in-body context.

**Decision:** Preserve the active titles, descriptions, headings, canonicals, routes and sitemap behavior. Add one descriptive in-body link to the dental guide from each of the vet-costs, first-vet-visit and pet-insurance guides. Place every link beside directly relevant discussion of GOT billing, appointment preparation or insurance exclusions, and use a distinct accessible anchor that describes what the reader will find.

**Trade-offs:** Three extra internal links slightly increase article length, but they create a stable topic relationship for readers and crawlers without restarting current snippet experiments. The change does not guarantee indexing because Google controls crawl and index selection. No repeat indexing request was made.

**Verification:** TDD RED produced three intended missing-link failures. GREEN passes all 12 focused dental and adjacent internal-link tests. The complete frontend suite passes all 411 tests across 65 files after one unrelated Contact focus-timing test passed in isolation and on the clean rerun. ESLint, TypeScript and the production build pass. The build generates a 314-URL sitemap and prerenders all 315 routes. Generated HTML contains the intended destination and descriptive anchor on all three source pages. Headless production checks at 390 by 844 pixels report document widths of exactly 390 pixels, all three anchors within the viewport and no console errors. Port 4174 was free before the check and the preview server was stopped afterward.

**Rollback:** Revert the three article edits and `web-app/src/pages/PetDentalInternalLinks.test.tsx`, or return those files to commit `dd60fe0`. Remove this decision entry at the same time. This restores the previous article bodies without affecting the dental guide, sitemap or indexing state.

## 2026-09-08T22:59:03+02:00 - Verify AdSense ownership without loading ads before approval

**Context:** AdSense has the site `englishspeakinggermany.online` attached to publisher `pub-5494088572540096`, but its onboarding screen reports that site ownership is unverified and the root `ads.txt` file is not found. The available verification methods are the full AdSense JavaScript, an `ads.txt` declaration or an HTML meta tag. Loading the advertising script before site approval would add a third-party request and create premature performance and consent work without displaying approved ads.

**Decision:** Add Google's exact `google-adsense-account` ownership meta tag to the static document head and publish the exact authorized-seller record at `/ads.txt`. Do not add the AdSense JavaScript, enable automatic ads or change the existing consent behavior during ownership verification. Treat ad loading, placement density and consent messaging as a separate decision after Google approves the site.

**Trade-offs:** The meta tag and seller declaration provide no advertising revenue on their own, but they establish ownership and seller identity without adding runtime JavaScript. AdSense may take time to recrawl `ads.txt`, and site approval is controlled by Google. Deferring the ad script protects current page performance and prevents advertising from being activated before placement and consent behavior are reviewed.

**Verification:** TDD RED first failed because both the ownership tag and root seller file were absent. Focused GREEN passes both readiness tests from the web application directory and from the repository root. The complete frontend suite passes all 413 tests across 66 files, project-wide ESLint passes, TypeScript and the production build pass, and all 315 routes prerender successfully. The generated production output contains the ownership tag in `dist/index.html` and the exact seller record in `dist/ads.txt`. The build-generated sitemap date churn was removed after verification. Scoped whitespace validation passes for the AdSense files; a repository-wide whitespace check remains affected by the pre-existing unrelated edits in `web-app/src/data/vets.json`, which this change does not modify.

**Rollback:** Remove the AdSense meta tag from `web-app/index.html`, delete `web-app/public/ads.txt` and `web-app/src/adsenseReadiness.test.ts`, and remove this decision entry. The last working repository commit before this change is `4c1c7bd`; do not discard the separate uncommitted `web-app/src/data/vets.json` work when rolling back.

## 2026-09-09T02:27:55+02:00 - Make freshness, discovery, consent and prerendering truthful

**Context:** The directory's Quality Promise claimed monthly or 30-day checks that are not operationally guaranteed. Every sitemap URL also received the build date, which could falsely signal that all 314 pages changed on every release. Search Console identified useful high-intent guides that lacked strong homepage discovery. AdSense is still under review, so advertising must remain disabled, while the existing analytics consent needed an equally clear decline path and a persistent way to change the choice. The release gate also found that `react-helmet-async` 2.x does not update route metadata reliably with React 19 and that the prerender server could serve a previously rendered page as the fallback for routes not yet processed. The dependency audit found known high-severity advisories in the installed React Router, PostCSS, Nano ID and Puppeteer dependency lines.

**Decision:** Describe listing review frequency as `periodic` and avoid a numerical guarantee. Generate sitemap modification dates only from the best available source evidence: guide `dateModified`, listing verification dates for directory pages, or no `lastmod` where no reliable date exists. Add a homepage `Essential pet guides` section for the high-intent routes already published, with no newsletter. Measure guide clicks, privacy-safe filter and no-result activity, and contact failures without recording raw search text. Keep analytics opt-in, label the two choices as `Decline analytics` and `Accept analytics`, keep advertising storage denied, and provide a footer `Cookie settings` control for withdrawal or later acceptance. Do not load AdSense or configure personalized advertising before site approval and a separate consent decision. Upgrade `react-helmet-async` to its React 19-compatible major version, accept inline JSON-LD anywhere in the rendered document as supported by Google, and make prerender readiness depend on the exact route canonical rather than the retired `data-rh` marker. Serve an immutable original SPA shell for routes that have not yet been rendered, and reject malformed or path-traversing preview requests. Apply the available supported security updates to React Router, PostCSS and their transitive dependencies, and move the build-only Puppeteer dependency to version 25 after verifying the complete prerender flow.

**Trade-offs:** Unknown sitemap dates are omitted instead of guessed, so some pages have less recency detail but no false freshness claim. More homepage links increase the section's height, but they provide crawlable paths to pages already chosen from search demand. Additional analytics events improve funnel diagnosis while deliberately limiting filter values and omitting user-entered terms. Advertising revenue remains unavailable until AdSense approval and consent configuration are complete. React 19 leaves inline JSON-LD in the document body instead of moving it to the head, which remains valid structured-data placement but required tests to query the complete document.

**Verification:** TDD RED and GREEN cycles cover freshness wording, sitemap source dates and identical outputs, guide discovery, consent reversal, analytics events, immutable and traversal-safe SPA fallback behavior, React 19 dependency compatibility and route metadata readiness. The complete frontend suite passes 429 tests across 69 files. ESLint, TypeScript and scoped whitespace checks pass. `npm audit` reports zero known vulnerabilities. A clean production build using Puppeteer 25 exports 296 source records, prerenders all 315 application routes without a retry and writes identical 314-URL sitemaps to `public` and `dist`. Generated homepage, Berlin, vet-cost and Quality Promise HTML have the correct titles and canonical URLs; applicable pages retain JSON-LD. The Quality Promise contains `periodic` twice and contains no monthly or 30-day guarantee. Browser checks at exactly 390 by 844 pixels confirm a 390-pixel layout with no horizontal overflow, readable guide discovery, the periodic wording, a working `Cookie settings` control and visible accept and decline actions. The only browser error is the expected Google Maps local-preview referrer rejection for `127.0.0.1`, which does not occur on the authorized production origin. The temporary viewport was reset, the QA tab and preview server were closed, and ports 4174 through 4176 were released.

**Rollback:** Revert commits `71ca347`, `6058718`, `ef08b71` and the subsequent React 19 prerender compatibility commit, or return the relevant files to commit `7dc92c7`. This restores the prior freshness copy, sitemap behavior, homepage links, analytics and consent UI. Do not discard the separate uncommitted `web-app/src/data/vets.json` work during rollback.

## 2026-09-09T03:08:08+02:00 - Enforce consent locally and bound analytics dimensions

**Context:** Independent review of exact head `deac949` found that Google Consent Mode was updated on acceptance or decline, but the application's own page-view and interaction helpers still called `gtag` whenever it existed. A visitor who declined or withdrew analytics consent could therefore continue to generate events. The review also found that URL-provided city and contact-topic values could flow into analytics dimensions, the sitemap test depended on the current working directory, and the documented Node 18 minimum was below Puppeteer 25's Node 22.12 requirement.

**Decision:** Make the shared analytics sender require the stored `accepted` choice before every event. On a new acceptance, emit one local event so the current page view is measured after consent; on decline or withdrawal, suppress later route and interaction events. Normalize directory cities against the real directory city set and normalize contact topics against the four supported form values before using or submitting them. Resolve the sitemap package fixture relative to its test module. Declare Node `>=22.12.0` in the application package and document Node 22.12+ in the repository setup guide.

**Trade-offs:** Visitors who do not opt in remain entirely absent from Google Analytics, which lowers traffic totals but matches the published privacy promise. Unknown city query values fall back to the unfiltered directory and unknown contact topics fall back to `general`; this prevents arbitrary analytics dimensions and backend subjects but discards unsupported campaign labels. Raising the Node minimum requires the VPS and contributor environments to use a current supported runtime.

**Verification:** RED reproduced analytics events after decline, unsupported dimensions, the root-run sitemap failure and the missing Node declaration. GREEN passes 25 focused consent, analytics, contact, sitemap and runtime tests, including the sitemap and runtime checks launched from the repository root. The complete frontend suite passes 435 tests across 71 files, ESLint passes and `npm audit` reports zero known vulnerabilities. A clean production build passes TypeScript, exports 296 records, prerenders all 315 routes with no failures and writes identical 314-URL sitemaps. The correction does not change visual layout. The user-owned uncommitted `web-app/src/data/vets.json` remains untouched and excluded.

**Rollback:** Revert the consent, analytics-dimension, test-portability, runtime-documentation and package-engine changes back to commit `deac949`. Do not revert or stage the separate `web-app/src/data/vets.json` work.

## 2026-09-10T00:33:31+02:00 - Integrate newly approved Kippy and AGILA programmes

**Context:** The Awin account activity and joined-programme list show Kippy srl IT joined on 8 September 2026 and AGILA DE joined on 27 August 2026. Kippy offers a 20 percent validated-sale commission and is directly relevant to the existing GPS tracker guide. AGILA offers dog liability, surgery and pet health products and is relevant to the existing insurance guides. The GPS guide previously linked directly to Kippy without Awin attribution, while AGILA was not present on the site.

**Decision:** Keep all new advertiser destinations in the shared affiliate-link registry. Give Kippy one disclosed sponsored callout in the GPS comparison guide. Give AGILA one commercial comparison link in the general pet-insurance guide and one disclosed sponsored callout after the dog-liability comparison checklist. Assign a unique Awin `clickref` to every placement, preserve consent-gated click analytics, use `rel="sponsored"`, and state that the links are neither rankings nor endorsements. Record 10 September 2026 as the affiliate-link update date while preserving the earlier editorial review dates in visible copy.

**Trade-offs:** Three carefully placed links create useful revenue paths without turning the guides into advertiser rankings. Awin attribution adds a third-party redirect before the advertiser destination. Kippy's advertiser payment status is not immediate, so its revenue timing may be slower even though the programme is relevant. No claim is made about English-language insurance service, policy suitability, tracker suitability or conversion outcomes.

**Verification:** TDD RED produced four intended failures for the absent registry entries, missing disclosures and missing placements. Focused GREEN passes 40 tests across the new integration suite and affected guide suites. The complete frontend suite passes 440 tests across 72 files, ESLint passes and `npm audit` reports zero known vulnerabilities. The production build exports 296 source records, prerenders all 315 routes and writes a 314-URL sitemap. Direct destination checks return HTTP 200 for Kippy, AGILA and AGILA's current dog-liability page; an initially considered AGILA path returned 404 and was replaced before commit. Browser checks at exactly 390 by 844 pixels show no horizontal overflow; the Kippy and AGILA callouts stay within the viewport and their actions are 72 pixels high, while the AGILA commercial-link action is 48 pixels high. The temporary viewport was reset, the QA tab and preview server were closed, and port 4174 was released. The separate uncommitted `web-app/src/data/vets.json` remains untouched and excluded.

**Rollback:** Revert the affiliate registry, three guide changes, sitemap date updates and related tests to commit `76ff2c1`. This removes the Kippy and AGILA monetisation placements without affecting the separate uncommitted vet dataset.

## 2026-09-10T02:17:40+02:00 - Remove duplicate fallback titles from prerendered routes

**Context:** A live crawl check after the affiliate release found two `<title>` elements in every representative prerendered page. React Helmet emitted the correct route title, but the static homepage fallback title remained because only fallback `<meta>` elements carried the cleanup marker and the cleanup selector was limited to `meta[data-prerender-fallback]`. Browsers ultimately exposed the correct document title, but crawlers initially received both titles.

**Decision:** Mark the static default title with the existing `data-prerender-fallback` attribute and broaden the shared cleanup selector to every element carrying that marker. Keep route-specific Helmet titles untouched. Extend the existing prerender cleanup test to require one remaining route title after the fallback title, description and Open Graph title are removed.

**Trade-offs:** The SPA shell still contains a useful default title before React mounts. Prerendered pages remove that marked fallback once their route metadata is ready, so crawlers receive one unambiguous title. The broader selector relies on the marker being reserved for generic fallback metadata; it does not remove unmarked route metadata.

**Verification:** TDD RED reproduced the cleanup count of two instead of three and the duplicate title. GREEN passes all 13 focused prerender-readiness tests and the complete 440-test frontend suite across 72 files. ESLint and TypeScript pass. An isolated sequential production build exports 296 source records, prerenders all 315 routes without retries, generates identical 314-URL public and distribution sitemaps, and confirms exactly one title in every generated `index.html` file. The separate uncommitted `web-app/src/data/vets.json` remains excluded from this release.

**Rollback:** Revert the fallback-title marker, shared selector, focused test and this decision entry, or return the release files to commit `aeb0762`. This restores duplicate titles in prerendered route HTML but does not affect route content, the sitemap or the separate directory dataset.

## 2026-09-10T02:22:45+02:00 - Preserve four site confirmations as pending evidence

**Context:** The supported confirmation sweep had transferred four valid anonymous site-button submissions into the local directory dataset: Tierklinik Rostock on 11 August 2026, Tierärztliche Klinik für Kleintiere am Stadtwald in Essen on 16 August 2026, AniCura Karlsruhe on 31 August 2026 and Kleintierpraxis Dr. med. vet. Katja Beyer in Düsseldorf on 9 September 2026. The large raw diff was caused by existing mixed line endings; an end-of-line-insensitive audit showed only these four semantic changes. The production confirmation queue is empty after the two newest submissions were processed.

**Decision:** Preserve each anonymous submission only in `pending_community_confirmations` with its date and fixed `site_button` source. Keep every practice's public community status, verification status, evidence type, evidence sources and last-scanned date unchanged. Ship the semantic data changes without normalizing unrelated line endings.

**Trade-offs:** Pending evidence remains auditable without treating an anonymous click as authoritative verification. These four practices were already publicly Verified from separate evidence, so the visible cards do not gain a stronger label. Maintaining the pending records adds review history but does not guarantee which English-speaking clinician will be available for a future appointment.

**Verification:** A test-only isolated RED run against the committed dataset produced four intended failures for the absent pending records. GREEN passes all 149 directory-data tests and all 26 maintenance tests. A dry-run confirms that the server queue is empty. The regression test also confirms that all four practices retain their prior Verified statuses and exact prior last-scanned dates. The release patch is limited to the four pending arrays, the regression test and this decision entry.

**Rollback:** Revert the four pending arrays, their regression test and this decision entry. This removes only the local audit history and does not change the practices' public verification labels or source evidence. The server queue was intentionally trimmed after successful processing, so recover the dates from this decision entry if the pending records must be restored.

## 2026-09-10T02:46:34+02:00 - Transfer prerendered metadata ownership to React at bootstrap

**Context:** A live browser audit found that each server response contained one correct set of route metadata, but React 19 added a second title, description, canonical and social metadata set after the app mounted. The static snapshot is generated by a browser and the client uses `createRoot`, so it is not safe to replace the architecture with `hydrateRoot` as though the snapshot were deterministic server-rendered markup.

**Decision:** Mark only route-specific head metadata during prerendering with `data-prerender-route`. Remove those marked snapshot nodes immediately before React mounts and takes ownership of the live metadata. Preserve unmarked global metadata, stylesheets, verification tags, analytics scripts and the route's structured data.

**Trade-offs:** JavaScript-capable browsers briefly exchange the static metadata nodes for equivalent React-managed nodes, while crawlers and no-JavaScript clients retain the complete prerendered set. The marker adds a small internal attribute to static HTML. This is substantially narrower than converting the application to server rendering and hydration.

**Verification:** TDD RED reproduced the missing cleanup utility and marker behavior. GREEN passes 447 tests across 73 files and ESLint. A sequential production build prerenders all 315 routes without retries, generates identical 314-URL sitemaps and confirms every generated HTML file has one marked title. A 390 px browser test confirms exactly one hydrated title, description, canonical and Open Graph title on the homepage, a city route and a commercial guide, with no remaining marker or horizontal overflow. Consented page-view, vet-website-click and affiliate-click events also fire in the built application.

**Rollback:** Revert this decision and the metadata marker, bootstrap cleanup, utility and tests, or return these release files to commit `4d105fa`. This restores duplicate hydrated metadata while leaving directory data and the previous pending-confirmation release unchanged.

## 2026-09-10T11:18:20+02:00 - Match the restricted-breed guide to demonstrated Pit Bull search intent

**Context:** Search Console reports 2,458 impressions, 23 clicks, 0.9% CTR and average position 7.2 for `/blog/breed-restrictions-germany` over three months. Its leading query, `are pitbulls banned in germany`, produced 46 impressions at position 10.6 over 28 days and 13 impressions at position 7.4 over seven days, with no clicks. Nine related banned-breed queries also showed strong first-page or near-first-page positions but no clicks. The primary persona is an English-speaking dog owner planning a move or border crossing. User story: As an owner of a Pit Bull, Rottweiler or related breed, I want a direct, qualified answer before travelling so that I know which authority and legal layer to check.

**Decision:** Retarget the page title, description, H1 and first answer to the exact Pit Bull question while preserving the legal distinction between the federal import restriction and state keeping rules. Add a Rottweiler FAQ that explains why its treatment varies by destination. Align the blog discovery card and update the article verification and schema modification dates to 10 September 2026.

**Trade-offs:** A question-led title is narrower than the previous generic banned-breeds title, but it matches the highest-volume demonstrated query and retains `Breed Rules` for wider intent. A separate Berlin accommodation article could address another opportunity, but that query set mixes residential and short-stay intent. Reworking the homepage for city-vet terms could compete with dedicated city routes and was rejected.

**Verification:** Current federal law still names Pitbull Terrier, American Staffordshire Terrier, Staffordshire Bull Terrier, Bull Terrier and their crosses in the import prohibition, with limited statutory exceptions. Official Berlin, Hamburg and Bavaria sources continue to support the existing state examples and the new qualified Rottweiler answer. TDD RED runs produced the intended title, discovery-card, mobile-heading and answer-order failures; GREEN passes all 33 focused traffic SEO tests. The complete 447-test suite and ESLint pass. A sequential production build prerenders all 315 routes without retries and creates identical 314-URL sitemaps. A 390 px browser check confirms one hydrated title, the expected description and canonical, no horizontal overflow, a shorter four-line heading, and the direct answer before the contents.

**Rollback:** Revert this decision entry and the changes to `BreedRestrictionsGermany.tsx`, `TrafficSeo.test.tsx` and `guideCatalog.ts`, or return these release files to commit `66a5c79`. This restores the previous generic title and July verification date without changing the URL or directory data.

## 2026-09-10T13:41:46+02:00 - Separate restricted-dog relocation from the breed-law explainer

**Context:** Search Console shows meaningful international discovery for the existing German breed-restrictions guide, including 151 impressions from the United States, 77 from Germany and 30 from the United Kingdom over three months. The leading queries still express Germany-bound intent, especially whether Pit Bulls and Rottweilers are banned in Germany. The target persona is an English-speaking owner abroad who may mistake ordinary pet-entry paperwork, an airline booking or a state temperament test for permission to import a federally restricted breed. User story: As an owner moving to Germany with a restricted dog, I want a staged go or no-go checklist so that I can obtain written decisions from the correct authorities before paying for travel.

**Decision:** Publish a separate static route at `/blog/moving-to-germany-with-restricted-dog` and keep `/blog/breed-restrictions-germany` focused on the underlying federal and state rules. Structure the relocation guide around four independent gates: the federal breed restriction and its narrow exceptions, the health-document route for the origin country, transit and carrier acceptance, and written destination-state approval. Link only to current official federal, customs, EU, UK and US sources, describe review as periodic, and make clear that the four-week visitor exception is not permission for a permanent move. Add contextual links from the breed-law and general pet-moving guides, lazy-load the new route, and expose it through the shared guide catalog and sitemap without adding client-side fetching or a new dependency.

**Alternatives:** A global banned-breed directory was rejected because laws vary by country, region and municipality and would create a large high-risk maintenance burden outside the site's Germany focus. A Europe-wide comparison was deferred for the same reason. Expanding only the existing breed-law guide was rejected because mixing legal explanation with a journey checklist would weaken both search intents and make the page harder to scan.

**Trade-offs:** The separate page introduces some topic overlap, controlled through distinct titles, direct answers and contextual linking. Official guidance can change, so the page avoids guarantees and directs readers to obtain written confirmation before booking. The guide deliberately does not offer personalised legal advice or infer that a carrier's acceptance overrides import law.

**Verification:** TDD RED first reproduced the absent route, catalog entry, guide content and inbound links. GREEN passes the route, catalog and traffic SEO suites. A production build prerenders the new route, includes it in identical public and distribution sitemaps and produces a dedicated lazy chunk. The generated HTML has one correct title, description, canonical URL, H1 and modification date, with the direct answer before the table of contents. A browser check at exactly 390 by 844 pixels returns HTTP 200 with no horizontal overflow or remaining prerender markers. Independent review of exact head `1b665c9` found no legal, routing, sitemap or cannibalisation defects, but identified insufficient metadata contrast and missing production smoke coverage. Both corrections were reproduced with failing tests, then fixed by darkening the metadata to `text-primary/80` and adding the route to the smoke-test path set. The complete frontend suite passes 450 tests across 74 files and ESLint passes.

**Rollback:** Revert the restricted-dog guide release commit or return the release files to commit `9cc9da0`. This removes the new route, sitemap entry, catalog card, contextual links, tests and this decision while preserving the separate uncommitted `web-app/src/data/vets.json` work.

## 2026-09-10T14:48:10+02:00 - Add an international restricted-dog law comparison hub

**Context:** Search Console showed international discovery for the Germany breed guide, including 151 impressions from the United States and 30 from the United Kingdom over three months. The traffic supports a comparison page, but breed restrictions are not governed by one global list. The target persona is an English-speaking dog owner comparing a move or return journey. User story: As a restricted-dog owner, I want to know which legal authority controls Germany, the UK or the US so that I do not mistake health paperwork or carrier acceptance for permission to keep or import the dog.

**Decision:** Add `/blog/restricted-dog-laws-by-country` as a narrowly scoped Germany, UK and US comparison hub. Explain Germany’s federal import and state-keeping layers, Great Britain’s appearance-based banned-type and Certificate of Exemption rules, and the US federal health-entry pathway plus state and local checks. Link to current official German, UK, CDC and USDA sources, use a written pre-travel workflow, and connect the hub to the two related Germany guides. Keep the route static and lazy-loaded with module-level content and no new client-side dependency.

**Alternatives:** A worldwide banned-breed directory was rejected because country, state and municipal rules change at different rates and a broad list would encourage unsafe legal shortcuts. A Europe-wide directory was deferred until there is demonstrated demand and a maintainable official-source dataset. The comparison intentionally avoids claiming that a Pit Bull is either universally legal or universally prohibited in the United States.

**Trade-offs:** The hub broadens the site's reach while preserving the Germany focus. Its country summaries are orientation only and send readers to the controlling authority for the exact address and route. The page adds one more moving guide to the catalogue, but distinct metadata and headings reduce overlap with the Germany-specific relocation checklist.

**Verification:** TDD RED reproduced missing route, catalogue, content and inbound-link coverage before implementation. Focused GREEN passes 56 tests across route, catalogue, blog hierarchy and traffic SEO suites. The page uses official primary sources from German federal law, GOV.UK, CDC and USDA, has Article and FAQ JSON-LD, and states that rules should be reviewed periodically. The complete frontend suite passes 452 tests across 74 files and ESLint passes. The production build prerenders all 317 routes and writes identical 316-URL public and distribution sitemaps. A 390px browser check returns HTTP 200 with one title, one canonical, the direct answer before the contents, no horizontal overflow and no prerender markers. Independent review found two P2 scope issues, which were fixed by separating Great Britain from Northern Ireland and moving the USDA Germany link into the Germany context.

**Rollback:** Revert the international comparison release commit or return the changed files to the deployed restricted-dog release at commit `12e79b6`. This removes the hub, its catalogue and sitemap entries, contextual links and tests without touching the separate uncommitted `web-app/src/data/vets.json` work.

## 2026-09-10T20:17:00+02:00 - Improve traffic conversion and add periodic-update opt-in

**Context:** Search Console work identified high-intent opportunities around dog food, vet costs, insurance, dental care and Germany pet rules. The site had strong guide coverage and analytics events for outbound actions, but the dog-food guide placed its direct answer below the contents and offered no way for readers to return for rule or care updates. User story: As an English-speaking pet owner in Germany, I want a fast, evidence-based answer and a low-friction way to receive occasional updates so that I can make a decision now and find the site again when circumstances change.

**Decision:** Refresh the best-dog-food guide title and description around complete-food labels, prices and German shopping intent. Move its direct answer before the contents, add a compact Germany shopping checklist with relevant guide links, and add a reusable periodic-update opt-in to the guide and footer. The opt-in requires explicit consent, validates and rate-limits submissions, stores only email, source, consent and timestamp in an admin-managed JSONL log, and emails `contact@` for manual list maintenance. Analytics records only success or failure and source, never the address. Add production API and Nginx protections for the new endpoint.

**Alternatives:** A third-party newsletter provider was not selected because no provider account or data-processing decision exists yet. A mailto-only link would not create an auditable opt-in. Automated campaign sending was deferred; the current flow captures consent for manual periodic updates and can be migrated once a provider is chosen.

**Trade-offs:** The new form adds a small interactive component to guide pages and the footer, but it is module-local, mobile-safe and does not add a client dependency. Subscriber data is personal data, so the log remains server-side and untracked; admins must honour unsubscribe requests and maintain the list. The dog-food page remains brand-neutral and evidence-led rather than making unsupported rankings.

**Verification:** TDD RED reproduced the missing signup component and API validator before implementation. GREEN passes 454 frontend tests across 75 files, 49 API tests and ESLint. The production build prerenders all 317 routes and writes identical 316-URL public and distribution sitemaps. The refreshed dog-food guide keeps one canonical title and description, puts its direct answer before the contents, and has no mobile overflow. The separate uncommitted `web-app/src/data/vets.json` remains excluded.

**Rollback:** Revert the newsletter component, guide refresh, API endpoint, Nginx rate-limit additions, tests and this decision entry. If the endpoint is removed, reload Nginx after restoring the previous API include and restart `vet-api`; the existing site and affiliate tracking remain available.

## 2026-09-10T22:15:00+02:00 - Improve the vet-cost guide for cost-intent traffic

**Context:** Search Console identified `/blog/vet-costs-germany` as the next high-intent improvement target. The page already explained the statutory GOT calculation, but its title did not lead with the user's cost question, the direct answer appeared after the contents navigation, and the page had no dedicated breadcrumb schema or grouped next-step paths. User story: As an English-speaking pet owner in Germany, I want a clear cost answer and the right follow-up guide so that I can plan care without treating a base fee as a guaranteed total.

**Decision:** Retarget the title and description around vet prices, GOT fees and estimates. Put a qualified answer to “How much does a vet cost in Germany?” before the table of contents, keep the existing FAQPage schema, add BreadcrumbList JSON-LD, and date the article as reviewed periodically on 10 September 2026. Add accessible next-step cards for pet insurance, emergency preparation and the Germany vet directory. Make the GOT example table keyboard-focusable with a labelled scroll region and a smaller mobile minimum width.

**Alternatives:** A page-wide price list was rejected because GOT base fees are not guaranteed totals and would create misleading city or treatment averages. A city-specific cost calculator was deferred because the available evidence does not justify universal local prices. Replacing the existing FAQ with a new component was unnecessary because the current FAQ content and schema already cover the main questions.

**Trade-offs:** The question-led title is more specific than the former generic explainer title, while retaining the GOT and Germany terms. The new cards add internal-link paths without introducing a new dependency or affiliate claim. The table remains horizontally scrollable for narrow screens because preserving readable column labels is safer than compressing the figures into ambiguous cells.

**Verification:** TDD RED reproduced the old metadata and missing link/schema expectations. GREEN passes the focused page test, the complete frontend suite with 454 tests across 75 files, ESLint and the production build. The build prerenders all 317 routes and writes identical 316-URL public and distribution sitemaps. Deployment `9f2755e` completed successfully, IndexNow accepted all 316 URLs, and the live 390px check confirms one title, one canonical, FAQ and breadcrumb schema, all three next-step links, the direct answer before the contents, a focusable fee-table region and no horizontal overflow. The full SEO smoke test and `/api/health` check also pass.

**Rollback:** Revert the vet-cost page, its traffic SEO assertions, sitemap date update and this decision entry to the prior deployment commit. This removes the title, direct-answer, breadcrumb and next-step changes without changing the directory dataset or other guide routes.

## 2026-09-10T22:52:00+02:00 - Improve the pet-insurance guide for comparison intent

**Context:** The insurance guide is a natural follow-up from the vet-cost page and contains existing Awin placements, but its title led with a broad guide label, its answer appeared below the contents navigation, and its commercial links were not covered by a single interaction regression. User story: As an English-speaking pet owner in Germany, I want to separate liability from health cover and compare the GOT limits and exclusions before buying or relying on a policy.

**Decision:** Retarget the title and description around the question of whether pet insurance is worth it, while preserving dog, cat, GOT and liability terms. Put a qualified answer before the table of contents, add BreadcrumbList JSON-LD and an FAQ anchor, label the GOT comparison table as a keyboard-focusable scroll region for mobile, and add next-step links to vet costs, dog liability and the directory. Keep all current affiliate destinations, disclosures, `rel="sponsored"` attributes and consent-gated `affiliate_click` events unchanged, with tests covering every commercial placement.

**Alternatives:** A price-led comparison table was rejected because premiums and reimbursement outcomes vary by animal, underwriting and policy wording, and no current evidence supports universal prices. Replacing the existing Awin destinations was rejected because the approved programmes and disclosed paths are already relevant. A separate insurance calculator was deferred until there is a defensible product and claims dataset.

**Trade-offs:** The question-led title is more specific and should better match comparison intent, but it does not promise a universal recommendation. The new internal-link cards add discovery paths without adding a dependency or claiming that any advertiser is a ranking or endorsement. The table remains scrollable on narrow screens to preserve complete policy comparison labels.

**Verification:** TDD RED reproduced the old metadata and missing schema, link-path and commercial-click expectations. GREEN passes the focused insurance and affiliate tests, the complete frontend suite with 454 tests across 75 files, ESLint and the production build. The build prerenders all 317 routes and writes identical 316-URL public and distribution sitemaps. Deployment `7c083f9` completed successfully, IndexNow accepted all 316 URLs, and the live 390px check confirms one title, one canonical, FAQ and breadcrumb schema, four commercial links, the direct answer before the contents, a focusable GOT comparison region, periodic-review wording and no horizontal overflow. The full SEO smoke test and `/api/health` check also pass.

**Rollback:** Revert the insurance page, traffic SEO assertions, affiliate integration assertions, sitemap date update and this decision entry to the prior deployment commit. This removes the comparison-intent refresh without changing affiliate registry values or the directory dataset.

## 2026-09-11T00:05:00+02:00 - Improve national and priority-city emergency routes

**Context:** The national emergency guide already linked to verified city routes, while Berlin, Munich and Hamburg contained official contact workflows. Their metadata and visible freshness dates did not consistently lead with the “find help now” search intent, and the national guide lacked Munich in its city-link grid. User story: As an English-speaking pet owner facing a possible emergency, I want a qualified next action and the correct local route so that I can call the right service without relying on stale directory claims.

**Decision:** Retarget the national emergency guide around night, weekend and 24-hour help, put a qualified “where should you go” answer before the contents, add BreadcrumbList JSON-LD, add the verified Munich route to the city grid, and mark the source review as periodic. Refresh Berlin, Munich and Hamburg titles and descriptions for city-specific emergency intent, add the same call-first answer pattern, add breadcrumbs, and update their periodic review dates. Preserve every existing official phone number, clinic, duty roster, service limitation and safety warning.

**Alternatives:** A single nationwide emergency hotline was rejected because German emergency arrangements are regional and the available official sources do not support one number. A global or all-city data rewrite was deferred because it would increase maintenance risk without new evidence. Adding unverified English-speaking claims to emergency listings was rejected; the guides continue to distinguish official emergency availability from language availability.

**Trade-offs:** Question-led metadata is more specific than the former generic titles and should better match urgent search intent. The national guide remains an orientation page and sends readers to local official routes rather than promising a universal 24/7 service. Breadcrumb schema and periodic review wording improve clarity without adding a client dependency.

**Verification:** TDD RED reproduced the old titles, descriptions, dates, missing national Munich route, missing direct-answer order and absent breadcrumb assertions. GREEN passes the focused emergency tests, the complete frontend suite with 454 tests across 75 files, ESLint and the production build. The build prerenders all 317 routes and writes identical 316-URL public and distribution sitemaps. Deployment `12b9da4` completed successfully: the live national, Berlin, Munich and Hamburg routes return HTTP 200 at 390px with one title, one canonical, Article and BreadcrumbList schema, periodic-review wording and no horizontal overflow; the national route places its direct answer before the contents and exposes the Munich route. The full SEO smoke test passes, `/api/health` returns `{"status":"ok"}`, and IndexNow accepted all 316 URLs.

**Rollback:** Revert the four emergency page files, traffic SEO assertions and this decision entry to the prior deployment commit. This restores the previous metadata and review dates without changing the verified clinic data or directory dataset.

## 2026-09-11T01:28:00+02:00 - Replace Dinner for Dogs short link with a confirmed Awin placement

**Context:** Awin's current-month advertiser report shows five clicks and one pending sale worth EUR 0.26, with Zooplus generating the sale. Dinner for Dogs has one click and no sale. Its site placement used `https://tidd.ly/4au55tO`, which did not expose the joined Awin programme ID `11945`, so commission attribution could not be verified.

**Decision:** Use the confirmed Awin programme `11945` and publisher `2707844` in a central `AFFILIATE_LINKS.dinnerForDogs.dogFoodGuide` placement with a unique `dog_food_dinner_for_dogs` click reference and the advertiser homepage as the destination. Keep the existing disclosure, sponsored rel attribute and click event on the dog-food guide.

**Alternatives:** Keeping the short link was rejected because its network and attribution could not be confirmed. Removing the Dinner placement was rejected because the programme is joined and the guide has direct food-shopping intent.

**Trade-offs:** The Awin redirect adds network tracking to the link and the advertiser currently shows a long average payment time and Exposure Level 2. The placement remains brand-neutral and does not imply a nutritional endorsement.

**Verification:** TDD RED reproduced the untracked `tidd.ly` hostname; GREEN passes the new placement assertion and the existing affiliate integration tests. The complete frontend suite passes 455 tests across 75 files, ESLint passes, and the production build prerenders all 317 routes with identical 316-URL sitemaps. Deployment `f540d84` completed successfully, IndexNow accepted all 316 URLs, `/api/health` returns `{"status":"ok"}`, and the live 390px dog-food page returns HTTP 200 with the Awin `11945` link, click reference `dog_food_dinner_for_dogs`, sponsored rel attribute and no horizontal overflow. Awin's current-month report remains at 5 clicks, 1 pending sale, EUR 0.26 commission, with Zooplus producing the sale.

**Rollback:** Restore the previous `DINNER_FOR_DOGS_URL` short link in `PetFoodGermany.tsx`, remove the central placement and its test, then redeploy the prior working commit `12b9da4` if the Awin destination misroutes or fails tracking.

## 2026-09-11T01:56:00+02:00 - Standardize priority article framing and newsletter readability

**Context:** The footer newsletter used dark text on a dark surface, making the offer and consent copy difficult to read. The signup did not explain the post-submit state clearly. The five priority guides for food, costs, insurance and breed rules also carried diverging outer wrappers and review metadata, which made the site feel inconsistent even though their URLs and SEO content were separate.

**Decision:** Add a reusable `ArticleLayout` with the shared header, sidebar, responsive main column and footer, plus a reusable `ArticleHeader` for the eyebrow, title and periodic-review metadata. Migrate the dog-food, cat-food, vet-cost, pet-insurance and breed-restrictions guides to those shared primitives while preserving their routes, article content, schema and affiliate disclosures. Add an explicit dark footer tone for the newsletter and replace the ambiguous success message with a clear subscribed state and manual-unsubscribe instruction.

**Alternatives:** A full visual rewrite of every long-tail page was deferred because it would increase regression and maintenance risk before the shared system is proven. One-off color and spacing fixes on each page were rejected because they would preserve the structural drift. Automated email campaigns remain deferred until a newsletter provider and data-processing decision exist.

**Trade-offs:** The shared frame improves hierarchy, mobile behavior and future maintenance, but the remaining long-tail guides still need to be migrated in later batches. The success state explains the current manual periodic-update workflow rather than implying automated campaigns. No subscriber data or email address is exposed to analytics.

**Verification:** TDD RED reproduced the low-contrast footer state, unclear success copy and missing shared layout/header primitives. GREEN passes 458 frontend tests across 77 files and ESLint. The production build prerendered all 317 routes and wrote the expected 316-URL sitemaps. Deployment `5f6cbdb` completed successfully, served HTTP 200 and IndexNow accepted all 316 URLs. Live mobile checks at 390px confirm one title, one canonical, one H1, the shared article frame on all five priority guides, matching answer-to-newsletter-to-contents flow on both food guides, readable footer colors (`rgb(245, 235, 224)` heading text), and no horizontal overflow. The separate uncommitted `web-app/src/data/vets.json` remains excluded.

**Rollback:** Revert the newsletter tone/message, shared article primitives, five migrated page wrappers, related tests and this decision entry, then redeploy the prior working commit `f540d84`. This restores the previous article frames without touching the directory dataset or affiliate registry.

## 2026-09-11T16:03:00+02:00 - Compact directory listing cards without reducing accessibility

**Context:** A mobile directory screenshot showed oversized listing cards with generous padding, a large title treatment and wide gaps between the address, evidence, actions and reporting row. User story: As a visitor comparing English-speaking vets, I want to scan more practices per screen while keeping every important action easy to tap.

**Decision:** Reduce `VetCard` outer padding, radius, title scale, address padding, evidence spacing and action gaps. Keep primary links, map controls, confirmation and report controls at the existing minimum 44px touch target. Tighten the specialist-focus panel in the same way.

**Alternatives:** Reducing touch targets or hiding verification and reporting controls was rejected because it would harm mobile accessibility and trust signals. A full card redesign was deferred until the compact treatment is validated on the live directory.

**Trade-offs:** Cards occupy less vertical space and scan faster, while long practice names and evidence still wrap. The visual hierarchy remains unchanged: practice identity, evidence, contact actions, community confirmation and report path.

**Verification:** TDD RED reproduced the larger card spacing. GREEN passes 459 frontend tests across 77 files, ESLint and the type-check. The production build prerendered all 317 routes. Deployment `0713c79` completed successfully, served HTTP 200 and IndexNow accepted all 316 URLs. Live `/vets/berlin` checks at 390px and desktop width confirm compact cards, 44px website/action controls and no horizontal overflow. The separate uncommitted `web-app/src/data/vets.json` remains excluded.

**Rollback:** Revert the compact card component, specialist-focus spacing, test and this decision entry, then redeploy the prior working commit `5f6cbdb`.

## 2026-09-11T16:42:00+02:00 - Refine homepage desktop card density in local preview

**Context:** The first compact-card release reduced mobile height, but the homepage desktop split view still appeared too tall because desktop padding remained larger and the hidden desktop map control had 50px line height, stretching the action row.

**Decision:** Keep the mobile treatment and remove the desktop padding increase. Reduce the desktop map control to the same 44px action height so the website, map and selection controls align without shrinking their accessible touch targets.

**Alternatives:** Reducing controls below 44px was rejected. Removing the map or reporting controls was rejected because they are core directory actions. A homepage-only duplicate card was rejected in favor of one shared card component.

**Trade-offs:** The local homepage preview is denser on desktop and preserves the current mobile hierarchy. This refinement is intentionally not deployed until the user reviews the local version.

**Verification:** TDD RED reproduced the desktop `py-3` map control and compact-spacing mismatch. GREEN passes 459 frontend tests across 77 files, ESLint and the type-check. Local homepage measurements show approximately 321px card height at 1440px width, 44px action controls and no horizontal overflow.

**Rollback:** Revert the uncommitted desktop-density refinement and restore the deployed `0713c79` card behavior if the local preview is not preferred.

## 2026-09-11T17:07:54+02:00 - Fix responsive directory layout in local preview

**Context:** The responsive audit found that the split directory/map layout activated at 768px, leaving tablets with a 322-344px directory pane, clipped header navigation, and heavily wrapped vet names. Narrow city filters also overflowed horizontally, and the fresh-session cookie panel covered too much of the mobile viewport.

**Decision:** Keep the directory single-column through tablet widths and activate the map split at the large breakpoint. Use a 38% directory / 62% map split on large desktops, wrap city filters with 44px minimum controls, keep the refine controls collapsed until large screens, and constrain the cookie panel to a compact, scrollable mobile bottom sheet. Preserve the shared compact VetCard treatment and hide map-only selection controls until the map is visible.

**Alternatives:** Keeping the split at the medium breakpoint was rejected because it caused the observed tablet clipping. Hiding city filters was rejected because they are a primary discovery path. Shrinking controls below 44px was rejected for accessibility.

**Trade-offs:** Tablet users see the full directory before the map appears on large screens. At very narrow widths, city filters use additional vertical space instead of hiding options off-screen. The responsive refinement remains local-only until the user reviews it.

**Verification:** RED tests reproduced the medium-breakpoint split, nowrap city filters, and unconstrained cookie sheet. GREEN passes 461 frontend tests across 77 files, ESLint, TypeScript, the production build, and the 317-route prerender. Local viewport checks at 320, 390, 600, 767, 768, 820, 1024, 1440, and 1648px show no document-level horizontal overflow or clipped header links.

**Rollback:** Revert the responsive changes in `Home.tsx`, `VetFilters.tsx`, `VetCard.tsx`, `CookieConsent.tsx`, their tests, and this entry, then restore the deployed `0713c79` behavior.

## 2026-09-11T17:23:00+02:00 - Keep tablet directory full-width and tighten desktop cards locally

**Context:** The follow-up local review showed that the medium-large tablet view still felt like an almost endless split-pane scroll, while narrowed desktop cards remained visually oversized.

**Decision:** Move the map split and desktop header scaling to the extra-large breakpoint so widths through 1024px keep a full-width directory. Add a small extra-large card density treatment that preserves 44px controls while reducing desktop padding and non-essential vertical gaps.

**Trade-offs:** The map begins at 1280px instead of 1024px, prioritizing readable listings on tablets. Desktop cards lose a small amount of whitespace but keep the same information hierarchy and touch targets. This remains local-only pending review.

**Verification:** RED tests reproduced the old medium-large split and missing desktop-density classes. GREEN passes 461 frontend tests across 77 files, ESLint, TypeScript, the production build, and the 317-route prerender. Local checks show 768-1024px full-width cards at approximately 345px height and 1280-1440px split cards at approximately 350.5px height, with no horizontal overflow or clipped header links.

**Rollback:** Revert the extra-large breakpoint and desktop-density changes in `Home.tsx`, `VetCard.tsx`, `ConfirmEnglish.tsx`, `PracticeFocus.tsx`, their tests, and this entry, then restore the prior local responsive state.

## 2026-09-11T17:34:15+02:00 - Deploy responsive directory refinement

**Context:** The reviewed local responsive refinement was approved after tablet and desktop checks.

**Deployment:** Commit `85a2f7e` was pushed to `main` and deployed successfully. The deployment prerendered 317 pages, generated a 316-URL sitemap, returned HTTP 200, and IndexNow accepted all 316 URLs.

**Verification:** Live homepage checks at 1024px, 1280px, and 1440px show the intended full-width tablet directory, extra-large map split, card heights of approximately 345px to 350.5px, no clipped header links, and no document-level horizontal overflow.

**Rollback:** Redeploy the previous known-good commit `0713c79` if the live responsive behavior needs to be reverted.

## 2026-09-12T18:04:34+02:00 - Search Console indexing and traffic audit

**Context:** The post-deployment Search Console review was requested before spending the remaining URL-inspection or indexing quota.

**Evidence:** The `/sitemap.xml` property entry was submitted and last read on 10 September 2026 with status **Success** and 316 discovered pages. The Pages report last updated 4 September 2026 and showed 271 indexed pages versus 274 not indexed. The not-indexed reasons were 98 alternative pages with a proper canonical, 75 pages with redirects, 57 crawled but currently not indexed, 19 discovered but currently not indexed, 16 excluded by `noindex`, 5 duplicates without a selected canonical, 2 soft 404s, 1 not found URL, and 1 redirect error. The first crawled-not-indexed examples included `/blog/pet-dental-care-germany`, `/blog/public-transport-dogs-hamburg`, and several district vet pages. Discovered-not-indexed examples included `/about`, `/blog/eu-pet-passport-germany`, `/blog/best-dog-parks-berlin`, `/blog/german-vet-survival-kit-phrases`, `/blog/pet-vaccination-costs-germany`, and `/blog/public-transport-with-dogs-frankfurt`.

**Traffic opportunity:** For the last 28 days (14 August to 10 September 2026), Search Console reported 153 clicks, 20.4k impressions, 0.8% average CTR, and average position 10.7. The clearest page-level opportunities were `/blog/best-dog-food-germany` (6,406 impressions, 0.3% CTR, position 9.4), `/blog/breed-restrictions-germany` (2,854 impressions, 0.9% CTR, position 7.1), `/blog/vet-costs-germany` (1,284 impressions, 0.6% CTR, position 5.1), and `/blog/best-cat-food-germany` (1,436 impressions, 1.3% CTR, position 8.5).

**Health checks:** HTTPS showed 0 non-HTTPS URLs and no critical issues. Manual actions and Security issues both showed no issues detected.

**Decision:** Do not request indexing blindly while quota is constrained. Prioritize content and internal-link improvements on the four high-impression pages, then request inspection for the 19 discovered-not-indexed guide pages and the 57 crawled-not-indexed URLs in small batches after quota reset. Treat canonical, redirect, `noindex`, duplicate, soft-404, and the single 404 counts as mostly intentional until each URL is checked against the sitemap and canonical contract.

**Rollback:** No production change was made by this audit. Any later content or metadata change should be verified locally before deployment and can be reverted through the normal Git deployment path.

## 2026-09-12T18:18:41+02:00 - Improve dog-food guide search conversion locally

**Context:** Search Console showed `/blog/best-dog-food-germany` receiving 6,406 impressions with a 0.3% CTR and average position 9.4 over the last 28 days.

**Decision:** Strengthen the page's search promise without making unsupported brand rankings. The title and description now lead with the user's comparison intent, the freshness marker and Article schema use the current review date, and the article adds a compact format-comparison table plus nearby links to vet costs, pet insurance and first-vet-visit guidance.

**Trade-offs:** The guide remains evidence-based and does not call a product or format universally best. The table uses qualitative comparisons instead of unsupported price claims. The changes are local-only until the user reviews the preview.

**Verification:** The focused conversion tests and existing SEO/affiliate tests pass. Full verification passes 463 frontend tests, ESLint, TypeScript, the production build, 317 prerendered routes and a 316-URL sitemap. The local prerender contains the updated title, description, review date, comparison table and internal guide navigation.

**Rollback:** Revert `PetFoodGermany.tsx`, its focused test, the updated SEO expectations, the dog-food sitemap last-modified date, and this entry if the local review is not preferred.

## 2026-09-12T19:28:46+02:00 - Deploy dog-food guide search conversion improvement

**Context:** The updated dog-food guide was reviewed in the local preview and approved for production.

**Deployment:** Commit `bbfbf82efa78d45bfd167a297486e22fd7dc651e` was pushed to `main` and deployed through the existing VPS workflow. The deployment rendered 317 pages, generated a 316-URL sitemap, returned HTTP 200, and IndexNow accepted all 316 URLs.

**Verification:** The live guide returns HTTP 200 and contains the updated title, description, periodic review marker, format-comparison table, internal guide links, and `dateModified` value. The live sitemap contains the dog-food URL with `<lastmod>2026-09-12</lastmod>`.

**Rollback:** Redeploy the previous production commit `ebae7d2` if the guide change needs to be reverted.

## 2026-09-12T23:51:20+02:00 - Improve breed-restrictions guide search conversion locally

**Context:** Search Console showed `/blog/breed-restrictions-germany` receiving 2,854 impressions with a 0.9% CTR and average position 7.1 over the last 28 days. The page already covered the relevant law, but the opening did not give searchers a compact Pit Bull versus Rottweiler answer.

**Decision:** Reframe the title and description around banned dog breeds, Pit Bull, Rottweiler and state rules. Add a quick-answer block separating federal import from state keeping, add a compact top-of-page path to the two related restricted-dog guides, and advance the review date to 12 September 2026. Preserve the official legal sources and the existing cautious wording.

**Trade-offs:** The title is intentionally broader than the prior Pit Bull question to cover the high-impression Rottweiler and state-rule intent. The quick answer remains qualified and does not present state keeping rules as a nationwide ban.

**Verification:** The focused conversion and traffic SEO tests pass (37 tests). Full tests, lint, TypeScript, production build, and local preview remain required before deployment.

**Rollback:** Revert `BreedRestrictionsGermany.tsx`, its focused test, the updated traffic SEO expectations, the sitemap last-modified date, and this entry if the local preview is not preferred.

## 2026-09-14T23:40:00+02:00 - Standardize restricted-dog comparison guide locally

**Context:** The Germany breed-restrictions guide now has a compact opening structure. The related international comparison guide should provide the same immediate orientation before readers work through country-specific sources.

**Decision:** Add a country-by-country quick-answer panel, a consistent periodic verification marker, and top-of-page links to the Germany breed-restrictions and relocation guides. Renumber the table of contents and article sections so the page has one clear reading path.

**Trade-offs:** The new cards summarize the existing article rather than adding new legal claims. Country rules remain qualified, and official source links stay in the detailed sections where the relevant context is explained.

**Verification:** Focused conversion and traffic SEO tests pass. Full tests, lint, TypeScript, production build, local preview, and deployment checks remain required before production release.

**Rollback:** Revert `RestrictedDogLawsByCountry.tsx`, its focused test, the updated traffic SEO expectations, and this entry if the local preview is not preferred.

## 2026-09-15T00:17:00+02:00 - Improve vet-costs guide search conversion locally

**Context:** Search Console showed `/blog/vet-costs-germany` receiving 1,284 impressions with a 0.6% CTR and average position 5.1 over the last 28 days.

**Decision:** Add an immediate four-card cost summary, a consistent periodic verification marker, and top-of-page links to the pet insurance, first-vet-visit, and emergency guides. Keep the statutory fee explanation and existing official sources unchanged.

**Trade-offs:** The cards summarize the existing GOT explanation without presenting a universal average bill or unsupported package price. The first-vet-visit link improves discovery but adds one more navigation element above the table of contents.

**Verification:** Focused conversion and traffic SEO tests pass. Full tests, lint, TypeScript, production build, local responsive preview, and deployment checks remain required before production release.

**Rollback:** Revert `VetCostsGermany.tsx`, its focused test, the updated traffic SEO expectation, the vet-costs sitemap last-modified date, and this entry if the local preview is not preferred.

## 2026-09-15T07:48:00+02:00 - Improve cat-food guide search conversion locally

**Context:** The cat-food guide remains a high-intent comparison page with room to improve click-through from search by answering the format and suitability question earlier.

**Decision:** Add an immediate four-card choice summary, a compact wet/dry/mixed-format comparison table, a consistent periodic review date, and top-of-page links to vet-cost, insurance, and first-vet-visit guidance. Preserve the evidence-based wording and existing affiliate disclosures.

**Trade-offs:** The page does not rank brands or claim one format is universally best. The additional table repeats a small amount of the existing wet-versus-dry explanation to make the comparison scannable without changing the medical guidance.

**Verification:** Focused conversion and traffic SEO tests pass. Full tests, lint, TypeScript, production build, local responsive preview, and deployment checks remain required before production release.

**Rollback:** Revert `CatFoodGermany.tsx`, its focused test, the updated traffic SEO expectations, the cat-food sitemap last-modified date, and this entry if the local preview is not preferred.

## 2026-09-15T08:04:00+02:00 - Reduce affiliate disclosure visual weight locally

**Context:** The cat and dog food guides had large affiliate callouts and separate commercial-disclosure cards that were compliant but visually dominant, making the articles feel more promotional than editorial.

**Decision:** Keep the full affiliate relationship and suitability wording visible, but move it into a compact two-tier sponsored callout and a muted disclosure strip. Add consistent region labels, smaller type, compact badges, and responsive button layouts across the shared callout plus the cat and dog purchase sections.

**Trade-offs:** The disclosure remains visible and accessible, while the reduced type scale and lighter background make it less dominant. The shared callout change affects every guide that uses an affiliate placement, so local review is required before deployment.

**Verification:** Focused affiliate and cat conversion tests pass (4 tests). Full tests pass (472 tests across 82 files), ESLint, TypeScript, production build, 317 prerendered routes, and a 316-URL sitemap generation pass. Local responsive visual review remains required before production release.

**Rollback:** Revert `AffiliateCallout.tsx`, `AffiliateCallout.test.tsx`, `CatFoodGermany.tsx`, `CatFoodGermany.conversion.test.tsx`, `PetFoodGermany.tsx`, and this entry if the local visual review is not preferred.

## 2026-09-15T09:01:00+02:00 - Standardize legacy guide introductions locally

**Context:** The site had a shared `ArticleHeader`, but only a small subset of guides used it. Older guides therefore had inconsistent title spacing, category labels, and no visible periodic review marker.

**Decision:** Migrate the German vet phrases, pet sitting, and Berlin public-transport guides to the shared header hierarchy and add the same periodic review marker used by the newer high-intent guides. Preserve the article body, table of contents, navigation, and source content.

**Trade-offs:** This is the first migration batch rather than a risky all-at-once rewrite. It establishes the visual contract on three representative legacy guides before the remaining guides are migrated.

**Verification:** New structure tests pass. Full tests pass (475 tests across 85 files), ESLint, TypeScript, production build, 317 prerendered routes, 316 sitemap URLs, and local responsive checks at 390px and 1440px with no horizontal overflow.

**Rollback:** Revert `GermanVetPhrases.tsx`, `PetSittingGermany.tsx`, `PublicTransportBerlin.tsx`, their structure tests, and this entry if the local preview is not preferred.

## 2026-09-15T09:14:00+02:00 - Extend legacy guide header migration locally

**Context:** The first header migration established the shared title and review hierarchy on three legacy guides. Four additional high-value guides still used bespoke title and freshness blocks.

**Decision:** Migrate the moving-pet entry guide, Berlin apartment guide, pet GPS guide, and international restricted-dog guide to `ArticleHeader`. Use the common periodic review marker, update their article-schema modification dates to 15 September 2026, and preserve guide-specific notes such as non-commercial travel scope and affiliate-link update context.

**Trade-offs:** The pages now have a consistent opening rhythm and clearer freshness signal. The GPS guide keeps its separate affiliate-update note, and the moving-pet guide keeps its scope caveat below the shared header so the migration does not remove useful context.

**Verification:** New structure tests pass. Full tests pass (479 tests across 86 files), ESLint, TypeScript, production build, 317 prerendered routes, 316 sitemap URLs, and local responsive checks at 390px and 1440px with no horizontal overflow across all seven migrated guides.

**Rollback:** Revert the four migrated page files, the legacy header structure test, the updated existing expectations, the sitemap last-modified dates, and this entry if the local preview is not preferred.

## 2026-09-16T09:20:00+02:00 - Close reported Essen practice listing

**Context:** A reader reported that `Internal-Essen-1` was no longer operating. The listing pointed to `tierklinik-essen.de`, used an Essen address, and had not been scanned since January 2025.

**Evidence:** The listed domain redirects to a domain-parking page. The supplied Google evidence marks the former Stadtwald location permanently closed, while independent veterinary directories identify the former practice at Waldfriedstraße 10 in Frankfurt rather than the listed Essen address.

**Decision:** Set the record's verification status to `Permanently Closed`, retain the record and old contact fields for audit history, add the report and corroborating source URLs to the verification evidence, and set its community status to `Unverified`. The shared active-listing filter now excludes it from public city, district, and sitemap routes.

**Verification:** Added a regression test confirming the record remains auditable but is excluded from display. Focused data and active-listing tests pass (156 tests), full tests pass (479 tests), lint and TypeScript pass, and the production build renders 316 pages with a 315-URL sitemap. Essen is no longer represented by this closed listing in generated routes.

**Rollback:** Restore the `Internal-Essen-1` verification block and remove this entry and its regression-test change if the evidence is later disproved.

## 2026-09-16T10:05:40+02:00 - Refresh first stale clinic evidence batch locally

**Context:** The quality queue identified older active records whose last scan was January 2025. Current official clinic sites confirm that four high-priority clinics remain active, but the pages reviewed do not by themselves prove English availability.

**Decision:** Refresh `Internal-6` (TiHo Hannover), `Internal-1` (LMU Munich), `Internal-Nuremberg-1` (Tierklinik Nürnberg Hafen), and `Internal-4` (Tierklinik Ismaning) to the current scan date, link their current clinic-owned websites, and keep their evidence classification community-based. Add an explicit booking confirmation note rather than upgrading them to official English verification.

**Trade-offs:** The directory now has current operational sources and contact links for these records, while the conservative evidence label avoids implying that an official clinic page explicitly guarantees English service.

**Verification:** Added a focused data regression test for all four records. The focused test passes (4 tests), the full suite passes (481 tests across 86 files), lint and TypeScript pass, and the production build renders 316 routes with a 315-URL sitemap. This batch remains local and has not been deployed.

**Rollback:** Revert the four targeted records, the focused regression test, and this entry if the source review is superseded or the local preview is not preferred.

## 2026-09-18T15:22:57+02:00 - Refresh third stale clinic evidence batch locally

**Context:** The next queue review found current first-party evidence for the JLU Gießen small-animal clinic and Tierklinik Lüneburg. Three neighboring records were not changed because the evidence was conflicting or insufficient: the Hamburg Sörensen record points to a Hamburg address while current clinic results point to Berlin, the Cologne Wichert record has no reliable first-party result, and the Heidelberg Dr. Maurer record appears to have moved or been rebranded.

**Decision:** Refresh `Internal-Giessen-1` to the current JLU clinic address and appointment contact, and refresh `Internal-Luneburg-1` to the current clinic phone and address format. Add current official source URLs and keep both records community-confirmed with an explicit English booking check.

**Trade-offs:** Two stale records are now operationally current without overstating language support. The three unresolved records remain visible for manual verification rather than being silently rewritten or removed.

**Verification:** Added the two-record regression coverage. The focused test passes (6 tests including the prior four-record batch), the full suite passes (485 tests across 86 files), lint and TypeScript pass, and the production build renders 316 routes with a 315-URL sitemap. This third batch remains local and has not been deployed.

**Rollback:** Revert the two targeted records, the focused regression-test additions, and this entry if the source review is superseded or the local preview is not preferred.

## 2026-09-16T10:14:00+02:00 - Refresh second stale clinic evidence batch locally

**Context:** The next oldest active records included four major clinics last scanned in January 2025. Official sources still identify the clinics, and two records had materially outdated contact details.

**Decision:** Refresh `Internal-Hamburg-1` (Tierklinik Lademannbogen), `Internal-Cologne-1` (Tierklinik Köln-Süd/Kellerwessel), `Internal-Bremen-1` (Kleintierklinik Bremen), and `Internal-Augsburg-1` (AniCura Kleintierspezialisten Augsburg). Update current websites, contact details, addresses, coordinates, and district where the official source made the correction clear. Keep the evidence classification community-based and add the booking confirmation note.

**Trade-offs:** The public directory now points to current clinic-owned destinations and no longer sends visitors to the stale Cologne or Bremen contact details. English availability remains explicitly conditional because the reviewed official pages do not guarantee English service.

**Verification:** Added a focused regression test for all four records. The focused test passes (4 tests), the full suite passes (484 tests across 86 files), lint and TypeScript pass, and the production build renders 316 routes with a 315-URL sitemap. This second batch remains local and has not been deployed.

**Rollback:** Revert the four targeted records, the focused regression test, and this entry if the source review is superseded or the local preview is not preferred.
## 2026-09-18T16:04:00+02:00 - Refresh Heidelberg clinic successor record locally

**Context:** The Heidelberg audit record for Tierärztliche Klinik Dr. Maurer still pointed to Edinger Riedweg 55 with no website and a 2025 scan date. Current first-party pages identify the active practice as Tierärztliches Zentrum an der Feuerwache Heidelberg at Baumschulenweg 10, with telephone 06221 166800 and current opening and emergency information.

**Decision:** Update `Internal-Heidelberg-1` to the current clinic name, address, coordinates, telephone number and official website. Keep the listing community-evidenced and retain the booking confirmation language because the official pages do not independently verify English service. Record the official contact, home and imprint pages as source URLs and scan the record on 2026-09-18.

**Verification:** The focused queue test passes for all seven refreshed records. The remaining Hamburg Sörensen and Cologne Wichert records are intentionally not changed because available evidence does not prove a current English-speaking practice at their stored locations.

**Rollback:** Restore the prior `Internal-Heidelberg-1` fields in `web-app/src/data/vets.json` and remove this decision entry. No deployment was performed.

## 2026-09-18T19:40:00+02:00 - Separate patient and practice confirmation evidence locally

**Context:** The directory's one-click English confirmation flow did not distinguish a pet owner's report from a confirmation supplied by the practice itself.

**Decision:** Keep the one-click action explicitly patient-based and label its result as community evidence. Add a separate practice-representative contact path that pre-fills the listing identity and asks for an official practice contact or page. Support a distinct `Practice Confirmed` evidence label and explain the difference in city summaries, evidence panels and the Quality Promise.

**Trade-offs:** Practice confirmation requires human review before the public data is promoted, so it is slower than the anonymous patient report. The distinction prevents a community report from being presented as a clinic endorsement while still giving practices a clear correction route.

**Verification:** Targeted confirmation, city-summary, district and directory-filter tests pass (28 tests). The full suite passes (490 tests across 86 files), ESLint and TypeScript pass, and the production build renders 316 pages with a 315-URL sitemap. This change is local only and has not been deployed.

**Rollback:** Revert the confirmation component, practice contact prefill and evidence-presentation changes, their tests, and this entry if the two-tier workflow is not preferred.

## 2026-09-19T13:09:22+02:00 - Add Hund unterwegs placements to relevant dog guides locally

**Context:** Awin approved the Hund unterwegs DE partner programme (AID 22115) on 2026-09-16. Its profile reports a 10% commission, Germany targeting, a 30-day cookie and no product feed.

**Decision:** Add clearly disclosed sponsored Hund unterwegs links to the moving-with-pets checklist, Berlin public-transport guide and dog-food shopping section. Each placement uses a distinct Awin clickref, a direct destination to `https://hund-unterwegs.de/`, and `rel="sponsored"`. The links are recommendations for practical dog supplies only and do not imply veterinary, travel-authority or product-quality endorsement.

**Verification:** Focused affiliate, structural, programme-integration and dog-food conversion tests pass (11 tests across 4 files). Full tests, lint, TypeScript and the production build remain to be run. This change is local only and has not been deployed.

**Rollback:** Remove the three Hund unterwegs entries from `web-app/src/utils/affiliateLinks.ts`, remove the three placements and their focused expectations, and delete this decision entry.

## 2026-09-19T16:41:20+02:00 - Test one responsive Hund unterwegs HTML5-style banner locally

**Context:** Awin offers creative assets for the approved Hund unterwegs programme, but the creative page requested a fresh login during implementation. Embedding an unverified third-party asset would make the test opaque and could introduce unwanted dimensions or loading behaviour.

**Decision:** Use a small first-party HTML5/CSS banner component for one controlled placement on the moving-with-pets guide. It uses the approved Awin destination with a dedicated `hund_unterwegs_moving_banner` clickref, opens in a new tab, includes `rel="sponsored"`, and keeps the advertising disclosure outside the clickable area. Replace the larger moving-guide callout rather than stacking a second ad.

**Trade-offs:** The banner is a controlled visual test rather than the advertiser's uploaded creative, so it avoids external asset and layout risk but does not yet test Awin's native HTML5 creative. The homepage and vet cards remain unchanged.

**Verification:** The component and moving-guide affiliate tests pass (2 tests). Full tests, lint, TypeScript and production build remain to be run. This change is local only and has not been deployed.

**Rollback:** Restore the moving-guide `AffiliateCallout`, remove `AffiliateBanner.tsx` and its test, remove the dedicated banner clickref, and delete this decision entry.

## 2026-09-22T15:45:00+02:00 - Strengthen AdSense value signals and reduce thin directory indexing

**Context:** AdSense rejected the site for low-value content. The audit found many district routes containing only one practice, alongside guide pages that needed a clearer editorial standard and less dominant commercial framing.

**Decision:** Treat a district route as indexable only when it contains at least two practices. Single-practice district pages remain accessible for direct visitors, but receive `noindex`, are excluded from prerendering and are removed from the sitemap until they offer a meaningful local comparison. Add a visible editorial-standard section to the guide hub, an editorial-review signal to shared guide headers, and a shorter periodic-freshness disclaimer with a direct outdated-detail report path. Keep the sponsored partner placement after the complete editorial guide hierarchy so commercial content does not lead the resource hub.

**Trade-offs:** The sitemap falls from 315 to 152 URLs and removes 170 thin district routes from indexable output. This deliberately reduces crawlable surface while the directory earns more practices and stronger local evidence. Direct route access remains available through the SPA and city navigation. The threshold can be revisited when single-practice districts gain a second independently useful listing.

**Verification:** The focused remediation tests pass, the full Vitest suite exits green, ESLint and TypeScript pass, and the production build renders 153 pages with a 152-URL sitemap. Leipzig-Plagwitz is not prerendered or present in the sitemap, while the guide hub contains the editorial-standard section. Changes are local only and have not been deployed.

**Rollback:** Restore the prior district route and sitemap inclusion logic, remove the editorial-standard and shared-header additions, restore the longer disclaimer, and delete this decision entry. Re-run the full test suite and production build before redeploying.

## 2026-09-22T16:35:00+02:00 - Remove stale generated routes during VPS copy

**Context:** The first AdSense remediation deploy produced the new 152-URL sitemap, but the VPS copy step used `cp -r` without removing old generated route directories. A previously prerendered single-practice page therefore remained live even though it was no longer in the new build output.

**Decision:** Before copying `web-app/dist`, remove only the top-level entries present in that current build. This avoids unsafe `rsync --delete` behaviour against the checked-out source tree while ensuring removed prerendered routes cannot survive on the nginx document root.

**Verification:** Added a deployment reliability test for cleanup ordering and the generated-output list. The focused deployment test passes 4/4. A second deployment is required to remove the stale live files from the first rollout.

**Rollback:** Restore the previous copy-only block in `deploy.sh` if the cleanup ever targets an unexpected generated entry. Re-run the deployment reliability test before deploying again.

## 2026-09-22T16:45:00+02:00 - Prerender noindex district routes for reliable head delivery

**Context:** The VPS kept a stale static copy of a removed district route while the first cleanup fix was still propagating. A client-only `noindex` tag would not be reliable on a stale or directly fetched HTML file.

**Decision:** Prerender every active district route, including single-practice districts, while the page itself emits `noindex` and the sitemap continues to include only districts with at least two practices. This guarantees the thin-page directive is present in the static HTML and lets the deployment copy overwrite any legacy route file. The route remains accessible to visitors without being promoted for search indexing.

**Trade-offs:** The build renders more directory pages, but the extra static output is small compared with the reliability gained for crawler-visible metadata. The sitemap and indexability policy remain unchanged.

**Verification:** The prerender readiness contract and deployment reliability tests pass. A production build and a follow-up deploy are required to confirm the live static head.

**Rollback:** Restore the count filter in `web-app/scripts/prerender.js` only if build time becomes operationally unacceptable, but retain the deployment cleanup and verify that stale route files are removed.

## 2026-09-24T21:02:00+02:00 - Add visitor guidance to single-practice district pages

**Context:** Single-practice district pages remain useful for direct visitors, but they do not yet provide enough local comparison to justify indexing. Visitors still need a clear next step and practical booking guidance.

**Decision:** Keep these pages `noindex` while adding a compact “Plan your visit” section with evidence review, English-team availability, new-patient acceptance, service and emergency checks, plus links to the city directory, evidence standards, and nearby city directories. The section is shown only when a district has one active practice, so multi-practice pages keep their existing layout.

**Trade-offs:** Single-practice pages become more useful without expanding their indexable footprint. Nearby links use the existing verified city-centre calculation, so a district may show no nearby cards when the dataset lacks usable verified coordinates.

**Verification:** The district SEO test passes with the new support section and the existing noindex/structured-data assertions. Full tests, lint, TypeScript, and the production build remain to be run. This change is local only and has not been deployed.

**Rollback:** Remove the conditional support section and nearby-city imports from `web-app/src/pages/DistrictVets.tsx`, remove its test assertions, and delete this decision entry.

## 2026-10-08T13:28:34+02:00 - Keep low-depth district routes out of internal discovery

**Context:** Single-practice district routes are intentionally `noindex`, but city pages and listing cards still linked to them as if they were comparable directory pages. That created doorway-style internal navigation and weakened the distinction between useful city directories and thin district routes.

**Decision:** Use the shared district index policy for city navigation and city listing cards. Link only to districts with at least two practices, while showing single-practice areas as plain, non-linking context with a reminder to use city filters and confirm details directly.

**Trade-offs:** Single-practice districts remain reachable by direct URL and retain their booking guidance, but they receive fewer internal links until enough local listings exist. Multi-practice districts keep their comparison pages and crawlable navigation.

**Verification:** Added a regression test for Berlin district navigation and card labels. The focused CityVets suite passes (27 tests), the full Vitest suite passes (501 tests), ESLint passes, TypeScript/build passes, and the production build generates 316 prerendered pages with a 152-URL sitemap. This change is local only and has not been deployed.

**Rollback:** Restore the prior all-district link rendering in `web-app/src/pages/CityVets.tsx` and `web-app/src/components/vet/CityVetFinder.tsx`, remove the regression test, and delete this decision entry.

## 2026-10-08T13:38:00+02:00 - Deploy directory quality improvements

**Context:** The verified low-depth district navigation changes were pushed after local tests and production build verification.

**Decision:** Deploy commit `9632e30` through the VPS pull-based deployment and retain the 152-URL sitemap and static `noindex` output for single-practice district routes.

**Verification:** Live Leipzig-Plagwitz returns HTTP 200 with `Plan your visit` and `noindex`; live Berlin exposes multi-practice district links and the non-linking `Single-practice areas` context; the live sitemap contains 152 URLs; `robots.txt` points to the sitemap; and `ads.txt` returns the expected AdSense publisher line.

**Rollback:** Revert commit `9632e30`, push the revert to `main`, and allow the VPS pull timer to deploy it. Recheck the live district head and sitemap after rollback.

## 2026-10-22T20:00:00+02:00 - Hostinger PHP vulnerability alert assessed

**Context:** Hostinger reported critical PHP vulnerabilities and recommended checking VPS PHP versions. The EnglishSpeakingGermany VPS runs Nginx serving the static site and a Python Gunicorn API.

**Decision:** Treat the PHP alert as non-applicable to this site. The VPS has no PHP binary or installed PHP packages, no PHP-FPM or Apache service, no Nginx FastCGI/PHP route, no deployed PHP application files outside a dependency fixture, and `/index.php`, `/info.php`, and `/phpinfo.php` return 404. Do not install PHP or run a PHP upgrade.

**Follow-up:** The VPS currently reports 81 general Ubuntu/Docker/Python package upgrades, while unattended-upgrades is enabled and active. Handle that as a separate maintenance window with a snapshot, staged upgrade, service checks, and rollback plan. No package changes were made during this assessment.

**Verification:** Read-only SSH checks confirmed Ubuntu 24.04.4 LTS, active `nginx` and `vet-api` services, no PHP packages, no PHP listener, and no exposed PHP endpoints. No reboot is currently required.

**Rollback:** No runtime change was made. If the future general maintenance upgrade causes an issue, restore the VPS snapshot and restart the affected service from the recorded pre-upgrade state.

## 2026-10-16T03:05:00+02:00 - Manual adjudication queue for community confirmations

**Context:** The confirmation log contains 155 records for 41 unique practice IDs. Automated promotion is intentionally disabled, and the production confirmation-email kill switch remains off while the submissions are reviewed.

**Decision:** Create a dated review queue at `data/processing/confirmation_review_2026-10-16.md`. Treat repetition as a priority signal only, reject the seven suspicious payload-like submissions tied to `erfurt-kleintierpraxis-dichterviertel` as untrusted attack traffic, and require an official practice source or attributable patient/vet evidence before any directory status changes. Do not alter `community_status`, verification status, or `last_scanned` during triage.

**Verification:** The report contains all 40 active-candidate IDs, submission counts, catalog source URLs, and official-site reachability notes. The `vetzentrum-koeln.de` entry is flagged because its TLS certificate is expired. No catalog data or production configuration was changed.

**Rollback:** Delete the generated review report and this decision entry if the queue is superseded. No runtime rollback is needed because the review is read-only.

## 2026-11-09T01:40:00+01:00 - CTR refresh and Berlin vet guide

**Context:** Search Console shows meaningful impressions but weak click-through on the directory homepage, breed restrictions guide, and cat-food guide. The last genuinely new editorial content was published on 2026-09-10, so the site needed a fresh, evidence-backed page and stronger task-based internal links.

**Decision:** Add the `/blog/english-speaking-vet-berlin` guide with current directory counts, explicit evidence labels, booking questions, official Berlin emergency and licensing links, and a clear distinction between community evidence and verification. Refresh high-impression titles and descriptions, add homepage and breed-guide links to the new page, and include it in the blog catalog/sidebar so sitemap and prerender generation discover it automatically.

**Verification:** Focused tests passed before the change was finalized, then the full Vitest suite passed with 91 files and 503 tests. ESLint passed. The production build passed, prerendered 317 pages, and generated a 153-URL sitemap containing the new guide with `lastmod` 2026-11-09. The local preview was checked for the homepage, new Berlin guide, and cat-food guide at `http://localhost:5173/`.

**Rollback:** Revert the feature commit that contains the guide and metadata changes, regenerate the build, and preserve the pre-existing uncommitted `web-app/src/data/vets.json` changes. No deployment has been performed for this decision.

## 2026-11-09T02:35:00+01:00 - Hamburg guide and high-impression CTR refinement

**Context:** Search Console showed the breed-restrictions page at roughly 1,158 impressions, average position 7.9, and 0.3% CTR. Its highest-impression queries used direct questions such as “are pitbulls allowed in Germany” and “are rottweilers banned in Germany,” but the title led with a generic banned-breeds phrase. Hamburg also had current official veterinary emergency information suitable for a city guide.

**Decision:** Add `/blog/english-speaking-vet-hamburg` using the evidence-labelled city-guide structure, dynamic directory counts, Hamburg Veterinary Chamber emergency number and rotating duty rota links, and booking questions about English support and new-patient acceptance. Rewrite the breed-guide title and description around the high-impression questions, and add Hamburg to homepage, blog catalog, sidebar, route, sitemap, and internal discovery links.

**Verification:** Targeted RED tests were observed before implementation. The final Vitest suite passed with 92 files and 504 tests; ESLint passed; the production build prerendered 318 pages and generated a 154-URL sitemap. Local preview confirmed the Hamburg guide title, H1, description, directory link, and responsive article layout.

**Rollback:** Revert the feature commit, regenerate the build, and preserve the pre-existing uncommitted `web-app/src/data/vets.json` changes. No indexing request is part of this code rollback.

## 2026-11-09T02:57:00+01:00 - Targeted city and guide recovery improvements

**Context:** Search Console URL Inspection reports Stuttgart and Leipzig as crawled but not indexed, while the vet-cost and moving guides remain indexed but have lost impressions. This does not establish a ranking cause or guarantee that content changes will restore traffic. Ali approved targeted improvements with existing URLs, layouts and evidence labels preserved, and local preview before deployment.

**Decision:** Extend the shared evidence overview to Stuttgart and Leipzig, add jump links to the practices, and show separately sourced local booking notes. Use official practice pages for English-language source examples, explain surrounding-area and mobile-service geography, and leave all directory verification records unchanged. Bring VAT-inclusive examination-only examples forward in the vet-cost guide, link to specific cost guides, and add a four-step moving sequence and after-arrival care links. Replace the outdated live certificate-transition wording with the current issue-date rule. Move the relocation guide onto the shared ArticleLayout to contain wide tables on small screens. Preserve original publication dates and update only the modified dates of the two edited guides.

**Sources checked:** Dr. Ernst's English home page, Klaus Senger's English page, the Leutzsch team page, Am Kirschberg's appointment page, the official GOT schedule item 16, and European Commission non-EU pet entry guidance. Source-check wording is scoped to the facts checked, not a claim that every listing was reverified.

**Verification:** RED tests were observed for city evidence and local guidance, guide planning and cost examples, and the sticky-header anchor offset. The full suite passes 511 tests in 93 files and lint passes. Browser checks confirm no document-level horizontal overflow at 390px and 768px on all four edited routes. Local notes precede the practice list; hash navigation respects a larger section scroll margin so the desktop sticky header does not cover the heading (verified at about 185px below the viewport top with a 113px header). The production build generates 318 prerendered pages and a 154-URL sitemap. No dependencies, backend code, credentials, deployment settings or vet-data records were changed.

**Rollback:** Revert the feature commit to restore the prior rendering and guide content. Last deployed baseline is `dd3a0d5`. Keep the pre-existing dirty `web-app/src/data/vets.json` outside the revert. This work remains local pending Ali's preview approval; no indexing requests are made in this pass.

## 2026-11-21T23:54:00+01:00 - Durable submissions and bounded notification recovery (H1-H3)

**Context:** The read-only audit found that practice-owner structured fields were omitted from notification emails, newsletter SMTP success could hide a failed subscriber write, and delivery failures could be permanently suppressed by duplicate receipts. Ali requested local fixes and complete testing, explicitly without deployment.

**Decision:** Save validated contact, newsletter and confirmation payloads with stable IDs and pending delivery state in a private SQLite store, using Python's standard library, parameterized SQL and FULL synchronous transactions. Preserve the existing JSONL review/subscriber outputs with locked, synced, retry-safe projections. Include every structured practice field in both owner and suggestion emails. A storage failure returns 503 without attempting email; a committed submission survives SMTP failure and remains retryable. Replace the old post-send/truncate receipt guard with pre-send transactional budget reservation, cross-worker leases, bounded exponential backoff and five attempts. Cap pending/leased admissions at 500. Retain rate limits, canonical practice validation, Origin checks, honeypots, confirmation kill switch and mandatory human review.

**Operations:** Add a bounded Flask CLI retry command and least-privilege systemd service/timer source files. They are not installed or activated, and deploy.sh is unchanged. Existing private JSONL records are not imported, replayed, deleted or promoted. Rollout must account for the old hourly budget window rather than silently resetting it. SQLite now contains private contact data and must be included in restricted backup, deletion and retention procedures. See api/notification-reliability.md.

**Verification:** Observed failing regression tests before implementing each new behavior. The backend, deployment and maintenance suite passes 127 tests, including partial-write rollback, disk-sync failure, worker-process concurrency, expired-lease recovery, bounded retry budgets, queue capacity, legacy duplicate suppression and disabled confirmation mail. All 558 frontend tests pass, ESLint passes and TypeScript compilation passes. Tests use temporary storage and mocked SMTP. An initial bound-default fixture wrote synthetic local confirmation records; those exact test additions were removed and the fixture corrected before further runs. No customer records, directory data, production service or remote email provider was changed. Independent exact-head review follows this implementation checkpoint.

**Limitations:** SMTP is at-least-once, not exactly-once: a crash after remote acceptance but before persisting a receipt can cause a retry. Five exhausted attempts remain visible as failed records for human investigation. Old missed notifications are not automatically recoverable or replayed.

**Rollback:** Keep the retry timer disabled (or stop it first after a future rollout), back up SQLite using its online backup API, preserve all private JSONL logs, and restore the local starting code at 31861644ad814bd7104f78d06d20202b6c7c44b6. Do not delete the database: pending contact payloads have no JSONL equivalent and must be reconciled privately. Preserve Ali's pre-existing dirty web-app/src/data/vets.json.

## 2026-11-22T00:02:00+01:00 - Close notification review findings before local handoff

**Context:** The independent pinned reviewer found a P1 interaction between the confirmation-email kill switch and the global pending queue cap, plus P2 unbounded retention of obsolete notification-attempt receipts, at exact head dad7b58a8f4ceb24993192eb24b92464d9f6dd80.

**Decision:** Preserve switch-off confirmation evidence but mark its notification suppressed, including existing pending and expired-lease notifications. Do not steal active leases, and do not replay suppressed notifications if email is re-enabled. Permit JSONL projection repair while confirmation email remains disabled. Prune attempt receipts older than 24 hours in transactions bounded to 1,000 deletions per claim, without resetting the active hourly budget. Add a count-only CLI dry-run and make timer installation plus explicitly approved operational verification a future rollout gate.

**Verification:** Observed failing tests for switch-off queue exhaustion, existing-backlog recovery, projection repair, stale-lease suppression, receipt retention and CLI dry-run before the corresponding fixes. The final backend/deployment/maintenance suite passes 134 tests. The unchanged frontend retains the prior green 558-test, lint and TypeScript evidence. A focused independent re-review of this P1 correction follows; no deployment, remote service operation or real email delivery has occurred.

**Rollback:** Preserve all submission data and retain the confirmation kill switch. Restore the prior local implementation only for diagnosis, since dad7b58 contains the reviewed queue-exhaustion issue. Use the original baseline and private-data backup/reconciliation procedure above if a complete rollback is required.

## 2026-11-22T00:04:00+01:00 - Isolate projection failures from healthy notification retries

**Context:** The focused independent review cleared b416ae3. An additional bounded regression then reproduced an H3 recovery failure: a batch full of old, persistently failing JSONL projections was selected again every run, permanently preventing later healthy contact notifications from being retried.

**Decision:** Defer failed projection attempts for ten minutes and select due work by next-attempt time before creation time. Reset the due time when projection succeeds, and do not consume any SMTP budget for projection failures. This preserves the bounded worker batch without allowing a broken review-output file to block unrelated forms indefinitely.

**Verification:** Observed the cross-form starvation test fail, then pass after the correction. The complete backend/deployment/maintenance suite passes 135 tests. No frontend bytes changed, so the existing 558-test/lint/TypeScript evidence remains applicable. This is a local high-impact reliability correction; a narrowly scoped exact-head review follows. No deployment or real email was performed.

**Rollback:** Preserve private submission data. Reverting only this correction restores the known cross-form retry starvation, so prefer correcting the affected JSONL output or worker issue rather than rolling back the isolation behavior.

## 2026-11-23T00:36:00+01:00 - URL-backed directory search and complete empty-state recovery (H4-H6)

**Context:** Ali requested targeted local fixes for search, URL filters and empty-result recovery, full testing and a local preview before any deployment. Pet owners need to search without depending on Google suggestions, share an applied filter state, and return to their previous results without losing context. The existing render-time homepage setters overrode user choices, city finder state leaked across route transitions, and reset left restrictive filters active.

**Decision:** Parse homepage filters directly from validated URL parameters and update them atomically, retaining legacy s/q links, unrelated campaign parameters, service toggles, proximity/radius and pagination. City finders use the URL for text, district, evidence and emergency filters, validating district values against the current city's data. Store bounded in-memory history-entry scroll offsets for the homepage list and city documents. Keep the initial curated verified-only view unchanged, but make explicit Clear all filters include every active listing with its existing evidence label, removing the verified-only restriction as well as location, radius, text and service restrictions. Reset also clears any unapplied location draft.

**Search behavior:** Enter and the explicit Search button resolve known city names/aliases or match directory city, district, address, practice and postal-code text locally. Unmatched text produces an honest empty state. Google suggestions remain progressive enhancement, with one stable widget lifecycle, latest callback refs, selection-versus-Enter race protection, bounded place lookup/GPS requests and ignored stale callbacks after reset. Typed drafts remain distinct from the applied URL until Search or a prediction is chosen. Selected coordinates are rounded to three decimals in the URL and default to a 25 km radius; no new geocoding service or dependency is added. Shared URLs contain the selected location/filter context. Existing analytics query stripping is preserved, and query-only filter changes no longer generate artificial page views.

**Verification:** Observed RED regression tests before implementing the new contracts. The frontend suite passes 578 tests across 103 files; backend/deployment/maintenance remains green at 135 tests; lint, TypeScript and the production bundle pass. A complete 316-page prerender and 153-URL sitemap passed using installed Chrome after the pinned Puppeteer browser was unavailable; the final bundle's static regeneration is repeated at this checkpoint. Browser checks on the local server confirm postal-code fallback with Google unavailable, city change/Back restoration, zero-result reset and city-to-nearby-city district isolation. No horizontal document overflow was observed at 360px and 390px. Live Google prediction selection is not verified in the browser because the local Maps API is unavailable; mocked SDK tests cover both Enter paths, callback identity, cancellation and late-response races. Local preview tabs remain open at 127.0.0.1:5173. No deployment, indexing request, real form submission or email delivery occurred.

**Scope and rollback:** No listing evidence, backend submission logic, credentials, dependencies or production configuration changed. Ali's pre-existing dirty web-app/src/data/vets.json remains byte-identical (7bf308af1795fcba9dcb26f48460243d4909c5bb). Revert this frontend feature commit and rebuild to return to local baseline 877e3d370926ed811707be2da00c680d1073d64d, retaining the H1-H3 fixes and preserving that unrelated catalog edit. Hydration/startup architecture, map camera synchronization and the remaining audit backlog are separate work.

**API reference:** https://developers.google.com/maps/documentation/javascript/reference/places-widget

## 2026-11-23T00:48:00+01:00 - Preserve current filters and drafts through asynchronous location handoffs

**Context:** The independent reviewer of 6b7d772 identified a P1 stale GPS closure that could overwrite a newer URL filter, a P2 draft loss when Places/provider loading replaced the input, and a P2 mismatch between bounded displayed city searches and unbounded URL writes.

**Decision:** Resolve GPS through the current callback reference, not the callback captured when permission was requested. Keep unapplied drafts in the homepage keyed to their applied-location/reset context so they survive the mobile provider subtree handoff, and initialize the Places widget from the latest draft rather than only the last committed URL value. Other filter changes preserve that draft; location changes and explicit reset invalidate it. Bound search/location URL writes and city inputs to 200 characters, including synthetic paste events.

**Verification:** Five focused regression cases were observed failing before these corrections, then all passed: current GPS callback, library-load draft preservation, mobile provider-handoff draft preservation, central URL write bounds and city input/URL bounds. The full frontend suite now passes 583 tests in 103 files, with lint, TypeScript and the production bundle green. Backend code is unchanged from the 135-test green check. Final static regeneration and a focused re-review of the P1 correction follow this checkpoint. No deployment, real GPS permission request, form submission or email delivery occurred.

**Rollback:** Revert the frontend feature batch to 877e3d370926ed811707be2da00c680d1073d64d if needed. Do not return to 6b7d772 as a production workaround because it contains the reviewed filter-loss bug. Preserve the H1-H3 changes and Ali's unrelated catalog edit.

## 2026-11-23T00:53:00+01:00 - Keep native directory search reachable after a silent widget failure

**Context:** The focused independent re-review cleared f47a79d. The local browser then showed Google's referrer rejection leaving its suggestion field blank without a component error event, despite the parent retaining the typed draft. This local authorization limitation must not prevent users from using the directory.

**Decision:** Keep an explicit Use directory text search control beside the optional widget. A blank widget value falls back to the retained current draft for explicit Search/Enter, rather than erasing it. Switching to native text input preserves that draft. Do not weaken CSP or change Google credentials/referrer restrictions to make the preview work.

**Verification:** The silent-blank-widget regression failed before the change and passed after it. Full frontend verification passes 584 tests, lint, TypeScript and the production bundle. Browser verification recovered the retained Prenzlauer Berg draft from the locally rejected widget, applied it as the URL location search and displayed four matching cards, with no horizontal overflow at 390px. Native/manual recovery is verified; a live authorized Google prediction selection remains unverified locally. This final small escape-hatch delta is self-verified after the quota-limited independent review; no additional broad review was launched. Static output is regenerated after this checkpoint. No deployment or external account/configuration change occurred.

**Rollback:** Use the frontend feature-batch rollback above and retain all private API data and unrelated catalog edits. Do not remove the native recovery control as a workaround for a Google service outage.

## 2026-11-23T01:11:00+01:00 - Deterministic snapshot-to-client handoff (H7)

**Decision:** Keep Puppeteer snapshots rather than falsely treating them as React server output. A single route registry prepares the initial page module before createRoot replaces readable static content. Subsequent Router transitions retain revealed content through Suspense. Initial-load failures retain the snapshot and expose a reload link; client route failures have an accessible recovery boundary. A head-time, directory-only saved-filter gate conceals snapshot cards until the URL-backed route commits. No filter text enters analytics or new storage. Prerendering now requires a committed route heading and the absence of the pending-filter gate as well as the existing exact canonical check.

**Verification:** RED tests preceded the implementation for prepared pages, snapshot preservation/failure recovery, first-paint filter gating and explicit prerender readiness. All 591 frontend tests pass, with TypeScript and lint green. Full production prerender and browser testing follow with H8-H9. No deployment or external write was made. Ali's dirty catalog remains untouched.

**Rollback:** Revert the H7-H9 local feature commits to edd3135de7186af1e3e71f8f42808a4e8cfad401 and rebuild, preserving H1-H6, private API data and unrelated catalog edits. This is not a full SSR migration. References: https://react.dev/reference/react-dom/client/hydrateRoot and https://react.dev/reference/react/Suspense.

## 2026-11-23T01:15:00+01:00 - Responsive directory scrolling and touch ergonomics (H8)

**Decision:** Below xl, the homepage uses normal document scrolling, a smaller non-sticky header and safe-area-aware bottom space for the navigation dock. Only large desktops retain the independently scrolling list and viewport-height map split. Do not change the approved compact card layout. Activate the automatic map only at the same 1280px breakpoint that displays it; mobile users can still explicitly activate suggestions. Preserve separate bounded history offsets for document and list scrolling and rebind on breakpoint changes. Radius, location, filter and pagination controls have minimum 44px heights, and radius choices wrap rather than requiring a horizontal strip.

**Verification:** Observed regression failures for mobile document flow, map activation breakpoint, responsive Back restoration and small tap targets before production changes. All 594 frontend tests, TypeScript and lint pass. Visual viewport checks follow with H9. No deployment or provider setting changes occurred.

**Rollback:** Revert this local commit and the H7-H9 batch as described above without touching user catalog edits or private submissions.

## 2026-11-23T01:24:00+01:00 - Surface-aware contrast and final responsive corrections (H9)

**Decision:** Retain the brand palette while resolving legacy helper/accent text through the nearest light or dark surface. Add measured on-dark accent/muted tokens and accessible selected emergency/mobile filter fills. Correct orange action fills, placeholders, footer legal hover/small print, verification explanations, cookie headings and newsletter dark-surface accents/errors. Preserve existing focus-visible rings. The 44px controls are a project ergonomics target, not a blanket WCAG 2.1 AA claim.

**Browser-found corrections:** Offscreen newsletter labels used a document-level absolute positioning context and inflated the desktop document to 3921px despite the 900px split. Position the form relatively without removing its honeypot. The provider's loading-subtree replacement also left the scroll listener on a detached list. Bind through the committed callback-ref element, retaining the existing ref-based hook API for other consumers. RED regressions preceded both corrections. Canonical-route tests now inspect the shared route registry rather than the former JSX declarations in App.tsx; redirect/canonical expectations were retained.

**Verification:** All 602 frontend tests, 135 backend/deployment/maintenance tests, lint and TypeScript pass. A complete production build prerendered 316 routes and generated the existing 153-URL sitemap; final artifact regeneration follows these last responsive corrections. Browser checks at 360, 390, 768, 1024, 1280 and 1440px show no horizontal document overflow. Below xl, the list uses document flow with a non-sticky header and 112px dock clearance. Desktop height is 900px after the hidden-label fix; Back restores the exact tested 2026px list offset after the provider handoff. Selected filters are 44px tall with accessible measured fills, and the verification tooltip uses the on-dark accent. Real Google map rendering/selection remains limited by the localhost key authorization and was not made permissive. No real form submission, email, indexing request, deployment, credential or server configuration change occurred. Ali's dirty catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb.

**Rollback:** Return only these local H7-H9 commits to edd3135de7186af1e3e71f8f42808a4e8cfad401 and rebuild. Retain H1-H6 and all private submissions and unrelated catalog changes. Independent exact-head review is limited to this feature batch.

## 2026-11-23T01:33:00+01:00 - Bound startup waits and recover from route errors

**Review:** The quota-limited independent Luna review of efdd587186bf5e9caef9338444f484eb173725ff found two P2 recovery gaps: an unresolved initial import could wait forever, and a persistent route error boundary did not recover on browser Back. No other actionable H7-H9 finding was reported. These corrections receive focused self-verification rather than a prohibited duplicate independent review.

**Decision:** Bound initial page preparation to 20 seconds, expose the existing retry notice on timeout, clear timers on every outcome, and never mount after a timed-out import completes late. Reset error state when the pathname changes, without key-remounting the healthy page/Suspense tree or resetting on filter-only query changes. A test demonstrated that key-remounting the boundary reintroduced the loading flash, so retain its identity and derive only the error-reset state from pathname. Restore the pre-existing pagination separator assertion alongside the new touch-target test and remove one EOF-only formatting issue.

**Verification:** Observed RED tests for Back recovery and a stalled initial import before implementing corrections. Additional regression coverage confirms retained page content through slow navigation, unchanged drafts on query-only changes, late-import suppression and timer cleanup. All 607 frontend tests, lint and TypeScript pass. The unchanged backend/deployment/maintenance code retains its 135-test green evidence. Production preview checks of the prior runtime verified saved-filter concealment while a real page chunk was held, four correct cards after release, retained current content through a delayed route transition, and a readable retry notice after a failed chunk. Final build and focused browser re-verification follow this commit. No deployment is authorized or performed.

**Rollback:** Use the H7-H9 batch baseline above. Do not revert only these recovery corrections as a workaround for a poor connection.

## 2026-11-23T01:36:00+01:00 - Final H7-H9 local preview verification

**Result:** Runtime head 6ca006006ff3077546762d276559905a8a462c99 passes 607 frontend tests, lint and TypeScript. Unchanged backend/deployment/maintenance controls retain their verified 135-test pass. The final production build completed 316/316 prerenders and regenerated the same 153-URL sitemap. Diff whitespace checks pass and the unrelated catalog blob is unchanged.

**Focused browser proof:** Holding the final production Home chunk past 20 seconds exposed the retry notice while preserving the heading and concealing generic cards. Releasing the late chunk did not mount the app. Clicking Reload issued a new document request and recovered four correctly filtered cards with the original query. Failing a lazy route exposed its recovery page; browser Back returned to the healthy directory. Holding a different route chunk retained the existing directory and four cards without showing the route fallback, then committed the destination on release. This focused proof self-verifies the two P2 review corrections without a duplicate independent review.

**Handoff:** Leave the development preview on 127.0.0.1:5173 and the final production preview on 127.0.0.1:4173. Browser networking and viewport test overrides are cleared, the production preview is visible and marked as a deliverable, and its final state has no recovery alert, pending gate or horizontal overflow. The mobile screenshot is outside the repository in a private temporary preview directory; no proof media was added to the workspace. Real map rendering remains restricted by the localhost Maps key authorization. Nothing was pushed or deployed, and no real form, email, indexing or account mutation occurred.

## 2026-11-23T01:42:00+01:00 - Preserve the original audit issue register

**Context:** Ali requested a Markdown record of all audit issues so follow-up work does not drift from the original severity-ordered list. The original consolidated response was recovered from this chat rather than inventing new H10-H12 IDs.

**Decision:** Use docs/AUDIT_BACKLOG.md as the working issue register. Preserve H1-H9, M1-M15 and L1-L4; distinguish locally fixed, partial, open, previewed and deployed states. Carry three source-audit findings omitted from the summary as explicitly new tracking IDs A1-A3, plus the unresolved cold-load/Maps investigation X1. Keep notification rollout gates separate from local code completion. Preserve evidence labels and the user's unrelated catalog edits.

**Verification and scope:** This is documentation-only reconciliation of the original audit responses, existing decision/test records and bounded current-source checks. Validate all 28 original IDs, three supplemental IDs, the investigation, file links and whitespace. Prior 607-test frontend and 135-test backend evidence is recorded with its runtime head, not falsely claimed as rerun for a Markdown change. No new feature, independent review, deployment, real submission or external message is authorized or performed.

**Rollback:** Revert only this documentation change to remove the register; runtime, private submissions and the dirty vet catalog are unaffected. Future implementations must name their original issue IDs and update evidence here without silently reprioritizing.

## 2026-11-23T01:52:00+01:00 - Synchronize applied geography and map/list selection (M1)

**User story and scope:** As a pet owner, I want the searched area, selected map practice and visible directory card to agree without losing my manual map movement. Ali authorized continuing the original medium backlog. Choose targeted state wiring over a new map framework, new geocoding endpoint or a map rewrite. No dependency or evidence-record changes are needed.

**Decision:** Derive a scalar-keyed camera request from applied city/location/radius text using active catalog geometry and spherical radius bounds. Use uncontrolled map defaults with an imperative controller that moves only for a new map instance, explicit geographic request or explicit selection revision. Do not reset on ordinary rerenders or closing a window. Support all catalog cities rather than a short hardcoded city table. Marker selection reveals its matching pagination page and card while retaining filter/campaign parameters; the displayed selection is always resolved against the current filtered results. Once-only reveal requests avoid overriding manual list scrolling during draft edits or rerenders.

**Verification:** Observed failing tests for both off-page selection and stale selected windows, then passed the new geometry/controller/handoff regressions. A further RED regression caught repeated list scrolling during draft edits and was fixed. All 619 frontend tests, lint and TypeScript pass. Browser/live SDK checks and a frozen-head review follow with M2. Localhost Google key restrictions remain; mocked camera calls are not live SDK integration evidence.

**Rollback:** Revert this M1 implementation to documentation baseline 976a2fe and rebuild, preserving H1-H9, private submissions and the user's dirty vets.json. No deployment or server/credential change occurred.

## 2026-11-23T01:54:00+01:00 - Match map and card evidence/emergency presentation (M2)

**Decision:** Reuse getVerificationPresentation in a focused MapPracticeDetails component, never infer verified English from a nonempty signal array. Show the recorded evidence badge and call-ahead copy, provide a native phone action, and use readable 44px map contact/navigation actions with new-tab announcements. Render strict 24h clinic availability independently of English-evidence text in both map details and cards. Keep telephone/on-call exclusions, the approved compact card sizing, existing website attribution and underlying directory evidence unchanged. Unknown-date cleanup remains A1, not silently folded into this batch.

**Verification:** Observed RED cases for all evidence labels, unconfirmed nonempty signals, missing English text with true 24h availability and absent map call actions before production changes. Corrected the new card test's missing router fixture before checking the intended missing-emergency failure. All 628 frontend tests, lint and TypeScript pass. Existing backend/operations evidence is unchanged at 135 tests; no API/runtime configuration changed. Final production build, browser preview and one independent review of the frozen M1-M2 batch follow. Live Google integration remains limited by the existing localhost key restriction.

**Rollback:** Revert M1-M2 to 976a2fe and rebuild without touching H1-H9, private submissions or the user's dirty catalog. Nothing is deployed or pushed.

## 2026-11-23T01:59:00+01:00 - Record reviewed M1-M2 local preview and remaining SDK gate

**Result:** The independent pinned reviewer returned CLEAN for db86ac04b4ee046319eeb688a71c73beca12b7be, with no actionable P0/P1/P2 issues and 37 focused tests passing. Root verification passed all 628 frontend tests across 112 files, lint, TypeScript, a 316/316 prerender production build and the unchanged 153-URL sitemap. The API is byte-unchanged from its 135-test green checkpoint, whose evidence is reused.

**Browser evidence and limit:** At 360, 390, 768 and 1280px, the emergency-filtered directory has no horizontal document overflow. Four matching Berlin cards render their recorded emergency label. Selecting a card and filtering it away removes the highlight and preserves applied city/emergency URL state. Actual map camera, marker and InfoWindow interaction remain unverified in the browser because the current key rejects localhost; automated SDK contract tests cover these paths. Do not relax credentials or mark live integration complete. Screenshot proof is kept in a private temporary preview directory outside the repository.

**Tracking and handoff:** Update docs/AUDIT_BACKLOG.md to mark M1-M2 fixed locally, tested and reviewed with their precise live integration limits. M3 is the next open medium item. The final local production preview remains at 127.0.0.1:4173/?city=Berlin&emergency=1; viewport test overrides are cleared. Ali's dirty catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb. No deployment, indexing, email, real submission or affiliate click occurred.

## 2026-11-23T11:30:00+01:00 - Safe public form error recovery (M3)

**User story and approach:** As a visitor submitting a contact message, newsletter opt-in or English-availability confirmation, I need a readable failure and my draft retained, without accidentally sending repeated copies. Ali approved targeted changes to the existing request helper. No new library, automatic POST retry, storage migration, rate-limit relaxation or form redesign is needed. M4 field validation/edit-during-send and M6 development API origins remain separate issues.

**Trust boundary:** Treat HTTP response bodies, error strings and retry hints as untrusted. PublicRequestError retains only a fixed public message, status, code and validated retry interval, never a response body, URL or form payload. Forward only known fixed validation strings. JSON parse failures, network interruptions, timeouts and 5xx errors must not reveal HTML, browser diagnostics, exception details or customer values. An unacknowledged write is described as unconfirmed, not definitely unsaved. Require an actual success acknowledgement; an empty, malformed or error-shaped 2xx body cannot clear a draft. Bound the entire request and body-read lifecycle to 15 seconds and never retry automatically.

**Backend/edge contract:** Convert Flask HTTPException responses to safe JSON while preserving status and protocol headers such as Allow. Real Flask-Limiter breaches return their actual reset window through Retry-After and retry_after. Existing manual validation, Origin checks, honeypots, rate thresholds and durable submission/outbox behavior remain unchanged. The operator-owned Nginx blueprint adds fixed internal JSON responses for edge-generated 429/413/502/503/504 failures, with proxy_intercept_errors explicitly off so upstream validation/storage responses are not masked. Nginx cannot be syntax-tested locally because its binary is unavailable; structural parser tests are not a substitute for the operator's nginx -t rollout gate. The reviewed source snippet must be deliberately installed before a future reload; it is not included directly from the checkout.

**RED/GREEN evidence:** Before implementation, 21 frontend regression cases and all 10 new backend/config cases failed on the intended unsafe error behavior. The response-body deadline regression timed out, proving the old connection-only abort was insufficient. The focused frontend suite and all 145 backend/operations tests then passed; a further RED/GREEN check corrected singular retry wording. A TypeScript check rejected parameter properties under erasableSyntaxOnly, so the error metadata uses ordinary explicitly declared properties. Final full tests, production rebuild, isolated browser preview and one frozen-head review follow.

**Rollback and rollout:** Revert this M3 batch to de9a93d135ff13faf845bd586674cbf486ebac74 and rebuild, preserving the user's dirty catalog and existing submission database/outbox. Until an authorized deployment, all changes stay local. Future rollback of installed Nginx changes must restore the operator's backed-up root-owned snippet, pass nginx -t and then reload. No VPS change, real submission, notification, affiliate click or indexing request is part of this work.

## 2026-11-23T11:37:00+01:00 - Require explicit success and investigate the Nginx review finding

**Review correction:** The independent review of 338aa969e828eefd94a114bd8a62e22a19f3aefb found P1 message-only 200 acknowledgements could still falsely clear a draft or show confirmation success. Added RED cases for all three consumers and the helper, then require success to be the boolean true. Updated two legacy message-only success fixtures to match the actual Flask contract. All 660 frontend tests, lint and TypeScript pass. One new focus assertion was waiting for DOM presence rather than React's focus effect; it now waits for actual focus. A second independent delta review is permitted by the P1 correction rule, not a duplicate review of the unchanged first head.

**Nginx P2 investigation:** The first review also asserted that proxy_intercept_errors off bypasses locally generated gateway errors. Source inspection indicates it instead controls received upstream HTTP responses: [proxy module documentation](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_intercept_errors). Connection failure/timeout follows ngx_http_upstream_next to finalize_request, then the normal special-response/error_page handler, separately from upstream response interception: [upstream implementation](https://github.com/nginx/nginx/blob/master/src/http/ngx_http_upstream.c), [request finalization](https://github.com/nginx/nginx/blob/master/src/http/ngx_http_request.c), [special responses](https://github.com/nginx/nginx/blob/master/src/http/ngx_http_special_response.c). Keep interception off to preserve upstream JSON validation/storage/rate-limit responses. This is source-based reasoning, not a native Nginx runtime test. Ask the delta reviewer to reassess the claim with this evidence; retain native syntax and isolated unavailable-upstream verification as explicit rollout gates. Do not stop a real API process to reproduce this.

**Preview evidence and scope limit:** Intercepted synthetic HTML 429/503 responses show readable errors, intact contact/newsletter drafts and visible card retry guidance at 390px. No API request was forwarded. Contact has no document overflow at 390/1280px. On desktop, the existing localhost Google key rejection can also trigger an SDK marker exception and route recovery page, not just a benign map fallback. Record this reproducible X1 evidence and do not declare live map degradation verified. The M3 preview uses the healthy mobile list/contact paths; no credential or unrelated map code was changed.

**Rollback:** The original M3 baseline de9a93d remains the rollback point. Local code only; the dirty catalog, private storage, VPS and notification worker are unchanged.

## 2026-11-23T11:39:34+01:00 - Verify and hand off reviewed M3 without deployment

**Final evidence:** Runtime dd8ad09f8be175e7f8bc213f06099e42a95dca46 passed the permitted independent delta review with CLEAN and 48 focused tests. The reviewer confirmed the P1 fix and retracted the Nginx P2 on source-path evidence. Root verification passed all 660 frontend tests across 112 files, lint, TypeScript and all 145 backend/operations tests. No API bytes changed in the P1 correction, so its final backend evidence is reused, not represented as rerun after a frontend-only correction. The final production build completed all 316 prerenders and regenerated the same 153-URL sitemap.

**Browser proof:** The final build treats an intercepted message-only 200 as unconfirmed and retains the contact draft. An intercepted HTML 429 shows the validated two-minute wait rather than raw HTML/parser text; error states fit at 360/390/1280px. The earlier rate-limit card and unavailable-newsletter checks are byte-unchanged by the strict-success correction and their evidence is reused. Every synthetic request was fulfilled in the browser before reaching any API. No real submission, stored lead, email, affiliate click, indexing request or analytics conversion was generated. Screenshots live only in a private temporary folder outside the repository; remove superseded proof and retain the final image only for handoff.

**Handoff and limits:** The visible production-style local preview is 127.0.0.1:4173/contact, reset to a clean form without synthetic drafts or alerts. Request interceptions and viewport overrides are cleared. The development preview remains on its existing port. Update the original backlog, leave M4-M15/A/L/X findings open as recorded, and retain the native Nginx and live Maps release gates. The user's catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb. Nothing has been pushed, installed on the VPS or deployed. Rollback remains de9a93d; this entry is documentation-only and does not trigger a duplicate independent review.

## 2026-11-23T11:59:40+01:00 - Contain the reproduced Maps failure path (X1)

**User story and scope:** As a pet owner, I need to continue searching and contacting practices when the optional Maps service fails. Ali approved X1 next, with tests and a local preview before any deployment. Prefer targeted error containment over restructuring the page's provider ownership or adding a dependency. Keep the existing compact responsive layout, catalog, evidence labels, URL filters and map selection wiring. Do not change API keys, referrer restrictions, CSP, consent, analytics or active ports.

**Root cause:** The map/marker subtree had Suspense for loading but no local React error boundary, so rendering, effect and cleanup exceptions could reach the route-level recovery screen. The homepage also assigned and deleted window.gm_authFailure while the SDK loader installs that callback itself. Its APIProvider onError handles script rejection, but authentication status is a separate path. Installed library source and the [supported loading-status hook](https://visgl.github.io/react-google-maps/docs/api-reference/hooks/use-api-loading-status) confirm FAILED and AUTH_FAILURE can be observed without taking over the global callback. React [error boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary) contain descendant render/lifecycle exceptions; this is not a global interception of arbitrary asynchronous errors.

**Implementation:** Keep stable MapsErrorBoundary instances around the map slot and optional Places search. A failure stays local and does not automatically retry on ordinary filter changes. Keep the map boundary mounted while switching from SDK children to the failure view, so a marker cleanup exception is also contained. Its fallback has readable status copy, reserved pane geometry and a touch-sized external Maps link that announces a new tab. The Places boundary falls back to the existing native text-search form, retaining the Home-owned location draft. A status bridge inside APIProvider reports script/authentication failures through a stable callback; remove the competing homepage global callback. Do not remount the list or move its state into a failed SDK widget.

**RED/GREEN verification:** Seven of eight initial regressions failed before production changes, reproducing render/effect/cleanup/Places exceptions, missed failure statuses and callback ownership loss. After the minimal fix, add a rejected-lazy-module/sticky-fallback check. All 669 frontend tests across 115 files, lint and TypeScript pass. Tests preserve exact list/field nodes, scroll offset, active focus, drafts, pagination and query attribution across the covered failures. Existing backend/operations controls are byte-unchanged at their 145-test green checkpoint. The actual localhost SDK authentication rejection now shows only Map unavailable while practice filtering, typed city search, zero-result recovery and Back continue working in the development browser. Production build, frozen-head independent review and final responsive browser checks follow.

**Limits and rollback:** This contains the reproduced Maps path, not proof of the cause of the earlier one-off cold blank load, nor authorization to claim successful live Places/camera/marker integration under a rejected localhost key. Ordinary page/module faults outside these optional widget boundaries still have route recovery. Revert this X1 batch to 25a91c581a12620cd2ab444e583fbb8dd04f8cbc and rebuild to roll back, preserving private submissions and the user's dirty vets.json blob 7bf308af1795fcba9dcb26f48460243d4909c5bb. Nothing is pushed or deployed; no real form, email, affiliate click or indexing request is used as a test.

## 2026-11-23T12:04:42+01:00 - Verify reviewed X1 containment and leave local preview

**Result:** Frozen runtime c8fa2aab50b1ca5d94bcdb7246699dc6a253e2fe received CLEAN from the pinned independent reviewer with nine focused X1 tests passing and no actionable P0/P1/P2 findings. Root checks passed all 669 frontend tests across 115 files, lint and TypeScript. The final build completed all 316 prerenders and regenerated the same 153-URL sitemap. API/operations code is byte-unchanged, so its 145-test green evidence is reused, not represented as rerun.

**Browser proof:** The real localhost referrer rejection now leaves the directory and native search healthy with a map-only fallback. A separate production-build check blocked only the Maps API script in the preview tab, observed a Script loadingFailed event with inspector blocking, and confirmed four correctly filtered Berlin emergency cards remained usable. A practice filter narrowed this to Valera while retaining URL state. Typed city search, expected zero-result recovery and Back worked. At 360/390/768/1280px there was no horizontal document overflow or route-level recovery screen. Test networking and viewport overrides are cleared, cache behavior is restored, and a final reload under normal networking still shows the usable card beside the map fallback. Successful authorized SDK integration remains a separate gate.

**Handoff:** The visible production-style preview remains at 127.0.0.1:4173/?city=Berlin&emergency=1&s=Valera, with the existing development preview retained. The screenshot is in a private temporary folder outside the repository; no proof media is added to the workspace. Update the original backlog without closing unrelated M4-M15 or the remaining original cold-load/live SDK questions. The catalog blob is still 7bf308af1795fcba9dcb26f48460243d4909c5bb. No API, SMTP, affiliate, indexing, permission, credential, VPS or deployment mutation occurred. Rollback remains 25a91c5; this documentation-only handoff does not trigger another independent review.

## 2026-11-23T13:56:00+01:00 - Validate public forms and protect editable drafts (M4)

**User story and choice:** As a visitor, I need useful field-level feedback and must not lose changes typed while a previous submission is pending. Ali approved keeping fields editable rather than locking them. Use a small shared memory-only draft revision hook with synchronous pending guards, not a new form library, persistent draft storage or an automatic POST retry. A success clears/hides only its unchanged submitted revision. If the user edited and even reverted the value during the request, retain it and say the earlier submission succeeded while newer edits remain unsent. Failures preserve newer draft validation and do not steal focus or attach old server errors to changed fields.

**Validation architecture:** Move bounded contact/newsletter validators into api/form_validation.py and retain their two-value compatibility functions through main.py. Use an isolated frontend/backend contract test to keep web-app/src/config/formRules.json and server limits synchronized without adding a cross-directory runtime-file dependency. Check trimmed raw input before HTML escaping; preserve existing tag stripping/escaping for safe email rendering and confirmation compatibility. Count UTF-16 units on both sides, matching HTML maxlength and JavaScript, including astral text. Enforce practice name for suggestions/owners, city for suggestions and Other city when selected; owner city remains optional. Optional practice websites must be HTTP(S), without login details or control/space characters, and are never fetched. This is input-format validation, not proof of practice ownership, mailbox existence or website availability.

**Public errors and accessibility:** Return fixed field/code metadata alongside safe legacy error messages. The request helper accepts only known bounded field/code combinations for 400/422 responses; never render raw server field messages or attach payload values to errors/analytics. Local errors use aria-invalid/aria-describedby and focus the first invalid field on submit. Preserve normal receipt focus and use non-disruptive inline status for a successful older revision. On stale failure, keep current validation visible alongside the earlier request's retry guidance. Keep the user's periodic newsletter wording and explicit opt-in; contact submissions do not enroll anyone automatically. Existing practice confirmations remain untrusted human-review evidence with no status/date promotion.

**Focused security lens:** Inputs cross browser -> postJson -> Flask validation -> existing durable SQLite/outbox/compatibility logs -> bounded notification worker. Defend against tampered types/requirements and reflected diagnostic/field-message leakage with strict scalar validation and fixed codes. Preserve rate limits, honeypots, Origin/CORS rules, timeouts, durable acceptance, deduplication and notification budgets. Draft revisions and pending guards improve UI correctness but do not replace server validation or idempotency. No secret/configuration or third-party permission changes, URL fetching, new dependency or whole-site security certification is involved.

**RED/GREEN evidence:** Observed 13 initial frontend failures covering inline constraints and draft clearing, and backend failures covering missing topic requirements, escape-expanded lengths, invalid field types and URLs. Corrected the acceptance-test stub to return 200 for valid acceptance, then reproduced all four missing-requirement cases as unintended 200 responses before implementation. Follow-up RED cases caught invalid-email focus after blur, permissive URL normalization, and stale failures erasing newer client validation; all were fixed. All 698 frontend tests across 117 files, lint and TypeScript pass. All 173 backend/deployment/maintenance tests pass using isolated storage and mocked SMTP. Final build, intercepted local browser proof and one frozen-head independent review follow.

**Rollback and rollout:** Roll back this M4 batch to 381245c159b68b64d9c47e3b1883c941abdc7c3d and rebuild, preserving private submissions, M3/X1 fixes and the user's dirty catalog. A future authorized API rollout must ship form_validation.py together with main.py before restarting workers; this is a new source-module dependency, not an installed live change. M5 copied-link context, M6 local API origins, A2 city choices, the notification/Nginx rollout gates and healthy live Maps validation remain separate. Nothing is pushed, deployed or sent through a real API/SMTP/affiliate/indexing workflow here.

## 2026-11-23T14:02:27+01:00 - Correct the M4 review's malformed-email finding

**Independent review and reproduction:** The single independent review of 706e8667bf88204d6928801158539a9b30127cbd found one P2 and no other actionable P0/P1/P2 findings. Replacing native form gating with noValidate had exposed the legacy API regex's permissive domain labels: preview@example..test was accepted by the custom rule despite the real browser reporting typeMismatch. Root reproduced this without forwarding a submission and the reviewer confirmed the finding.

**Correction and proof:** Added RED cases for both frontend consumers, the validation helper and both API validators. Reject empty domain labels, leading/trailing label hyphens and labels above 63 characters with matching bounded rules on both sides. Retain the existing ASCII-address and 254-character policies. Corrected the maximum-length fixture to use valid bounded domain labels rather than one invalid oversized label; the valid 254-character boundary still passes. All 705 frontend tests across 117 files, lint, TypeScript and all 177 backend/operations tests pass after this correction. Rebuild and final browser verification follow. The earlier contact/newsletter revision-preservation browser checks use a valid email and are unchanged by this delta.

**Review quota and limits:** This is a focused, self-verified P2 correction. Do not run a duplicate independent review or describe this final delta as independently CLEAN. No ownership/mailbox verification, real delivery test or production authority was added. Rollback remains 381245c and the API module must ship with main.py in any future authorized release.

## 2026-11-23T14:09:27+01:00 - Verify final M4 preview and record local handoff

**Final evidence:** Runtime cc0f68407d5f11b3f454aed9f40472855a0b0d15 passes all 705 frontend tests across 117 files, lint, TypeScript and 177 backend/deployment/maintenance tests. The final production build completed 316/316 prerenders and regenerated the same 153-URL sitemap. These are local checks, not publication or real notification-delivery evidence.

**Browser scope:** Intercepted contact/newsletter requests establish editable-draft preservation without forwarding data to the API. The final build rejects the malformed contact email with inline invalid state and focus; the newsletter also retains its malformed-email invalid state. A synthetic success for an earlier contact request leaves the newer message, focus and editable fields intact with an explicit not-sent receipt. The earlier valid-email newsletter preservation check is unchanged by the email-only correction and its evidence is reused. The final contact receipt has no horizontal document overflow at 360/390/768/1280px. Invalid contact and practice requirements were also checked without API acceptance. No real submission, stored lead, SMTP message, affiliate click, indexing request or analytics conversion was generated.

**Handoff and cleanup:** The visible production-style preview is 127.0.0.1:4173/contact, reloaded to an empty form without synthetic drafts or alerts. Request interception and viewport overrides are cleared. The private temporary screenshot is outside the repository; no proof media or test artifacts were added to the workspace. Existing local services and ports are unchanged. The user's catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb. The audit backlog now records M4 as fixed locally and M5 as next, without closing unrelated findings.

**Review and rollback:** The single review and focused P2 correction are recorded above; this documentation-only follow-up does not justify another independent review. Rollback remains 381245c159b68b64d9c47e3b1883c941abdc7c3d, preserving private submissions and the catalog. Future authorized rollout must ship form_validation.py with main.py and retain the separate outbox, edge and live SDK gates. Nothing is pushed, installed on the VPS or deployed.

## 2026-11-23T15:21:57+01:00 - Preserve report identity in copied links (M5)

**User story and choice:** As a visitor reporting incorrect listing data, I need a copied, reloaded or new-tab report link to retain its practice and correction type. Ali approved public IDs and fixed reason codes in the URL, catalog-resolved names, compatibility with old router-state links, and a local preview without deployment. Prefer the existing router/query API over persistent browser storage or a new backend endpoint. Limit edits to report-link utilities, Contact prefill and regression tests. M6 API origins and practice-owner confirmation prefill remain separate and unchanged.

**Architecture:** ReportIssueLink now builds /contact?topic=report_issue&vetId=PUBLIC_ID&reason=KNOWN_CODE, retaining legacy router state only for compatibility. The resolver maps three fixed reason codes and four existing labels to fixed display copy. Contact imports the existing shared catalog and memoizes resolution by navigation context, so ordinary form edits do not rerun prefill. Unknown IDs, malformed/missing/repeated identity parameters, missing alias targets and alias cycles fail to a readable directory-recovery notice with an empty editable message, never a supplied practice name. Canonical and reviewed aliases resolve to the current record. Closed records remain reportable with an explicit closed-status/human-review notice; no listing is revived or modified.

**Input boundary and focused security check:** URL/router state -> bounded public ID/reason parser -> read-only catalog -> editable report draft -> unchanged validated API workflow. An attacker can alter URL names/reasons or attempt stale identities; ignore all supplied report names, accept only fixed reasons, prefer explicit URL context over legacy state and bound alias traversal to 20 hops with cycle detection. New links contain no reporter data, message text or practice names. This is attribution convenience, not authentication, ownership proof or automatic verification. Preserve API validation, honeypots, request limits, durable storage, human review, consent and analytics controls. No URL fetching, new dependency, secrets or infrastructure changes. This focused check does not certify the whole site.

**RED/GREEN:** The initial 25 focused cases produced 24 failures against the old implementation: missing helpers, state-only hrefs, untrusted name prefill and absent recovery/closed notices. Implemented the minimal resolver/link/prefill changes, isolated legacy contact tests from the user's dirty catalog using synthetic fixtures, and added coverage for every dialog reason. All 730 frontend tests across 119 files, lint and TypeScript pass. Backend/operations bytes are unchanged from the M4 177-test green checkpoint, so reuse that evidence without claiming a rerun. Final production build, one frozen exact-head independent review and browser reload/new-tab checks follow.

**Rollback and scope:** Roll back M5 to 34d74bb and rebuild, preserving private submission data and the user's catalog blob 7bf308af1795fcba9dcb26f48460243d4909c5bb. Existing development/preview ports remain unchanged. No real form, email, affiliate, indexing or deployment action is authorized or used for testing. Do not close M6-M15 or other remaining audit findings.

## 2026-11-23T15:26:17+01:00 - Preserve generic guide correction links after M5 review

**Review and reproduction:** The single pinned independent review of 65d7de6e12a55aa3bfe75a1de7699a771081c451 found one P2 and no P0/P1 findings. GuideDisclaimer intentionally links to /contact?topic=report_issue without a practice identity. The first resolver treated this valid generic flow as broken context. Root reproduced two RED tests: neutral generic resolver state and the actual GuideDisclaimer href opened in Contact without a recovery warning.

**Minimal correction:** Distinguish a topic-only generic report from malformed partial identity links. The generic state selects the report topic with a blank editable message and no warning, while ID-only, reason-only or supplied-name-only links remain invalid. Keep a distinct generic navigation state so moving from a specific report clears stale practice prefill. No guide markup, owner flow, API or catalog changes are needed. All 734 frontend tests across 119 files, lint and TypeScript pass. Rebuild and focused final browser verification follow.

**Quota and limits:** This is a focused self-verified P2 correction, not an independently CLEAN final head. No second independent review is permitted or requested for this P2-only delta. Backend/operations remain byte-identical at the 177-test checkpoint. Rollback remains 34d74bb; no deployment or real submission occurred.

## 2026-11-23T15:28:44+01:00 - Verify M5 compatibility and leave the local preview

**Final runtime evidence:** 79f4a1ef9c516328715328b35eb92cf63030a4ba passes all 734 frontend tests across 119 files, lint and TypeScript. Its final production build completed all 316 prerenders and the same 153-URL sitemap. Backend/operations code is byte-unchanged at M4's 177-test green checkpoint, not represented as rerun. The single review of 65d7de6 and focused self-verified P2 correction remain the review record; this docs-only follow-up does not trigger another review.

**Browser proof:** Followed Valera's real directory-card Report issue action, observed the ID/reason-only href, and opened it without router state in the production preview, in a fresh tab and after reload. Its practice name and ID remain correct. Unknown-ID recovery shows a blank editable message and a usable directory link. Ready/recovery layouts fit at 360/390/768/1280px. Followed the actual generic correction link from the Nuremberg emergency guide in development and verified a blank report-topic form without a broken-link warning. The final production build verifies the neutral generic form and correct specific identity after reload; the earlier responsive ready/recovery checks are unchanged by the generic-only branch and reused.

**Handoff and safety:** The visible preview is 127.0.0.1:4173/contact?topic=report_issue&vetId=Berlin-81&reason=data_incorrect with blank reporter fields, no alerts and no submitted report. Temporary browser-test tabs are closed, viewport overrides are reset, and the existing directory/city tabs are retained. A final preview screenshot is kept only in a private temporary folder outside the repository for handoff; no workspace proof media/test artifacts were added. Existing services/ports are unchanged. The user's catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb. No real API/SMTP, affiliate, analytics conversion, indexing, credential, VPS, push or deployment action occurred. Rollback remains 34d74bb. The original backlog now records M5 fixed locally and M6 next without closing unrelated issues.

## 2026-11-23T18:58:00+01:00 - Route public forms through the existing same-origin API proxy (M6)

**User story and choice:** As a visitor or local tester, I need contact and patient-confirmation requests to use the site's own API path regardless of localhost, 127.0.0.1 or production hostname. Ali approved the smallest targeted fix with tests and a local preview, not deployment. Match the newsletter's existing relative path rather than add an endpoint factory, new backend, environment setting or dependency. Contact now calls postJson('/api/contact', finalData); ConfirmEnglish calls postJson('/api/confirm-vet', payload). The existing Vite /api proxy and production Nginx route remain unchanged.

**Boundary and risk:** Browser origin -> relative /api endpoint -> existing local proxy or production Nginx -> unchanged validated Flask/storage/outbox. Remove the browser's direct cross-origin localhost:5000 hop without broadening CSP/CORS, adding credentials, changing payloads, retrying POSTs, bypassing consent or relaxing input/rate controls. Do not interpret a simulated success as real storage/delivery. Existing port inspection found macOS Control Center on 5000 and the existing Vite/preview listeners on 5173/4173; do not stop or replace them or start a real API there. Browser checks intercept API fetches before forwarding. This focused security check does not certify the entire deployment or establish a healthy local API upstream.

**RED/GREEN:** Six isolated component cases cover contact, confirmation and unchanged newsletter under development/production flags, exact relative POST paths, and URL resolution on localhost, 127.0.0.1 and production origins. Three cases failed against the old implementation. After the minimal two-component change, all 740 frontend tests across 120 files, 53 focused tests, lint and TypeScript pass. Test fetches and analytics are mocked and catalog data is synthetic. The flag checks cover source behavior; the production build/browser check separately covers bundled behavior, including the formerly module-level confirmation URL. Backend/operations bytes remain unchanged at M4's 177-test checkpoint; no rerun is claimed. Initial real-browser localhost contact routing is confirmed with an intercepted HTML 429 and preserved draft. Final build, both-hostname confirmation/routing checks and one frozen-head review follow.

**Rollback and scope:** Roll back M6 to bbb1ed9 and rebuild, preserving private submission records, M4/M5 controls and the user's dirty catalog blob 7bf308af1795fcba9dcb26f48460243d4909c5bb. No API, proxy, Nginx, CSP, credentials, ports, consent, catalog or evidence labels are changed. No real submission/notification, affiliate click, indexing, push or deployment is authorized here. M7-M15 and the existing live rollout/SDK gates remain separate.

## 2026-11-23T19:01:41+01:00 - Verify reviewed M6 routing and leave the clean preview

**Final evidence:** Frozen runtime e5ce80257371fff8feaf25f88d09e6217312cddb received CLEAN from the pinned independent reviewer, with 34 focused tests across three files and no actionable P0/P1/P2 findings. Root verification passed 740 frontend tests across 120 files, 53 focused tests, lint and TypeScript. The final production build completed all 316 prerenders and the same 153-URL sitemap. Backend/operations controls are byte-unchanged at the 177-test green checkpoint; no rerun is claimed.

**Browser scope and limits:** Both localhost:5173 and 127.0.0.1:5173 issued contact and confirmation POSTs to their own origin's /api paths. Every test API request was intercepted and fulfilled in the browser before reaching any server. Localhost HTML 429 tests showed one-minute retry guidance for both forms. Contact drafts survived intercepted failures on both hosts. The final production-style 127.0.0.1:4173 build also issued same-origin requests: a confirmation HTML 503 produced readable unconfirmed guidance, and a contact HTML 429 kept its draft and showed the retry interval. The final contact error state fits at 360/390/1280px without horizontal document overflow. The alternate-host development confirmation destination was captured, but its immediate alert observation did not establish rendering; the final bundled confirmation error was explicitly awaited and verified instead. Do not claim actual proxy-upstream connectivity, persisted evidence, email delivery, successful live acceptance or whole-site security certification from these mocks.

**Cleanup and handoff:** The visible preview is 127.0.0.1:4173/contact with blank fields and no synthetic alerts. Test interception and viewport overrides are removed, the temporary test tab is closed, and the existing directory/city tabs are retained. The final clean screenshot is in a private temporary folder outside the repository; its incorrectly framed predecessor was removed. No workspace proof media/test artifacts were added. Port checks confirm the same Vite/preview processes and unchanged macOS Control Center listener on 5000; the temporary prerender server has exited. The user's catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb. No real API/SMTP, affiliate, indexing, analytics conversion, credential, VPS, push or deployment mutation occurred. Rollback remains bbb1ed9. This docs-only follow-up does not trigger a duplicate review. M7 filter labels/panel relationships are next in the original audit queue.

## 2026-11-23T23:21:44+01:00 - Replace the homepage desktop inner scroll with document flow (H8 refinement)

**User story and approved choice:** As a desktop visitor browsing practices, I want normal page scrolling regardless of which column the pointer is over, without a tall fixed header squeezing the results. Ali identified the homepage list/map frame as the problem and approved normal page flow, a sticky map, slimmer full-width header, wider results, full-width footer and unchanged compact cards/mobile behavior. Prefer native CSS document flow and sticky positioning over wheel forwarding, another nested panel or JavaScript scroll interception. This is an explicitly approved H8 UX refinement ahead of M7, not a newly invented audit ID or authority to deploy.

**Reproduction:** At 1440x900 the old header occupied about 248px, the document height was only 900px, and a 653px-high results pane contained over 6000px of content. A wheel action over the failed-map panel left both document/list offsets unchanged; the same wheel action over the results changed only its scrollTop. Source used xl:h-dvh/overflow-hidden and an xl:overflow-y-auto child with a 38/62 results/map split. The SDK map also used greedy gesture handling. Working authorized live Maps interaction remains unavailable under the localhost key restriction.

**Implementation and dependencies:** Home now has a normal-height, compact full-width desktop header and a native xl-only 55/45 grid. The results have visible overflow and no fixed viewport height. The named map aside has reserved height and sticks 1rem below the viewport top while staying bounded by main, above the footer. The footer follows main at full width, retaining mobile bottom-dock safe-area space. VetCard code, spacing, evidence, queries, filters, provider/failure boundaries and map camera/selection contracts are unchanged. Use the existing document-mode history hook rather than the desktop inner-pane mode. Explicit pagination reveals the new results; marker selection retains its separate once-only card reveal. Embedded map gestures switch to cooperative, following [Google's official guidance](https://developers.google.com/maps/documentation/javascript/interaction?hl=en), so normal wheel gestures can scroll the page while map zoom remains intentional. No new dependency or event-forwarding code is needed.

**RED/GREEN and initial browser evidence:** Four RED regressions reproduced the old constrained layout, greedy gestures, missing explicit results reveal, and failure to restore the document position on Back. All 743 frontend tests across 121 files, lint and TypeScript pass after the targeted change. Existing map-failure fixtures now track the document offset, preserving list nodes, unaffected focus, drafts and URL state through failure; JSDOM scroll APIs are mocked explicitly. At 1440px the real development preview header is about 108px, results about 752px wide and map about 616px. Wheel scrolling over the map fallback moves the document while the list's own offset remains zero and the map sticks at top 16px. Ready layouts have no horizontal document overflow at 360/390/768/1280/1440/1920px, with the map hidden below xl. Pagination reveals new results at the viewport top. After waiting for the correction page to commit, Back restores page=2 and the exact tested mid-page offset. A bottom-of-page test exhibited a small transient layout clamp during route return; font/loading stability remains an M14 investigation, not claimed resolved. An early aborted navigation can legitimately retain the existing dialog, so browser Back checks must wait for the destination, not infer arrival from the address bar alone.

**Limits, safety and rollback:** Final build, one frozen-head independent review and production-style browser verification follow. Backend/operations bytes are unchanged at M4's 177-test checkpoint; reuse that evidence, not a rerun claim. Do not alter the dirty catalog blob 7bf308af1795fcba9dcb26f48460243d4909c5bb, Maps key/referrer restrictions, consent, CSP, API or live infrastructure. No real forms, affiliate links, indexing, notifications or permission prompts are test mechanisms. Roll back this layout batch to 4fa2725f3df7896e46db794546ee89efad4913a9 and rebuild, preserving private records and catalog changes. Keep the native mobile flow and all separate M7-M15/SDK/operational gates. No push or deployment.

## 2026-11-23T23:24:42+01:00 - Correct the homepage prerender readiness dependency

**Verification caught a release blocker:** The single independent review of 57255c371e60e7e5062dbe3eca2e1f45fe4cb836 returned CLEAN with 21 focused tests and no actionable findings. The full production pipeline nevertheless failed deterministically after retry: 315/316 pages rendered, with the homepage timing out. Root investigation found that isRouteContentReady required main h1, but the approved full-width page header was now above main. This is a P1 build/SEO regression in the local layout batch, not a live incident or proof of a deployed failure. The independent review did not establish build success.

**Failing-first correction:** Added a RED readiness fixture for an explicitly labelled main whose H1 is in the same committed route's header, plus a RED homepage accessibility association assertion. Added negative cases for missing/unlinked headings, non-H1 labels, a heading outside the committed route and a labelled loading status. Home now gives the page H1 a stable directory-title ID and labels main with it. The self-contained Puppeteer predicate keeps the pending-snapshot guard, requires a real non-status main, and accepts either its own H1 or an explicitly referenced H1 within the same committed route. It does not accept an arbitrary shell heading, shared outside-route element or spinner. Canonical/metadata readiness and route failure/retry enforcement are unchanged.

**Evidence and review quota:** All 748 frontend tests across 121 files, lint and TypeScript pass after the correction. Rebuild must complete all 316 pages before handoff. Because a concrete P1 build regression was corrected after the first frozen review, request exactly one permitted focused delta review of these readiness/label changes, reusing the unchanged layout/scroll evidence rather than repeating a broad independent review. Keep the first review's CLEAN result scoped to its exact head. Rollback remains 4fa2725; no API, catalog, keys, provider permissions or deployment changes.

## 2026-11-23T23:28:38+01:00 - Verify the reviewed desktop-flow preview without deployment

**Final proof:** Runtime e266bf772ab985aee48e7a27d62086c1220e51db passes 748 frontend tests across 121 files, lint and TypeScript. The rerun completes 316/316 prerenders with no failed homepage retry and regenerates the same 153-URL sitemap. The permitted focused post-P1 review returned CLEAN with 29 readiness/schema tests and no actionable findings. The initial 57255c3 layout review's 21-test CLEAN result remains scoped to that exact head and unchanged controls. No duplicate broad or third independent review is involved. Backend/operations controls are unchanged at M4's 177-test checkpoint, not claimed rerun.

**Production-style browser verification:** The local homepage has an accessible named main, ten current listings, a 108px desktop header, visible results overflow and normal document height. A wheel over the map fallback moves document scrollY to 650 while the list scrollTop stays zero and the map top stays 16px. At 360/390/768/1280/1440/1920px there is no horizontal document overflow; the map is hidden below xl. Earlier development pagination/footer/committed-route Back checks are unchanged by the explicit-label/readiness correction and reused. Successful authorized Maps/cooperative wheel interaction remains key-restricted; no restriction was weakened. Keep M14's transient font/loading geometry question open rather than claim pixel-perfect restoration in every state.

**Clean handoff:** The visible homepage is 127.0.0.1:4173/ at its initial page position. The temporary development test tab is closed and all viewport overrides are reset. Existing developer/city tabs and services are retained, with the prerender port released. A correctly framed scrolled desktop screenshot is retained only in a private temporary directory for user review; no workspace proof media/test artifacts were added. The catalog blob is unchanged at 7bf308af1795fcba9dcb26f48460243d4909c5bb. No form/API/SMTP/affiliate/indexing/analytics-conversion, secret, credential, provider permission, VPS, push or deployment mutation occurred. Rollback remains 4fa2725f3df7896e46db794546ee89efad4913a9. The audit backlog records the approved H8 refinement without closing M7-M15 or live rollout/SDK gates. This docs-only handoff does not trigger another review.

## 2026-11-23T23:46:01+01:00 - Finish directory filter labels, selected states and panel relationships (M7)

**User story and scope:** As a keyboard or screen-reader user, I need visible filter labels tied to their fields, selected cities/distances announced and the refine button associated with the panel it opens. Ali approved M7 next with tests and a local preview, not deployment. Keep the new single-page desktop flow, compact cards, native mobile panel breakpoint, search/URL behavior, Maps activation, evidence and API paths unchanged. Use React useId and native labels/buttons rather than a new form or disclosure library. M8 tooltip dismissal and M9 More Cities focus remain separate.

**Implementation:** VetFilters creates stable per-instance IDs for location/refine labels, inputs and the refine group. The visible location label now matches Search by location, and the visible refine label matches Refine by practice, address or district, retaining existing accessible input names without a label-in-name mismatch. Native HTML for/id associations support label-click focus; aria-labelledby also connects the displayed text. The optional inputId/labelledBy props pass through PlaceAutocomplete to its native fallback and SDK host. Stable IDs remain outside callback dependencies, so ordinary edits do not recreate the widget. The refine button exposes aria-controls alongside its existing aria-expanded, targeting a persistent named group with the existing CSS visibility rules. Named city/distance groups expose aria-pressed on each selected/unselected button; service-toggle semantics and callbacks remain unchanged.

**RED/GREEN and initial browser evidence:** Seven new regressions failed before production changes: native/fallback label IDs, disclosure/panel association, unique multi-instance IDs, city/radius selection state and SDK label forwarding. After the minimal fix, all 755 frontend tests across 122 files, 26 focused tests, lint and TypeScript pass. Mocked SDK checks also confirm no recreation after ordinary callback/value changes. At 390px the real browser confirms clicking each visible native label focuses its input, Enter opens/closes the refine panel, aria-controls resolves to the actual group and expanded state changes correctly. Final responsive/selected-state checks, build and one frozen-head review follow. Backend/operations code is unchanged at M4's 177-test checkpoint; no rerun is claimed.

**Limits, safety and rollback:** Attribute/DOM/native keyboard checks are not whole-site WCAG certification or a claim of authorized live Google shadow-DOM/screen-reader behavior under the restricted localhost key. Preserve the existing SDK integration gate. No new scripts, dependency, request logging, geolocation permission, keys, API, CORS/CSP, consent, port or VPS changes. No real confirmation, contact/newsletter submission, email, affiliate or indexing call is a test mechanism. The user's catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb. Roll back M7 to 56252b1858c699858608e9d6d199cf1934371aef and rebuild, preserving private records and the dirty catalog. No push/deployment. Keep remaining audit IDs and release gates open.
## 2026-11-23T23:51:05+01:00 - M7 local handoff and authorized M8-M9 continuation

M7 runtime `5615c2cfdb125a2e2fe48a3ee39dfc166f620bac` received the required single exact-head CLEAN review. The 755-test frontend suite, lint, TypeScript, 316 generated route HTML files and 153-URL sitemap are verified. Native filter labels, keyboard expansion and selected controls were browser-checked in the local production preview. SDK host forwarding is unit-tested, not a claim of authorized live SDK or assistive-technology certification. Temporary M7 browser tab and viewport override were cleared. Nothing deployed; catalog changes remain untouched. Ali authorized M8 next, followed by M9, as separate tested changes with local previews.

## 2026-11-23T23:55:00+01:00 - Controlled, hoverable verification explanations (M8)

As a directory visitor, I need to read evidence explanations with pointer, keyboard or touch and dismiss them without losing my place. CSS hover/focus visibility previously overrode React's Escape state. Keep one controlled interaction model with a dismissal latch, focus/hover reset, click pinning, outside-pointer dismissal and a cancellable 120ms pointer-transfer grace period. Render the explanation in a body portal to escape card transforms/clipping, measure/clamp it to an 8px viewport inset, update placement on scroll/resize and bound its overflow. No evidence text, data, URLs, provider activation or submission paths change.

Five new cases failed before production changes. All 762 frontend tests, lint and TypeScript now pass. Regression cases cover persistent Escape, focus reset, clicks, outside dismissal, pointer transfer, timer cleanup and viewport constraints. Local browser checks at 390px confirm retained-focus and hover dismissal, actual pointer transfer into the explanation and bounded placement without horizontal overflow. Required frozen-head review and final production build follow. Rollback M8 to `eef5d27` and rebuild, preserving private records and the user-owned catalog. No deployment or external submission is authorized.

## 2026-11-23T23:58:00+01:00 - M8 final local evidence

Frozen M8 runtime `94bd6f8c8467983d442d83fe8d474aa6bddf0f69` received the required single CLEAN independent review with eight focused tests. The production build completed successfully with 316/316 prerenders and 153 sitemap URLs. Actual pointer transfer and Escape while hovered/focused were browser-checked; 390px and 1440px placements fit inside the viewport. Temporary viewport override cleared and tooltip left closed. The approved M9 continuation changes only city-menu focus/navigation/placement, not the unchanged M8 lifecycle. No deployment, outbound submission or catalog mutation.

## 2026-11-24T00:00:30+01:00 - Deterministic city-menu focus and placement (M9)

As a keyboard or touch directory visitor, I need More Cities to close without stranding focus or sending Tab to the end of the document. Preserve the existing portalled listbox rather than replacing its visual design. Restore focus to its trigger before native Tab/Shift+Tab, Escape and selection; keep options out of the native Tab order. Scroll/resize dismissals restore only focus still inside the menu. Outside-pointer tracking handles the browser's blur-before-click order without stealing focus from another control. Guard non-Node window scroll targets. ArrowUp opens the last option; arrows/Home/End keep the focused option visible without scrolling the document. Bound/flip the fixed portal using the current viewport and available space.

Eight initial failing cases and a ninth blur-order regression preceded their fixes. All 771 frontend tests across 122 files, ten focused menu cases, lint and TypeScript pass. Browser checks verified native Tab to Refine results, Shift+Tab to the preceding city, last-option/Home/Escape navigation, actual CDP pointer dismissal, resize/page-scroll restoration and bounded 360px/390px placement without horizontal overflow. Required independent review and final production-style preview/build follow. Rollback M9 to `f14e71f` and rebuild, preserving the catalog and private records. No API/data/provider/consent changes or deployment.

## 2026-11-24T00:04:19+01:00 - Final M7-M9 local preview handoff

M9 frozen runtime `7a3113d06f97141d7dd4257c880a72cd9687cdb6` received the single required CLEAN independent review with ten focused cases. The final production build passed 316/316 prerenders and generated the unchanged 153-URL sitemap. All 771 frontend tests, lint and TypeScript pass; unchanged backend/operations reuse M4's 177-test checkpoint, not a new run.

The final production bundle was browser-checked at explicitly measured 390px for M7 labels/panel control, M8 bounded tooltip/Escape with retained focus, and M9 native Tab/Shift+Tab destinations. Desktop 1440px Tab lands in the refine input; measured 360/768/1440px layouts have no document overflow. A background preview tab did not inherit the browser viewport override, so responsive checks were repeated in the active preview tab instead of relying on the requested dimensions. Pointer, resize and page-scroll checks reuse the byte-identical development evidence recorded above. This is not live Maps/Places or screen-reader certification; the existing local map fallback remains visible.

Left the local production preview open at http://127.0.0.1:4173/?city=Berlin&emergency=1 with transient menus closed, cleared viewport overrides, closed the duplicate preview and retained the original city development tab. The current delivery screenshot is outside the workspace in a private temporary directory; no proof media was added to the repository. Audit IDs remain intact and M10-M15 are the next unimplemented medium queue. No real submission, evidence change, email, affiliate click, conversion, indexing, credential/consent change, push or deployment. User-owned catalog hash stays `7bf308af1795fcba9dcb26f48460243d4909c5bb`. Rollback targets are recorded per item; preserve catalog/private records when rebuilding.

## 2026-11-24T00:27:45+01:00 - Native contents links with measured header clearance (M10)

As a guide reader, I need shareable section links and predictable browser history with headings visible below the sticky header. Replace TableOfContents' cancelled click and smooth hardcoded 100px scroll with native encoded fragment links. The shared Header measures its height into an owned root CSS variable, updates via ResizeObserver/window resize and cleans up on unmount. One unlayered main-target rule supersedes legacy fixed scroll-mt utilities with the measured header plus a 1rem gap. ScrollToTop uses the same measured geometry for initial/lazy and React Router PUSH targets while leaving same-document POP history scrolling to the browser. Keep repeated initial effects valid under StrictMode. Prefer native immediate jumps, with an explicit reduced-motion auto policy, rather than adding animated scroll. Existing layouts, content, evidence, queries, routes, API and provider settings stay unchanged.

Failing-first regressions reproduced native-click cancellation, unencoded IDs, missing shared CSS/measurement, fixed-offset scrolling and same-page history overrides. Final checks pass 779 frontend tests across 123 files, including 13 focused contents/header/scroll cases, lint and TypeScript. Tests cover wrapped header measurement/observer cleanup, lazy targets, larger explicit section margins, React Router PUSH, native POP preservation and StrictMode initial bookmarks. Browser checks on the local development bundle verify 360/390px native links, Back to the contents-list position, Forward to the section, 1440px keyboard activation, tablet bookmark reloads and reduced-motion auto behavior. A 720x450 CSS viewport at device scale 2 verified zoom-equivalent reflow, not literal browser-toolbar zoom. Observed clearances are 85px header plus 16px on phones and 113px plus 16px on tablet/desktop, without document overflow. Final exact-head independent review and production build/preview follow.

Deployment status check: remote origin/main is still `a1f932380ccc45d99f05b37abbab27e10f0faf12`; audit H1-H9 and M1-M9 are local-only per the backlog. The public release identity responds with `df24bdb2fd834cb29123d7ef881a68bc`, but it is an opaque publication UUID, not a source SHA. No claim of independent VPS commit attribution is made. No push, deployment, real submission, SMTP, indexing or affiliate interaction occurred. Port 4174 was checked free before the build; existing 5173/4173 services remain untouched. Rollback M10 to `781ba49` and rebuild, preserving the user-owned catalog and private records.

## 2026-11-24T00:31:55+01:00 - M10 reviewed production-style preview, not deployment

The single independent exact-head review of `f68a853af0e7f4844ebb44edda188773f987033c` returned CLEAN with 13 focused tests. All 779 frontend tests, lint and TypeScript pass; final build completed 316/316 prerenders and the unchanged 153-URL sitemap. Unchanged backend/operations reuse M4's 177-test checkpoint rather than claiming a new run.

Final production-style browser checks confirm native hash URLs, keyboard activation, direct/reloaded bookmarks, Back to the contents-list position and Forward to the section. At measured 360/390px the 85px header leaves about 16px before the target; 768/1440px use the same gap below a 113px header. Reduced-motion emulation yields auto behavior; zoom-equivalent reflow was checked separately from literal toolbar zoom. No document overflow. Cleared all viewport, reduced-motion and device-metrics overrides; left the local guide preview open at http://127.0.0.1:4173/blog/vet-costs-germany#got-basics. Only the current temporary delivery image lives outside the workspace; no proof media was added to the repo.

The backlog preserves all audit IDs and advances to M11-M15. All audit fixes remain local-only, with the remote release-branch and public-UUID evidence above. No push, deployment, external submissions, emails, affiliate clicks, conversions, indexing or credential/provider changes. The sole pre-existing dirty file remains the user-owned catalog with hash `7bf308af1795fcba9dcb26f48460243d4909c5bb`. Rollback and existing release gates remain unchanged.

## 2026-11-24T17:04:53+01:00 - Separate Places activation and SDK-free directory snapshots (M11)

As a directory visitor, I need native text search and real listings without loading an invisible map or losing my draft when I request Google suggestions. Keep automatic Maps activation at the existing 1280px breakpoint, but track Places activation separately and enable it only through the explicit location control. Retain the existing enableMaps callback contract for that explicit action and the shared provider; resize never opts into Places. Update existing test doubles to represent explicit Places activation instead of conflating it with map visibility. Native search and its lazy fallback reserve a 48px row and remain functional rather than showing a loading-only field.

For builds, inject a transient window-only prerender flag before navigation. This suppresses provider activation and renders native search, real cards and a dimension-reserved map placeholder. The flag is not written into the saved document. Add a self-contained readiness predicate requiring native search and real cards on the homepage and rejecting SDK elements/scripts before serialization. Guide routes retain their existing content/metadata readiness checks. This prevents unwanted state from entering the snapshot instead of relying only on later cleanup. No catalog, evidence, filters, URLs, consent, API, dependency or key-restriction change.

Nine activation/UI regression cases and seven build-contract cases failed before implementation; an additional root-completeness case then failed before tightening its gate. Final checks pass all 802 frontend tests in 125 files, 26 focused activation/integration/snapshot cases, lint and TypeScript. Tests cover 768/960/1024/1279/1280 boundaries, resize cleanup, explicit mobile draft/URL preservation and SDK-free real-card snapshots. Backend/operations bytes are unchanged at M4's 177-test checkpoint; no new backend run is claimed.

Local browser checks show zero Maps requests at fresh 768/960/1024/1279px, with no Places module requests at the latter three widths and ten cards. At 1280px a blocked Maps request confirms activation while Places stays unmounted and the activation control remains available. A 390px explicit activation retains the unapplied public postal draft and city query, with a 48px field and no horizontal overflow. Temporary Network blocking prevents upstream Maps calls; it does not establish successful authorized SDK predictions/markers, which remain a release gate. Required exact-head review and final production build/raw HTML/preview checks follow. Rollback M11 to `7a981a4` and rebuild while preserving the user catalog and private records. No push or deployment.

## 2026-11-24T17:10:04+01:00 - M11 final local evidence and handoff

One independent read-only review of exact runtime `ce2a6905f742f47b698ed1d6a3d4ed1259616bc1` returned CLEAN with 26 focused cases. All 802 frontend tests in 125 files, lint and TypeScript pass. The final build completed 316/316 prerenders and generated the unchanged 153-URL sitemap. Raw homepage verification found ten cards, native reserved search, the map placeholder, zero SDK nodes/scripts/Maps-Places preloads and no serialized build flag. Backend/operations bytes reuse M4's 177-test checkpoint; no new run is claimed.

Final production-style browser checks at 960px show no Maps requests and real listings. At 390px explicit activation keeps the draft and query; at 1280px deliberately blocked provider startup leaves native search available and does not automatically mount Places. No horizontal overflow in these checked states. Temporary blocking and viewport overrides were cleared after testing. The existing healthy authorized Maps/Places integration gate remains open; a failure-state preview does not prove a live provider outage or successful predictions/markers.

Left http://127.0.0.1:4173/?city=Berlin open, closed the superseded guide preview and retained the existing city/Oasy result tabs. Current delivery media is outside the workspace; no proof files were added to the repo. All audit IDs are preserved and M12-M15 remain next. No real submissions, emails, affiliate clicks, conversions, indexing, credential/DNS/provider changes, push or deployment. Catalog hash remains `7bf308af1795fcba9dcb26f48460243d4909c5bb`. Rollback targets and existing operational release gates remain unchanged.

## 2026-11-27T14:04:51+01:00 - Bounded autocomplete recovery and preserved drafts (M12)

As a directory visitor, I need a usable text search when Google suggestions or GPS fail, without losing my draft or leaving a permanent busy indicator. Keep the existing widget and manual-search contract rather than replace the provider. Add named, unmount-cleaned ten-second deadlines for library loading, zero-size widget startup, selected-place details and GPS. Invalidate superseded requests on edits, manual recovery and applied URL changes. Guard synchronous GPS exceptions and duplicate activation; distinguish denied, unavailable and timed-out location feedback. Preserve an uncontrolled widget draft across provider-auth failure by keeping LocationSearch mounted behind a small stable library bridge. Provide a local widget retry only when the library remains available, not a misleading retry of a failed shared provider.

Google's current PlaceAutocompleteElement reference documents gmp-error and gmp-select but no reliable ready event for this element. Do not depend on an undocumented gmp-load event or inspect closed internals. The startup check detects zero-size hosts, not every rendered-but-blank widget; the manual escape stays available for other cases. Reserve a live status row and put the native mobile field on its own full-width row above Search/GPS, retaining 44px controls and wrapped failure copy. No catalog, evidence, filter semantics, API, dependencies, key restrictions or consent changes.

TDD evidence includes failing regressions before the GPS watchdog, provider-remount draft preservation, synchronous duplicate guard, unresolved-library deadline and narrow-grid fixes. Final checks pass 821 frontend tests across 126 files, 33 focused autocomplete cases, lint and TypeScript. Development browser checks with Google requests deliberately blocked confirm native fallback and text search at 360/390/768/1440px without horizontal overflow; phone Search/GPS controls measure at least 44px high. Browser geolocation stubs are unavailable on this surface, so denied/unavailable/timeout/late-callback cases are isolated simulations, not claims of real GPS permission/device validation. Healthy authorized Google predictions remain a separate release gate. Required exact-head review and final production build/preview follow.

Rollback M12 to `ba92d13` and rebuild while preserving private records and the user-owned catalog. No real GPS permission, submission, SMTP, affiliate click, conversion, indexing, credential/DNS/provider change, push or deployment. Temporary browser request blocking will be cleared at handoff; no proof media belongs in the workspace.

## 2026-11-27T14:10:16+01:00 - M12 review P2 correction

The single independent review of exact runtime `8f352ee7586dd109f686aefd53162bc10eb42dd2` found one P2: applied value changes cancelled pending work but retained an old selection/GPS error alert. Two new regressions reproduced the stale selection and denied-GPS messages before the correction. The existing generation-guarded URL synchronization microtask now clears both activity and stale error state without clearing a newer request's feedback. All 823 frontend tests in 126 files, 35 focused autocomplete cases, lint and TypeScript pass. This bounded correction is self-verified, not independently re-reviewed; no duplicate review is requested for a P2-only delta. Final production rebuild follows. Rollback and all provider/device-validation limits above remain unchanged.

## 2026-11-27T14:12:33+01:00 - M12 final local handoff

Final runtime `07f20fd16f983d6f83dd7c5613e3b00889a47126` passes all 823 frontend tests across 126 files, 35 focused autocomplete cases, lint and TypeScript. The final production rebuild passes 316/316 prerenders and the unchanged 153-URL sitemap. Review status remains the single P2-finding review and regression-tested correction recorded above, not a CLEAN independent review of the final delta. Unchanged backend/operations reuse M4's 177-test checkpoint without a new run.

The local built preview was checked at 360/390/1440px with Maps deliberately blocked: native text search applies the postal query, Back restores the Berlin city query and recovery messages fit without document overflow. Earlier byte-identical development layout checks cover 768px too. After the error-reset correction, the freshly rebuilt 390px preview reconfirms fallback copy, Berlin query/input preservation and no overflow. GPS/device permission and healthy authorized Google predictions remain outside these browser checks, with the isolated tests and live integration gates stated above. No actual location permission was requested.

Temporary Network blocking and viewport overrides are cleared. The current local preview remains open at http://127.0.0.1:4173/?city=Berlin, with the original city and Oasy output tabs retained and only the superseded preview closed. The current delivery screenshot is outside the workspace; no proof media was added to the repository. All 32 audit IDs and valid source links remain preserved; M13-M15 are next, starting with overlapping markers after preview feedback. The catalog hash is unchanged at `7bf308af1795fcba9dcb26f48460243d4909c5bb`. No submission, email, affiliate click, conversion, indexing, credential/DNS/provider restriction change, push or deployment. Rollback M12 to `ba92d13` and rebuild while preserving private records and the dirty catalog.

## 2026-11-27T15:21:28+01:00 - Numbered map clusters and shared-location picker (M13)

Ali approved option 1, with testing and local preview before any deployment. As a directory visitor, I need to choose a practice when pins overlap without losing the active filters or selecting an arbitrary listing at the same address. Use the pinned Google-supported @googlemaps/markerclusterer 2.6.2 dependency for nearby locations, with one React-owned marker per exact coordinate. Cluster badges count practices, not location pins. A cluster or shared-location marker opens a compact nonmodal picker with real practice names, addresses, unchanged evidence labels and recorded emergency availability; an area picker additionally offers explicit zoom. Selection continues through the existing parent callback, pagination/reveal logic and details window. Selected membership is highlighted in grouped markers and clusters. Keep cooperative map gestures and the existing optional-provider failure boundary.

Separate pure grouping, marker rendering, cluster lifecycle and picker components. Scope keys invalidate open pickers when membership/coordinates or external selection change, including history restoration. Stable marker refs and latest callbacks avoid rebuilding clusters during unrelated rerenders. Cleanup detaches the clusterer, clears owned markers and ignores late clicks. Snapshot bounds before deferred zoom because the library can delete/recalculate its cluster object. Use gmpClickable for generated AdvancedMarkerElement cluster pins, named 44px-or-larger controls, initial heading focus, Escape/close restoration and a bounded scrollable picker. No evidence or API records are changed.

The package registry reports the clustering release modified on 2026-05-14. Installation used exact versions with lifecycle scripts disabled and reported zero known vulnerabilities at install time, not a security certification. Add pinned @types/google.maps 3.67.0 as a development dependency and replace the incomplete hand-written Places-only declaration with its type reference; this resolves AdvancedMarkerElement and OverlayView interfaces without weakening TypeScript. The library and type packages are the only dependency additions; there is no provider-key, billing, permission or CSP change.

Initial map behavior tests failed before implementation and the new grouping module was absent. Later RED cases caught picker resurrection after filter/history changes, stale cluster events, missing grouped-selection highlighting, mutable zoom bounds and clickable-cluster configuration before their fixes. All 840 frontend tests across 129 files, 29 focused grouping/algorithm/map/camera cases, lint and TypeScript pass. Real SuperClusterAlgorithm checks use isolated Maps primitives to verify zoom consolidation/splitting/reconsolidation and filtered membership. Existing unchanged backend/operations reuse M4's 177-test checkpoint; no rerun is claimed.

Browser observation of the actual app confirms RefererNotAllowedMapError for http://127.0.0.1:5173/. Do not weaken key restrictions or claim successful authorized Google rendering. To allow visual approval, a temporary loopback-only component fixture outside the workspace at port 4175 uses synthetic practices and the actual picker/details components, clearly labelled as not a live map. Browser checks confirm 360/390/768/default desktop bounds, 44px controls, native Tab/Enter selection, Escape and the simulated area-zoom control. This fixture is not part of the repository, build routes, sitemap or live data. The actual map integration remains an explicit release gate. Required frozen-head review and final production build follow.

No push or deployment. User-owned catalog hash remains 7bf308af1795fcba9dcb26f48460243d4909c5bb. No real submissions, evidence updates, messages, affiliate clicks, conversions, GPS permissions or indexing requests. Ports 5173, 4173, 4174 and the fixture's 4175 were checked before assignment; all servers bind loopback. Roll back M13 to `8ed0e58`, restore dependencies with npm ci and rebuild while preserving catalog/private records. Temporary fixture files can be removed after preview approval; no proof media is stored in the workspace.

## 2026-11-27T15:27:41+01:00 - M13 selection-focus review correction

The single independent exact-head review of `a75a3266b89d576530c7cb633d9630b59cf5a49e` found one P2: choosing a practice removed the focused picker button without assigning focus. A controlled-parent regression failed before the correction. Before removing the picker, focus its stable named map container without scrolling; its accessible name includes the selected practice once the parent applies selection. Explicitly request Google InfoWindow focus with shouldFocus, so the stable container is the fallback while the SDK mounts selected details rather than leaving focus at the document body or on a discarded cluster marker. No speculative timers or hidden focus targets are added.

All 841 frontend tests across 129 files, lint and TypeScript pass. The focused map/group/algorithm/camera set now has 30 cases. The correction is self-verified, not independently re-reviewed under the P2-only quota rule. The actual SDK focus handoff still requires authorized live Google Maps because localhost is referrer-blocked; the mock asserts the explicit request and deterministic fallback, not the SDK's eventual DOM behavior. Final correction rebuild follows, with prior unchanged component-layout evidence reused. No deployment or provider restriction change.

## 2026-11-27T15:30:55+01:00 - M13 local preview handoff and live-map gate

Final runtime `cef90d448e09a9c595e221ec309eb055b3f5c455` passes 841 frontend tests in 129 files, 30 focused map/group/real-algorithm/camera cases, lint and TypeScript. The final production rebuild passes 316/316 prerenders and the unchanged 153-URL sitemap. The raw homepage has ten real cards, no Maps scripts and no component-fixture content. Review outcome remains the single P2-finding exact-head review plus self-verified correction recorded above, not a CLEAN independent review of the final delta. Unchanged backend/operations reuse M4's 177-test checkpoint.

The corrected built actual directory at http://127.0.0.1:4173/?city=Berlin is freshly reloaded at a measured 390px, retaining ten cards, the Berlin query and no horizontal overflow. An earlier requested phone viewport applied only to the active fixture rather than the background directory; it was not counted as a phone check. The later active-tab 390px checks establish the stated evidence. Default 1280px actual-map fallback and unchanged 360/390/768/1280px component-layout checks reuse their prior results. All temporary viewport overrides are cleared; no request-blocking override was used in this batch.

The browser visibly shows http://127.0.0.1:4175/ with the actual picker/details components and clearly labelled synthetic examples, not a live Google map. Native Tab/Enter, Escape and simulated zoom were checked; the fixture cannot establish Google marker placement, SDK keyboard focus or real list/map synchronization. RefererNotAllowedMapError on localhost remains the explicit live integration gate before release. No key, referrer restriction or security setting was changed. The final screenshot and temporary fixture are outside the workspace and retained only for this requested preview, to be removed once approval no longer needs them. Only duplicate agent previews were closed; original user tabs are untouched.

All 32 audit IDs and 130 existing absolute source links are preserved. M14-M15 remain next after preview feedback. User catalog blob is unchanged at `7bf308af1795fcba9dcb26f48460243d4909c5bb`. No verification evidence was changed; no private submission record was inspected or modified. No SMTP, affiliate/conversion, GPS permission, indexing, push or deployment. Rollback remains `8ed0e58` with npm ci and rebuild, preserving catalog/private records.

## 2026-11-28T01:41:06+01:00 - Measured loading stability and factual About rewrite (M14)

Ali approved M14 with measurement, testing and local preview only, then explicitly asked to revisit About's AI-like copy. Asked which true personal background to include; Ali replied to skip it for now. Replace the unconfirmed first-person emergency/origin story, team biography and purported Berlin photo caption with a short factual explanation of directory search, evidence sources, limits, funding and corrections. Keep the /about URL, semantic sections, AboutPage/Organization schema and canonical/Open Graph metadata, with plain operator/contact links rather than an invented biography. Remove the nonessential About hero/team media from the rendered page. Existing PNG URLs remain on disk for backwards compatibility, not as current page requests. This is a factual draft, not a claim of newly verified personal history or legal certification.

Baseline source evidence: About hero and below-fold team PNGs lacked intrinsic dimensions and were eager requests (651,566 and 657,550 bytes). Quality's PNG was 902,151 bytes; its existing 400px CSS height already reserved space. Keep that Quality crop and alt text, add explicit 1024x1024 intrinsic dimensions, eager/high-priority async decoding, and 480/768/1024 responsive WebP sources with actual layout sizes. Generated with cwebp 1.6.0: quality 82 at 480/768px and quality 75 at 1024px, no semantic image changes. Each derivative is under 150,000 bytes. The observed selected 768px source transfers 107,440 bytes, approximately 88% below the PNG. New About requests none of its prior 1,309,116 bytes of story/team photography.

Keep Inter and Work Sans rather than redesign typography. Vendor the Google Fonts CSS2 API's 13 existing-script subsets as unchanged WOFF2 binaries with family licenses and a source/byte/SHA-256 manifest. Preserve the original normal/italic families and requested weight ranges, including non-Latin Inter coverage. Replace the external stylesheet/preconnects with same-origin fonts-v1.css and preload only the normal Latin Inter/Work Sans faces (98,956 bytes total). Use font-display: optional to avoid late metric swaps; on a very slow cold load the readable fallback remains for that document, while cached/fast fonts retain the brand faces. This tradeoff was explained before implementation. Fonts-v1.css and local versioned font filenames must be renamed when updating their contents for long-lived caches. No new npm dependency, CSP/consent/provider-key change or runtime external font service is introduced. Licenses are included with harmless trailing-whitespace normalization; font binaries match recorded source hashes.

Measurement method: temporary loopback-only test proxy on port 4176 passes through the built preview on 4173, injects an early PerformanceObserver probe only into test responses, and adds a controlled 1,500ms delay to image/font responses. It forwards no cookies/credentials and rejects non-read/API requests. Original Google CSS/font responses are proxied through fixed allowlisted font origins for the same artificial-delay baseline; after self-hosting all fonts are local. Cache is disabled per test tab, no scrolling or input occurs during load, and CLS uses no-recent-input entries with 1s gap/5s session windows. Source rectangles identify About's unreserved image and navigation/font changes. Probe/report files are outside the workspace. These are browser lab observations, not Lighthouse, CrUX, real-user p75, physical-device, CPU-throttled or field performance claims. LCP telemetry is not used for comparative claims because asynchronous image presentation can outlast the report snapshot.

Controlled results (CSS viewport): About 390x844 CLS 0.213477 to 0; About 1440x900 0.155050 to 0; unchanged-copy Quality 390x844 0.019593 to 0; Quality 1440x900 0.012279 to 0. The About result includes the authorized copy/layout simplification, not an isolated image-only experiment. Observed Quality image bytes were 902,151 to 107,440; selected font/CSS response bytes 133,228 to 122,787. No claim that every route or every future load has zero CLS.

Seven initial regressions failed before production changes. Final checks pass 848 frontend tests across 131 files, lint, TypeScript and 316/316 prerenders plus 153 sitemap URLs. Tests cover factual About copy/funding/correction links, removed media, image geometry/srcset/sizes/priority, local optional font declarations, two critical preloads, WOFF2 signatures, OFL licenses, manifest hashes and image byte budgets. Browser checks confirm one H1 and no horizontal overflow on About/Quality at 360/390/768/1440px, vet-costs at 390/1440px and Home at 390px. Explicit blocked-font and blocked-hero checks leave About readable and retain Quality's approximately 400px image space and alt text. Temporary request blocking/cache/viewport overrides are cleared. Required frozen-head review and final exact-head build follow.

Rollback M14/About to `b124c38` and rebuild, preserving private records and the user-owned catalog (blob still 7bf308af1795fcba9dcb26f48460243d4909c5bb). Existing 5173/4173 services were preserved; 4174 and temporary 4176 were checked before use. No push/deployment, real submission, SMTP, affiliate/conversion, indexing, GPS permission, credential/DNS change or private-record inspection. M13's authorized live-Maps gate remains open, and M15 is next after preview feedback. Remove the temporary measurement server/reports after recording final evidence; keep only the user-facing delivery screenshot outside the workspace.

## 2026-11-28T01:46:21+01:00 - M14 reviewed local handoff, no deployment

The single independent read-only review of exact runtime `2a919437d60d3d1d3a5373918d841c70ad8948ab` returned CLEAN with ten focused About/Quality/font tests and no actionable P0/P1/P2. All 848 frontend tests across 131 files, lint and TypeScript pass; final exact-head build completes 316/316 prerenders and 153 sitemap URLs. Font byte/hash/license and WebP dimensions/encoding checks are verified. Unchanged backend/operations reuse M4's 177-test checkpoint rather than claiming a new run.

The built About page is visibly selected at http://127.0.0.1:4173/about; the actual optimized Quality page is retained at http://127.0.0.1:4173/quality-promise. Final DOM checks confirm local brand-font CSS, no probe code, zero About main images, loaded Quality WebP with a 400px layout reservation, and no horizontal overflow at measured 390/default 1280px. Broader responsive and delayed-asset measurements reuse the byte-identical earlier checks above. A current near-footer Home page=2/Berlin -> About -> Back check restores precisely 4,999px with the same 6,002px document height. The older transient-clamp observation did not reproduce in that case; no universal restoration or zero-field-CLS claim is made.

The temporary measurement server was stopped; the generated proxy/font-downloader scripts, raw baseline/after reports and their private temporary directory were deleted after recording method/results in the backlog. Port 4176 is free again. Temporary measurement/verification browser tabs are closed, and Network blocking/cache/viewport overrides are cleared. Only current user-facing desktop/mobile screenshots remain in a private temporary delivery directory outside the workspace. The previous M13 fixture is not repurposed as a live map check. Personal background remains omitted as Ali requested; About copy/visual approval is still pending.

All 32 audit IDs and 134 valid absolute source links remain present. M14 is fixed/measured/reviewed/previewed locally and M15 is next after feedback. User catalog hash remains `7bf308af1795fcba9dcb26f48460243d4909c5bb`. No private record/evidence change, submission, notification, conversion, indexing, GPS permission, key/DNS/security/consent change, push or deployment. Existing live Maps/operational gates remain open; verify static font/image delivery/cache headers during a separately approved release. Rollback is `b124c38` and rebuild while preserving catalog/private records.

## 2026-11-28T17:37:56+01:00 - M15 derived JSONL index and audit release preparation

Ali authorized M15 using synthetic records only, thorough storage tests and no deployment. Before production edits, explained the recommended rebuildable SQLite sidecar, its invalidation/fallback behavior and the decision not to delete/archive records. Alternatives considered were buffering alone, which retains O(N) parsing, or archiving/rotation, which requires an agreed retention policy and changes deduplication scope. Chose the index to remove warm historical scans without changing the JSONL format. No new package/service is needed because Python SQLite and fcntl are already in use. The canonical H1-H3 submission/outbox store and all notification/verification policy remain unchanged.

Use case: as a contributor, I want my accepted submission saved and retried reliably without latency growing with every older projection record. Functional requirements are original created/duplicate/legacy_duplicate behavior, durable append and fallback, worker serialization and coordinated replacement. Nonfunctional requirements are private local files, no real-data tests, bounded read buffering/batch memory, no record deletion, no notifications from tests, and no dependency or UI/port change. This backend-only item has no new responsive component.

Root cause: the old JSONL projection loop reparsed the entire history under flock through unbuffered FileIO line iteration. Add api/submission_index.py for private opens, buffered history and SQLite receipts; keep api/submission_logs.py responsible for stable-lock-before-open, the existing data flock, line validation, partial writes/rollback, file/directory sync and receipt ordering. Index state includes fields plus device/inode/size/mtime_ns/ctime_ns. Unknown changes rebuild in 1,000-row batches with a 64 KiB read buffer plus current-line memory. Warm string identity checks use SHA-256 B-tree keys and verify the actual hit line. Non-string identities retain Python equality through the full scan. Cache failure falls back to safe scanning; failure after durable append does not invalidate acceptance. Hard death inside a line still fails closed for manual repair.

Focused 007 guardrails cover confidentiality, integrity and availability: 0600 for log/lock/index/journal; refuse symlinks, hardlinks and nonregular files; no plaintext identity/payload in the derived index or diagnostic log; no automatic import/replay/promotion; refuse private SQLite/JSONL-lock files in static publishing before changing the release. Hashes are not anonymization. The trusted app directory and same-UID/admin boundary remain explicit. A hostile same-UID process, arbitrary power loss or uncoordinated concurrent replacement is not claimed safe. First bootstrap/invalidation remains O(N) while locked, and disk growth/retention is a separate operations policy, not solved by deleting data.

RED evidence: six of fourteen initial storage cases failed before implementation; eight already-green regression cases were retained. Added fault/compatibility cases after green as verification, not retroactively called RED. Seven new private-sidecar publication cases failed before the bounded publisher correction. The final 214 backend/deployment/maintenance tests pass, with 30 index and seven publisher additions over the prior 177 checkpoint. Tests use tmp_path/temporary synthetic example.test records and mocked SMTP, including concurrent processes, crash windows, caught sync/write errors, partial-tail preservation, bootstrap failures, permissions/corruption/foreign caches, stale/hit validation, typed/legacy matching, lock-coordinated replacement, journal mode and read-descriptor cleanup. No real submissions or secrets were read.

Synthetic five-repeat medians on local Python 3.14.2: at 1,000 rows, duplicate 24.823 to 0.624 ms and append 24.394 to 0.808 ms; at 50,000, duplicate 1,290.526 to 0.688 ms and append 1,294.594 to 0.869 ms. Updated bootstrap costs 5.868/215.483 ms. At 200,000 updated-only rows, duplicate 0.560 ms, append 0.823 ms and bootstrap 1,017.666 ms. Warm duplicate decodes one line, append zero; old 50,000-row paths decode 50,000/about 50,002. These are local wall-time medians, not production p95/SLA/throughput or VPS power-loss measurements. The benchmark imports neither Flask nor dotenv, accepts no log path and automatically removes its synthetic directory.

Documented coordinated maintenance: every writer must use projection_lock before opening/replacing a log, or all writers must be paused. Never delete the active stable lock; restart old API/retry workers onto the new version before maintenance. Existing archives are not searched/replayed automatically. Corrupt indexes remain safe-scan fallbacks until explicitly repaired while paused. The derived index can be rebuilt; the canonical database and JSONL evidence must not be deleted. Publication guard and ignore rules include private sidecars.

Ali also asked when the accumulated work will ship. Added a bounded release-candidate plan in docs/AUDIT_BACKLOG.md to follow M15 review instead of automatically extending the polish loop. Reconcile the uncommitted user catalog before freezing clean inputs; inventory review/preview approval; run final candidate suites/build/local previews; resolve authorized Maps/Places and edge/storage/notification rollout gates; record the actual live release and rollback; request explicit deployment approval. A push may trigger the VPS poller, so even pushing remains unauthorized. Lower-priority L/A follow-ups need not all block a release. Update the security runbook's old budget description to match the candidate's canonical SQLite store.

Independent exact-head review follows the green freeze. Frontend bytes remain at M14: reuse 848 frontend tests, lint, TypeScript, 316 prerenders/153 sitemap URLs rather than claim a rerun. Catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb and is excluded from this work. Existing ports/services are preserved. No API submission, SMTP, provider call, key/CSP/DNS change, timer activation, push or deployment. Local M15 rollback baseline is 958accb9e970d31b650140c13467b3b704e23c6f, not a verified production release. Pause writers before restoring projection modules, preserve private data/locks and retain the publisher guard. Full release rollback must use the then-verified live identity, not this local baseline.

## 2026-11-28T17:45:48+01:00 - M15 CLEAN review and local handoff

The one custom reviewer returned CLEAN for exact runtime c9a6dc9c689ca6cc1ee75bcb10342205efc14b22, with no actionable P0/P1/P2. The reviewer ran 40 focused index/publisher tests and confirmed the green 214-test backend/deployment/maintenance suite. Root verified 44 focused index/existing-log/publisher cases on the same frozen runtime. No runtime correction or second review was needed. This follow-up changes only the recorded review status and release handoff.

All 32 audit IDs and 138 valid absolute source links remain in the backlog. No synthetic JSONL/SQLite/lock files, proof media or benchmark reports were added to the workspace; fixtures use temporary directories and the benchmark deletes its files automatically. Git contains only implementation, synthetic test/benchmark source and documentation. The user-owned catalog blob remains 7bf308af1795fcba9dcb26f48460243d4909c5bb and is the only remaining unrelated working-tree change. Frontend/main/canonical-store bytes match the pre-M15 head, so no fresh UI/browser/build or delivery proof is claimed. No push/deployment, service/port mutation, real submission, private-record read, SMTP or notification activation occurred.

M15 is fixed/tested/reviewed locally. Next is the bounded audit release-candidate preparation in docs/AUDIT_BACKLOG.md, not automatic L/A polish or deployment. The candidate still needs catalog reconciliation, preview approval and the stated Maps/edge/storage/notification operational gates. Obtain explicit deployment approval before pushing or changing live services. Preserve the recorded rollback boundary and private canonical/JSONL state.

## 2026-11-28T19:31:53+01:00 - Approve the existing catalog delta for release preparation

Ali explicitly chose to review/validate the previously uncommitted catalog edits for inclusion. Structural comparison against e86efdd finds 296 records and 296 unique IDs in both versions, no removed/added practices and one semantic change: essen-tierklinik-apelt gains one pending site_button confirmation dated 2026-09-17. The rest of the raw diff is line-ending/formatting churn. Preserve the exact user-owned blob 7bf308af1795fcba9dcb26f48460243d4909c5bb rather than silently rewriting it.

No claim that this anonymous button event proves a real visit, language availability or practice ownership. It remains pending, with community_status Verified, verification.status Verified, evidence_type official_website and last_scanned 2026-07-25 unchanged from the committed record. No real private submission log was read or imported. A new regression fails against the pre-change committed catalog in a disposable clean export, then passes against the approved existing data; 164 focused catalog/active-list tests are green. The combined current frontend suite passes all 861 tests across 132 files on site-pinned Node 22.23.4, including the separately authorized compact-view work. Lint and TypeScript pass.

This local data inclusion does not authorize a push or deployment. To exclude it later, revert this isolated catalog/test commit with Ali's direction; do not delete historical evidence or promote pending records. Existing audit runtime and backend safeguards are unchanged.

## 2026-11-28T19:31:53+01:00 - Release QA finds live overflow and approves compact List/Map access

Ali requested release preparation and local preview without deployment, then reported live blank scrolling and no local desktop map. Native measurement reproduces the live old layout: a 720px body/root, 6227px document and outer y=5507.5 with the inner list untouched. Absolute hidden newsletter labels lack a positioned containing ancestor within the old scroller. A temporary browser-only position:relative containment reduces document height to 720; reverting restores 6227. Reload/close clears all inspector changes. No production file, setting or service changed. The local newsletter already has relative containment and the approved H8 natural document flow. Add a regression, not an invented new fix to an already-correct local form.

The user's actual Chrome reports zoom=1.5 and CSS width973px, with outer width1460px. The xl-only map was hidden without an alternative. Presented a compact List/Map switch versus a permanently stacked map; Ali explicitly approved the switch. As a compact-screen/zoomed-desktop visitor, I need access to map results without losing filters or being forced into cramped columns. Keep wide split layout and mobile-first list defaults; reserve a bounded map panel, keep explicit named controls, preserve user drafts/query/page, restore list position and avoid revealing hidden selected cards. No new package, routing schema, analytics event, automatic Places/GPS activation or provider restriction change.

Implement the controlled DirectoryViewSwitch component, separate map-only activation in useGoogleMapsActivation and Home-owned view/scroll/focus coordination. Map resources stay lazy until the map is visible or requested; Places remains separately opt-in. Store only in-memory UI mode/offsets, not new persistent location data. CSS hides the list without clearing its controlled state; returning to List restores the prior offset, or reveals a selected result through the existing handoff. Focus intent survives provider reparenting only when focus otherwise falls to body, not when another element is active. Keep the controls available through map loading, failure and empty results. Both panels retain valid aria-controls targets and native 44px buttons.

Eleven switch/hook assertions failed before production edits, followed by green focused behavior. A later focus assertion failed with document.body active after provider mount, then passed with bounded focus recovery. Newsletter containment regression verifies an existing green control rather than claiming new RED evidence. All 861 frontend tests across132 files, 51 focused cases, lint and TypeScript pass on Node22.23.4. Complete combined build, browser measurements and one exact-head read-only delta review follow. The React skill's detailed rule files were absent; its available main guidance and existing application tests were used.

Release preparation also verifies native API edge behavior in two disposable non-root/read-only/network-none Nginx1.30.8 containers with no host port publication: native syntax, unavailable503, oversize413, edge429+Retry-After60, and intact upstream400/429+Retry-After7/503. The committed API snippet and rate-zone lines are unchanged. The pinned official image digest and environment limitations are in the backlog. This is not proof of actual VPS TLS/config installation. Fresh public HEAD checks reject private/source paths, health is OK, www redirects and the same public release UUID is observed. Remote main remains a1f9323; it is not independently attributed to the live VPS commit. npm audit reports zero known vulnerabilities. Backend reuses the freshly rerun214-test evidence because bytes are unchanged.

Record R1-R8 release gates separately from audit IDs: catalog inclusion, local UI preview, authorized healthy Maps/Places, actual edge installation, private backup/notification rollout, real live/rollback attribution, IndexNow side effects and deployment approval. deploy.sh still invokes IndexNow unconditionally, so it must be explicitly skipped under a no-indexing rollout or receive separate approval; no deployment script was run here. The provisional clean export deliberately has no .env and cannot establish healthy Maps. The final build will use normal project configuration without reading or printing environment values or broadening restrictions. Local preview API writes are rejected; port5000 is an unrelated macOS service, not an API target. No push, deploy, real form/SMTP, indexing, live configuration or credential change. Roll back only this UI batch to5862957 and rebuild, preserving the approved pending catalog record and private data.

## 2026-11-28T19:39:06+01:00 - Consume compact-view focus intent after provider readiness

The one independent read-only delta review of43d091fc2aa770d4d1b9c7fbb663eec7983d96cc ran196 relevant frontend cases and identified P2 stale focus recovery. Its inline ref ran on unrelated rerenders while the parent request remained map. Root reproduced focus stealing after an explicit blur and Maps failure, plus a loading-to-ready lifecycle that left the request unconsumed. Both regressions failed before correction.

Move recovery to a layout effect keyed by view, readiness and stable ref. Retain intent through the loading fallback because the provider can reparent once more. Consume it when ready, whether focus is restored from body or another active element is respected. Later unrelated error rerenders no longer refocus a deliberately blurred control. Alias the mutable ref with a Ref suffix so the React immutability lint rule recognizes its actual useRef semantics. No blanket lint disable or new dependency.

All863 frontend tests across132 files,53 focused switch/SDK/map/newsletter cases, lint and TypeScript are green on Node22.23.4. A final complete build and browser check follow. Per quota, this P2-only correction is self-verified and regression-tested without a duplicate independent review or a new CLEAN claim. Backend bytes remain unchanged at the214-test checkpoint.

The normal-config local build was previewed without reading/displaying environment values. Google now explicitly rejects http://127.0.0.1:4173/ with RefererNotAllowedMapError. This is distinct from the first secret-free export's missing key and from the compact CSS visibility issue. Keep R3 open for an approved healthy origin; do not change key restrictions, billing, CSP or deployment configuration. An initial combined316-page/153-URL build passed at43d091f before this correction; the final runtime must be rebuilt rather than reusing that output. No push/deploy, real submission/mail, indexing or production mutation.

## 2026-11-28T19:46:27+01:00 - Corrected release candidate preview and remaining gates

Runtime `8f477d77880a59713c6a1965ee53ab8118fe753b` passes all 863 frontend tests across 132 files, 53 focused cases, lint and TypeScript on Node 22.23.4. Its final normal-config build completes 316 prerenders and 153 sitemap URLs. The active read-only preview has the same 441 files and aggregate path/content SHA-256 `9f6567034ace9da812788156673ec1cdfeb433ecdc1f7218402093f933dfd081` as dist. There are ten real prerendered homepage cards. The accepted catalog blob remains `7bf308af1795fcba9dcb26f48460243d4909c5bb`. Backend/deployment/maintenance bytes are unchanged at the freshly verified 214-test checkpoint. No second independent review of the P2-only correction is claimed.

Browser evidence: no horizontal overflow at measured 360/390/768/973/1280/1460px; one H1 and ten cards; compact controls measure 44px. At 973x514, native Enter opens Map with a 290px panel and keeps focus through provider startup/error. Returning to List retains the unapplied draft and Berlin query and focuses List. No-match Map guidance leads back to List/Clear filters and ten cards. Test drafts/query were cleared. About/Cologne/vet-costs at 390px have one H1, no horizontal overflow and no route error. These are scoped layout/failure-state checks, not physical-device or assistive-technology certification.

Natural document flow and existing relative newsletter containment prevent the reproduced old blank tail: compact bottom gap is only 112px for bottom navigation, wide bottom gap is zero. At 1460x900, scrolling to document end gives y=5136, height=6036 and footer bottom=899.75, with content/footer visible rather than blank. Production is unchanged and still needs authorized rollout to benefit.

Both local origins, 127.0.0.1:4173 and localhost:4173, are rejected by Google with RefererNotAllowedMapError under normal configuration. The localhost test tab was closed. No spoofed referrer, key restriction, billing or CSP change was used. R3 remains blocked on an approved healthy test origin and real SDK integration checks; fallback is not healthy Places/cluster/camera proof.

The final Chrome preview is open at http://127.0.0.1:4173/ with default sizing, blank location draft and ten listings. Generic/scoped viewport overrides are cleared; original user zoom and the existing live tab were preserved. API writes are rejected locally and never forwarded to macOS port 5000. No real record, email, affiliate click, indexing, GPS permission, live configuration, push or deployment occurred. Temporary edge containers/fixtures were removed; keep only the active local preview and tool runtime outside the workspace for review. No proof media or test records were added to the repository.

Preparation is ready for local review, not cleared for deployment. R1 is reconciled; R2 needs Ali's visual approval. R3 healthy provider authorization, R4 actual root-owned VPS configuration, R5 backup/budget/storage/notification rollout, R6 actual live/rollback attribution, R7 explicit IndexNow handling and R8 deployment authorization remain in the backlog. Do not automatically continue unrelated polish or push while these gates are unresolved. Roll back this UI batch to `5862957` if required, preserving the approved pending data and private submission state.

## 2026-11-29T15:27:00+01:00 - Exact local Maps origin authorized and integration verified

Ali authorized only the exact local preview origin, preservation of existing key restrictions, and browser testing without deployment. Added `http://127.0.0.1:4173` alongside the original production referrer. The Google Cloud Console raised an active Geocoding usage warning on save; cancelled that dialog and reloaded to confirm no update occurred. Used the installed authenticated gcloud CLI instead, after inspecting its implementation to confirm `--allowed-referrers` patches only `restrictions.browser_key_restrictions`. Before/after metadata comparison confirms the original production entry and all ten API targets are unchanged, with precisely one new referrer. No key value was exposed or rotated, no broad localhost/domain wildcard was added, and billing/API enablement/CSP remain untouched. Rollback: remove only `http://127.0.0.1:4173`, preserving the original referrer and API targets.

Real local Google Maps tiles/clusters, card-to-info-window selection, the 22-practice chooser and Anne Gamalski selection/list sync passed. Real Places suggestions and keyboard selection for Charlottenburg populated the public location label/coordinates/radius URL and map. At 973px, keyboard List/Map switching preserved Berlin and the unapplied location draft with correct switch focus. Map works after declining analytics and reloading at390px; compact List initially loads no Maps script. Exercised widths360/390/768/973/1100/1460px have no horizontal overflow; compact controls are44px and wide layout remains side-by-side. Scoped viewport overrides cleared, root query/draft reset, local analytics preference left declined, preview open. These are desktop Chromium responsive checks, not physical-device/GPS/cross-browser certification.

All863 frontend tests in132 files passed again on Node22.23.4 in14.63s. Runtime remains8f477d7, build bytes unchanged. No new backend/build/reviewer run is claimed for this configuration-and-evidence-only follow-up. The safe preview was restarted on verified-free127.0.0.1:4173; API requests remain rejected and no unrelated service was touched. No repository proof media, real form/email, affiliate visit, indexing, push or deployment. R3's scoped healthy local integration is verified; R4-R8 and explicit rollout approval remain required. Details are in docs/AUDIT_BACKLOG.md.

## 2026-11-29T15:37:46+01:00 - Read-only VPS baseline and blocked storage rollout

Authorized read-only SSH establishes actual VPS checkout/success marker a1f932380ccc45d99f05b37abbab27e10f0faf12 and current public release site-releases/release-h13yl4en, whose UUID df24bdb2fd834cb29123d7ef881a68bc matches the live response. Preserve this healthy static release and a1f9323 backend as the next rollout baseline. Older previous-public-site points to rollback-e4dbb47 with index/referenced assets but no release ID; no restore was attempted. Actual deploy timer is enabled/active every2minutes, service is non-root and last successful, with no exclusive deploy lock held at the check instant. Do not push before an approved controlled pause. No fetch/deploy/timer mutation was run.

Actual Nginx1.24.0 syntax and exact reviewed public-root helper pass. Root-owned site config matches candidate, but installed root-owned API snippet matches old a1f9323, not candidate M3. The four ESV rate zones are present. Other-site global Nginx warnings were observed and left untouched. API is healthy/loopback-only; selected public private-path HEAD probes return404. R4 is not complete until approved snippet installation and validation/reload; R6 baseline attribution is observed but not restore-tested.

Live confirmations.jsonl is root:root0644, regular/single-link,19664bytes and not writable as englishspeaking. The candidate's private append cannot repair root ownership itself. Block rollout on a fresh verified private backup followed by an approved targeted app-owner/0600 correction, preserving bytes and evidence. The app-owned API directory is writable on local ext4; database/new modules/retry units are absent. The explicitly selected non-secret .env flag disables confirmation email and has no systemd override; preserve it. Budget settings are unset/default10/5, legacy budget files absent at observation. No submission payloads/credentials were printed or copied, no production import/CLI schema initialization or SMTP occurred.

Known /var/backups/esv directories hold9November config/source/static snapshots but do not establish a current API environment/submission backup or restore. Provider backups remain unverified. All214 local backend/operations tests passed again in1.73s. A separate synthetic-only SQLite online backup/restore verified integrity, all rows, lease/suppressed states, hourly budget preservation and0600 permissions, then removed its0700 temp directory. This is method proof, not production recovery proof.

Continue in bounded order: approve backup/restore and log ownership repair, then controlled budget/write-gate cutover, reviewed snippet/module rollout and coherent writer restart, count-only storage check and separately authorized synthetic delivery/timer activation. Resolve deploy.sh's unconditional IndexNow call before any no-indexing rollout. These checks changed no VPS files/services/timers or live data. Only local evidence docs changed; no new production code, independent review, deployment or broad security certification is claimed. Full evidence and remaining gates are in docs/AUDIT_BACKLOG.md.

## 2026-11-29T15:43:35+01:00 - Verified private VPS backup and targeted log ownership repair

Ali explicitly authorized the backup/verification and confirmation-log ownership/mode correction while preserving disabled confirmation emails and prohibiting deployment. Created root-only0700 `/var/backups/esv/submissions-20261129T144221Z-9fmx9hop` with root-only0600 copies of the two existing private files (.env and confirmations.jsonl), a source-metadata/hash/absence manifest and repair-verification receipt. Locked per-file source comparison and independent private restore-copy hash/size verification passed. No private payload or digest was printed/transferred. Optional files and canonical DB were absent and were not created. This is an on-VPS file backup, not off-host DR or an atomic multi-file transaction snapshot. Removed only the two generated restore-rehearsal duplicates; original backup files/manifests retained.

After snapshot revalidation under the log lock, changed only confirmations.jsonl from root:root0644 to englishspeaking:www-data0600 on the verified descriptor. Content hash, inode, size and mtime unchanged; ctime necessarily changes. The application user's append-open probe passed with zero bytes written; unrelated-user read denied and app-user access to the root-only backup denied. Environment remains byte-identical, confirmation-email flag false. API healthOK, public log404, source a1f9323, auto-deploy active and notification timer absent. No service/timer/Nginx/code change, real submission/mail, indexing, push or deployment.

Rollback restores only original owner/group/mode from the private manifest under the file lock, never old bytes over newer submissions; original root:root0644 would reintroduce the write failure and requires explicit operator direction. Snapshot must be refreshed/rechecked at rollout if data changes. R5's backup/permission portion is verified; budget cutover, new module/worker/timer, count-only dry-run, designated synthetic delivery, candidate Nginx snippet, IndexNow handling and final rollout authorization remain open. No runtime-source change or new independent review claimed for this operations/evidence-only task.

## 2026-11-29T15:55:01+01:00 - Deployment indexing is now an explicit opt-in

Ali approved optional IndexNow and deployment-path testing, not deployment. Choose the minimal environment flag in the existing script over a separate indexing helper: only exact ESV_SUBMIT_INDEXNOW=1 invokes the existing provider script. Default/unset/empty/other values skip it; explicitly enabled failure stays non-fatal. No parser/eval, new dependency, lock change or bypass of publication/private-path/restart/health gates. Indexing remains before the final success marker and after health checks. The rollout guide explains explicit0 for a no-indexing invocation and separate indexing approval.

RED after fixing a fixture-only interpreter shebang issue:9 intended failures/17 unchanged-control passes against the original script. The production change made26 green; two additional actual-poller cases cover default skip, opt-in inheritance and successful-marker no-op. The28-case fixture harness uses the actual deploy logic/poller/recorder, substitutes only the lock destination in its disposable script copy, and mocks external commands with no host PATH fallback or credential environment. Sixteen failure stages stop before indexing/success recording. No actual Git fetch/reset, sudo, provider, install/build, publish or restart was executed. Fixtures clean themselves up.

Frozen runtime f739395cabf3509b593ee4ebf9da19a0ce559e45 passes242 backend/deployment/maintenance tests,863 frontend cases in132 files on Node22.23.4, four focused existing deploy-tracking cases and Bash/whitespace checks. One custom reviewer returned CLEAN for that exact head after28 focused harness cases; no repeat review. Frontend/API/maintenance bytes remain identical to8f477d7, so the prior production build and browser preview are not rebuilt or relabelled. R7 is fixed locally; the VPS still runs a1f9323 and automatic deployment remains unchanged. No push, deployment, provider/indexing request, SMTP, VPS access or UI change occurred.

Rollback is limited to this runtime delta, preserving earlier fixes and private operational data. Reverting it restores unconditional IndexNow submission and is not appropriate under a no-indexing plan without further correction/approval. Complete remaining controlled rollout/worker/Nginx/live-verification gates before deploying all accumulated changes. Final evidence and limits are tracked in docs/AUDIT_BACKLOG.md.

## 2026-11-29T16:39:09+01:00 - Two approved live releases with indefinite notification hold

Ali explicitly authorized exact4665fd3, keeping IndexNow and confirmation emails disabled and public notification delivery held until separate approval. Ali then authorized the other chat's finished work as a second release. Preserve the shared checkout and isolate the first release; incorporate only approved runtime commits0275a35/5df70ef into the follow-up branch at fcff71fc3d0d5bdf5bc27d79e35d6634881e92e3. The other chat's documentation-only303cb0d is not substituted for this reviewed safety baseline. The one custom focused review of exactfcff71f returned CLEAN; 868 frontend tests, lint and TypeScript passed locally. No duplicate review of unchanged API/policy code.

Paused normal deployment polling, drained old retry/API writers and recorded T0=2026-11-29T15:19:53.003766+00:00. Retained the verified root-only private backup, refreshed existing private files after drain, installed the reviewed Nginx snippet and mandatory public-budget0/confirmationfalse policy files on API and retry units. A separate mandatory confirmationfalse policy remains after any future public-mail resumption. Native nginx -t and the public-root validator passed before reload. Installed retry unit/timer without activating either. No credentials or submission payloads were exported or printed.

First source4665fd3532b6d1f6c85e04e029c02ac00e884e9d completed the full VPS pipeline and published release-yl7aromd, UUID92c757ee43bf4c688d7299590b02c025. Verified live source/marker/public identity, API200, private paths404, storage permissions/count-only inspection and desktop/compact/mobile UI before the second push. For the follow-up, API/deploy/policy bytes were identical, so kept API available during the frontend build and used the normal post-publication restart. Final source/main/success marker is fcff71fc3d0d5bdf5bc27d79e35d6634881e92e3, public release-67bvnws_, UUID1e64504eefda4907a1586d8fa5a9da2d. Final VPS tests: 868 frontend cases/132 files, lint, TypeScript/Vite,316 prerenders/153 sitemap URLs,176 API and81 deployment/maintenance tests.

Live proof covers HTTP200 homepage/API, matching public identity, source/private/log/SQLite paths404, Nginx syntax, root0600 policies and app-private0600 SQLite/log, zero notification attempts and no historical replay. Browser verified actual Maps, compact900px List/Map switching,390px no horizontal overflow, Cologne URL filtering, footer without the old blank scroll tail, mobile guide rendering, updated Medpets/helden merchant/clickref/rel/target values and removal of the unverified Figo30EUR campaign. Denying analytics retained usable map and affiliate links. No affiliate link was clicked and no live form/mail/indexing request was generated. This is bounded smoke verification, not exhaustive SDK/GPS/assistive-tech or real-delivery certification.

Normal deployment polling resumed only after final remote main/source/success agreement. IndexNow remains0; confirmation emails remainfalse; public budget remains0; retry timer remains disabled/inactive. Do not activate delivery merely because T0+3600 elapsed. Ali's separate delivery approval is still required. Private checkpoints/logs remain root-only in /var/backups/esv/release-staging-20261129. Immediate rollback is source4665fd3 plus static release-yl7aromd; retain the pre-audit a1f9323/release-h13yl4en record for deeper recovery, but never restore old data over new submissions, remove public-root isolation or undo log ownership/policy safeguards. This local documentation handoff is not pushed, avoiding an unintended third deployment.

## 2026-11-29T16:13:16+01:00 - Isolated reviewed release and queue-only mail cutover

Ali approved preparation and selected forms available after restart with public notification emails queued >=1hour, confirmations and IndexNow disabled. Ali also explicitly excluded concurrent new article/affiliate work. The shared checkout moved to0275a35 while this task was running. Preserve it and its subsequent edits. Isolate this release from8ddbd70 on codex/release-reviewed-fixes-20261129 at `/Users/aliemreozen/.codex/worktrees/esv-reviewed-release-20261129`; only known task changes were moved after exact byte checks. Excluded0275a35 is not an ancestor of final runtime90380898ee1609bab91dcaa1ee03c48e2e1fc6d1. Never substitute the shared checkout/branch tip for this candidate.

Prepared non-secret mandatory environment-file hold assets and exact operator runbook, not installed them. Temporary public0/confirmationfalse hold allows durable new form saves without SMTP; a persistent root-only false policy remains after public-mail resumption. A first exact-head review of68737f4 found twoP1s involving retry shutdown ordering and confirmation-policy persistence. Corrected with explicit old retry drain before staging/T0, persistent mandatory false policy, and fail-closed resolved-environment/root0600/ordering/UnsetEnvironment guard before and after resume. RED regression tests precede the corrections. One permitted focused post-P1 review is CLEAN at9038089 with12 hold/guard cases. No repeat broad review.

Full isolated backend/deployment/maintenance suite passes257 cases in19.04s. Three initially-green synthetic tests verify unchanged zero-budget acceptance/deferral behavior; no new runtime TDD claim. Frontend/API runtime and deploy.sh are byte-identical to8ddbd70, so prior863 frontend tests and316-page/153-URL/real-Maps preview evidence are reused, not rerun for the unrelated shared-checkout edits. No production code, private data or credential was exported into the new worktree; policy assets contain only false/zero controls.

Read-only recheck shows productiona1f9323, old budget receipts/SQLite absent, backup environment/log bytes unchanged, repaired confirmation log0600. Structural check reports155 complete JSON object lines with no malformed tail and no exposed payloads/identifiers. No live operation was applied. Final execution still requires an explicit response to the named live-rollout confirmation: pause polling, drain writers, preserve rollback/backup, install reviewed Nginx/policies, deploy exact isolated candidate with IndexNow0 and verify live. No automatic mail resumption: require >=1hour after all old writers exit plus separate recipient/delivery activation approval. Keep confirmations disabled and preserve accepted data, budgets, deferred timestamps and repaired ownership on rollback. No push/deployment/SMTP/timer mutation in this preparation.

## 2026-11-29T16:52:10+01:00 - A1/A2 local fixes with owner-confirmed 2026 fallback

Ali authorized A1/A2, testing and local preview only, and confirmed2026 as the last check year. Use fixed2026 for legacy missing/invalid/impossible/future dates, not a rolling current year or fabricated month/day. Keep valid recorded dates, evidence types/statuses and all296 catalog records unchanged. Card microcopy is Evidence checked, not a claim of direct clinician confirmation; unconfirmed listings retain booking-time language confirmation. The existing ISO date-only catalog is validated before rendering and UTC formatting avoids local month/year rollover.

For a visitor recommending or confirming a practice, provide every sorted unique active-displayable city plus Other rather than four hardcoded choices. Reuse filterDisplayableVets and the existing directory city alias resolver; do not add a new city database, package, API enum or provider request. Canonicalize a known alias typed through Other only in the outgoing copy. Omit hidden Other text for a named city while keeping the original draft for switches and failed requests. Preserve practice-owner listing identity and existing frontend/server validation.

Work is isolated on codex/a1-a2-local-preview-20261129 in the reviewed release worktree, not the other chat's unchanged shared checkout. Meaningful RED cases reproduced date/prefix/city/alias gaps before the three production-file changes; a later RED case reproduced stale hidden Other payload text before its normalization correction. Fixture-only label/router corrections were separated from product defects. Runtime9c1c24e52ba41d59e914d32aace92add3fe490c6 passes891 frontend tests/133 files, lint, TypeScript/Vite,316 prerenders and153 sitemap URLs. One exact-head custom reviewer returned CLEAN after49 focused tests. API/deploy/catalog/policy bytes match livefcff71f, so prior257 backend/operations tests are reused, not rerun.

Read-only local preview on the existing authorized127.0.0.1:4173 origin serves this exact build and rejects API writes. Only the identified task-owned old preview process was replaced. Browser checks at1460px and390px verify65 city choices plus Other, selection/revealed fields, synthetic503 recovery preserving drafts, evidence labels/unchanged compact card density, no horizontal overflow and healthy existing Maps. Cleared synthetic form values and temporary viewport overrides; kept the two requested preview tabs/build/server available. No new key restriction, live form, real email, affiliate click, indexing, push, deployment or VPS setting change. Temporary config/dependency symlinks and the generated internal CSV are removed after their purpose. Production remainsfcff71f and its mail/indexing holds remain intact. Local rollback baseline is589188f, preserving later unrelated edits; ask Ali to approve the local preview before deployment.

## 2026-11-29T17:00:01+01:00 - Correct A1 from fallback-only to directory last checked year

Ali clarified:2026 is the last checked year, not merely the fallback. The prior interpretation was too narrow. Separate the owner-confirmed directory review year from historical source dates: explicit DIRECTORY_LAST_CHECKED_YEAR='2026' drives Last checked:2026 on all existing confirmed cards, while stored last_scanned/source/status/evidence values remain untouched. Unconfirmed cards retain booking-time confirmation without a last-checked claim. The year is fixed until another review is confirmed, never read from the calendar. Remove the now-unused source-date formatter rather than maintaining two competing display policies. A2 is unchanged.

Seven intended card assertions reproduced the old label/year behavior before the two-file production correction. Parameterized cases cover old2025/recent2026/empty/invalid/future source dates and assert the listing data is unchanged. Removed obsolete formatter tests in favor of this card contract and explicit review-year metadata. Runtime550e3b93c662a156685b33fcc8b67765de1f4299 passes887 frontend cases/133 files, lint, TypeScript/Vite,316 prerenders and153 sitemap URLs. One focused exact-head custom review is CLEAN after31 cases. Reuse unchanged A2/API/deployment/notification evidence, not a duplicate broad review or new real-email proof.

Refreshed the existing read-only local4173 preview without restarting unrelated services. Ten displayed confirmed Leipzig cards all show Last checked:2026; old Evidence checked labels are absent. Browser checks at1460px and390px confirm no horizontal overflow and healthy existing Maps; temporary viewport overrides are cleared and the local tab is retained for Ali's approval. Cleanup removes only task-created config/dependency symlinks and the generated internal CSV after use; the build/server remains intentionally available. No catalog source dates, evidence labels/statuses, real records, live settings, key restrictions, mail or indexing changed. No push/deployment. Local rollback isc3500ed, preserving A2; live remainsfcff71f with existing holds. This entry supersedes the fallback-only policy in the16:52 decision, not the independently verified city-form work.

## 2026-11-29T17:19:59+01:00 - Approved A1/A2 live rollout with notification holds preserved

Ali approved the corrected local preview and explicitly authorized A1/A2 deployment with public emails held, confirmations and IndexNow disabled. Clarified that these are site-generated administrator notifications from visitor submissions and confirmation buttons, not personal/Awin mail. The directory review year is fixed2026 on confirmed cards; A2 exposes the active catalog's65 cities plus Other. Source dates/evidence/statuses and all backend/deployment/policy bytes remain unchanged. Reuse the CLEAN exact-runtime reviews of9c1c24e and550e3b9;9461ffd only adds the reviewed local handoff documentation to those bytes, so no redundant independent review.

Read-only preflight verifiedfcff71f source/main/success identity, healthy API, native Nginx syntax, private0600 controls/storage, exact required policy-file order and effective public0/confirmationfalse. Paused the normal deploy watcher, preservedfcff71f/release-67bvnws_ rollback identity and created/verified a root-only canonical SQLite online backup without stopping the API or exposing payloads. The private root0700 rollout directory is /var/backups/esv/a1-a2-release-9461ffd-20261129; backup/log/manifests are0600. Retain the earlier legacy/config backup. This is on-VPS recovery evidence, not off-host DR.

Pushed exact9461ffdd295113f5ae913484a31b7ca502a4174f and ran the existing deployment script as englishspeaking with site-only Node22.23.4, concurrency2 and explicit ESV_SUBMIT_INDEXNOW=0. API stayed available through the frontend build; only the normal post-publication restart occurred. VPS pipeline:887 frontend tests/133 files, lint, TypeScript/Vite,316 prerenders/153 sitemap URLs,176 API plus81 deployment/maintenance tests. Successful publication is release-7cb2ap4a, UUIDb49a12afc6bc4a2bb08634a71bbaf7da. VPS source, remote main and success marker match9461ffd.

Live verification proves homepage/API200, private/source/JSONL/SQLite paths404, matching public UUID, native Nginx syntax,0600 private storage and unchanged mandatory root-only hold policies after restart. Desktop1460px/mobile390px browser checks confirm consistent Last checked:2026, no old date labels or horizontal overflow, healthy Maps, all65 city choices plus Other, Leipzig selection and conditional Other input. No real forms, confirmation events, affiliate clicks, email or indexing requests were generated. Effective API public budget remains0 and confirmationsfalse; retry timer remains disabled/inactive and canonical status counts/email attempts are zero. Elapsed quiet-window time does not grant delivery approval. Restored normal deploy polling only after final main/source/success agreement, preserving all delivery holds.

Rollback isfcff71f with static release-67bvnws_, while retaining all newly accepted SQLite/JSONL records, budgets, public-root isolation and notification controls. Do not roll private data back or reactivate retries on a UI rollback. Record this documentation handoff locally without pushing it, avoiding an unintended documentation-only redeploy. A1/A2 are deployed with bounded live smoke evidence, not a whole-site accessibility/security or real-mail-delivery certification. A3/L work and delivery activation remain separate.

## 2026-11-29T17:48:09+01:00 - A3 compact card hierarchy, local only

Ali requested A3 without larger cards and with local review before deployment. Put practice identity first, service scope/evidence next, contact actions next and contribution/check/report controls last. Keep source semantics, full evidence, strict emergency matching, touch targets and the fixed2026 last-checked policy. Use a named card container for owner-link width instead of a viewport breakpoint: city grids remain narrow on wide screens. Allow evidence to flow below the source badge so long official wording does not create a permanently narrow paragraph. No evidence truncation or data/status changes.

Test-first implementation is isolated from the shared original checkout. Runtime a251c09e0abdcabf8fc37208d5e3bb88ee6f13df passes898 frontend cases/134 files, lint, TypeScript/Vite,316 prerenders and153 sitemap URLs. Custom reviewer returned CLEAN for d6da487 after39 focused cases. A later city-grid long-evidence height regression was reproduced, covered by a failing test and fixed by a small self-reviewed flow-layout delta; do not represent that delta as independently reviewed. Unchanged backend/deployment bytes reuse prior257 cases.

Browser comparison covers88 card/viewport pairs across360/390/768/1440px, including long/unconfirmed names, absent contact, mobile service, emergency and long official evidence. Widths are unchanged; every measured card is6.15625-79.875px shorter, without horizontal overflow. Source tooltip/Escape/Tab flow,44px principal actions, mobile wrapping, visible focus and healthy Maps verified. Local503 failure recovery preserves evidence and generates no real submission. Keep the read-only4173 build/server and requested local tab for review; clear viewport overrides and remove task-created dependency/config symlinks plus generated internal CSV. No push/deployment, real mail, external contact/affiliate clicks or indexing requests. Live remains9461ffd with all notification and IndexNow holds unchanged. Local rollback baseline8a9e55a; preserve the other chat's checkout. This closes A3 implementation locally only, not L1-L4 or whole-site accessibility.

## 2026-11-29T18:02:13+01:00 - Approved A3 rollout with all delivery holds retained

Ali approved the exact local A3 preview and authorized live deployment, explicitly retaining public email hold, disabled confirmation notifications and IndexNow off. Freeze0881ad5894d3632fddd6c84da639a2b1e388bef7 contains the approved A3 runtime plus audit notes, with no later implementation change. Reuse prior bounded reviewer/self-review evidence rather than duplicate an unchanged review. Preserve the other chat's original checkout.

Preflight matched9461ffd source/main/success and release-7cb2ap4a, native Nginx syntax/public-root validation and mandatory non-optional policy order. Pause the normal deploy timer, verify no active deploy/retry worker, create a root0700 private rollout directory /var/backups/esv/a3-release-0881ad5-20261129 and verify a0600 canonical SQLite online backup/integrity before publication. Existing legacy data/config backups remain untouched. Counts empty and email attempts0 before rollout; this is private on-VPS recovery, not off-host DR.

Push exact0881ad5 to main and run the existing deployment script as englishspeaking with site-only Node22.23.4, concurrency2 and ESV_SUBMIT_INDEXNOW=0. VPS checks passed898 frontend tests/134 files, lint, TypeScript/Vite,316 prerenders,153 sitemap URLs,176 API and81 deployment/maintenance tests. Atomic publication is release-e3gyvqkc with public identityb60d720b9fc54e85a81f175edc235638. Source, origin/main and success marker match0881ad5. No Nginx, API, catalog, key restriction or delivery policy change; normal API restart occurred only after successful static publication.

Live HTTP gates passed for homepage/API/sitemap/city200 and private/source/JSONL/SQLite HEAD404. Nginx/public-root validation, private0600 storage and SQLite integrity remain good. Restarted API master/workers all retain MAX_PUBLIC_EMAILS_PER_HOUR=0 and CONFIRMATION_EMAILS_ENABLED=false; required root0600 environment files stay ordered/non-optional with no UnsetEnvironment. Retry timer stays disabled/inactive and service inactive. IndexNow explicitly skipped. Empty canonical status counts and zero email attempts verified after restart. Restore the normal deployment watcher only after final source/main/marker/public identity agreement. Delivery remains held until separate approval.

Browser smoke verification covers30 homepage cards at1440/390/360px and26 city-grid cards at768/390px, including long official evidence, with new hierarchy, retained2026 metadata and no horizontal overflow. Source tooltip, Escape dismissal and Tab-to-call verified; principal city actions remain at least44px. Desktop Maps healthy; compact List intentionally does not boot Maps. Clear temporary viewport overrides and retain the live card tab. No proof files, real forms, confirmation submissions, calls, external/affiliate clicks or indexing requests. Rollback is9461ffd plus retained release-7cb2ap4a, preserving all new private records and notification policies. Keep this docs-only follow-up local to avoid an unintended second deployment. A3 is deployed with bounded smoke evidence, not a whole-site certification or mail-delivery test.



## 2026-11-29T19:34:19+01:00 Approved homepage and cost guide in the local app

Implement the approved directory and editorial layouts on branch `codex/approved-design-20261129` from reviewed release `8c71ca3`. Use the existing listing data and Google Maps camera. A record without a recorded English-evidence type displays “English support unconfirmed”. The cost guide retains its URL, full article and official sources. The Leipzig identity and emergency-availability findings remain with the system audit.

Ali authorized switching the read-only preview at `http://127.0.0.1:4173/` once the local checks pass. Serve the new build on loopback and keep the preview API disabled. To roll back locally, stop the listener after checking its process identity and restart `/private/tmp/vet-release-prep-qBNd63/preview.mjs` with Node. That helper serves the retained build from `esv-reviewed-release-20261129`.

## 2026-11-29T19:45:45+01:00 Guides in the redesigned header

Ali chose the full guides index at `/blog` for the local header. The veterinary cost guide stays in that collection at `/blog/vet-costs-germany`.

## 2026-11-29T19:52:07+01:00 Local medication fee correction and Taucha listing withdrawal

Ali approved local implementation of F1 and F28. The medication guide distinguishes veterinary service fees from medicine charges. Withhold the unsupported Taucha listing at the public catalog source and from the prototypes' shared dataset. The clinic identity, address, phone and 24-hour service require dated clinic or chamber evidence before reinstatement. This also retires the district page whose sole listing was the disputed record. The audit's historical evidence preserves the original record.

Local rollback is limited to the affected guide wording and catalog or prototype entry. Rebuild and check both filter URLs after a correction. Reinstate contact actions only after verifying the four listing details. Production release change remains **unverified**.

## 2026-11-29T19:55:51+01:00 Full Guides index in the local design

Use the shared masthead and editorial typography at `/blog`. Put the topic index beside the catalogue on desktop and above it on compact screens. Keep all article URLs, topic anchors, featured selections, sponsorship disclosure and search metadata. The photo uses the existing responsive WebP assets.

## 2026-11-29T20:09:26+01:00 Shared reading layout for all catalogue articles

Use the cost guide’s reading column, masthead and resource column for every article in the Guides catalogue, including the directory coverage report. Reuse each article’s section anchors and link to sources where the article collects them. Keep the directory topic and full catalogue available from the resource column. Use pet-friendly apartments as the local review example at 390 and 1440 px.

## 2026-11-29T20:19:37+01:00 Emergency availability used by directory filters

Use explicit treatment wording to grant the 24-hour clinic badge. Preserve the historical standalone 24/7 catalog code and ordinary call-ahead instructions. Limited treatment or emergency house calls can support the broader care summary. Referral, advice, closure and routine-hours wording alone grants neither classification. This changes how recorded notes are interpreted and leaves the catalog records intact. To roll back locally, restore the previous shared classifier and corresponding tests in an isolated build and verify both directory routes before switching the preview.

## 2026-11-29T20:24:26+01:00 Reading styles inside directory guides

Use the cost guide’s forest text and pale sage surfaces for informational panels and comparisons. Reserve warm caution and red urgent panels for labelled warnings. Article paragraphs use a common reading measure, line height and visible separation. Editors can split a paragraph at a change of subject while preserving the original words, links and structured data. Inline references stay underlined, and the standalone country reference links have 44 px targets.

The rules belong to the shared article stylesheet and the existing guide components. The previous local design is at `6087f62`. To roll back this change, revert its commit, rebuild the local preview and recheck the two viewport widths.

## 2026-11-29T21:37:24+01:00 Related reading in guide articles

Use a single labelled list for the recommendations at the end of an article. Each row links its existing title and summary as one target with a sage hover and visible keyboard focus. Preserve topic-based selection, link order and destinations. The Quality Promise page uses this component as well. To revert the local presentation, revert this commit and rebuild the preview.

## 2026-11-29T22:03:03+01:00 Shared visual patterns for guide authors

Use one editorial palette and semantic reading patterns for every blog and guide. Source links, checklist entries and FAQs have a flat reading layout. Warnings, comparisons, urgent actions and advertising disclosures keep distinct roles. The existing quality workflow opens the catalogue and its articles at 390 and 1440 px after building. The authoring instructions live in `web-app/src/content/GUIDE-AUTHORING.md`.

The local preview includes the separately updated medication shipping copy and private form handling. Roll back the design by reverting this design commit and rebuilding the local preview. The previous design commit is `3daae33`.

## 2026-11-30T02:31:34+01:00 Local directory recovery and release candidate

Use a plain HTML city index generated from the same city links as the national directory. When the entry script or route fails with saved filters, explain the failure and link to the native index. Keep the catalog and client-side filtering as their existing sources of truth. The report dialog explicitly cycles keyboard focus, and the contact success region takes its accessible name from its visible heading.

Use the approved design as the integration base for Gunicorn 26.0.0, the restricted confirmation importer, the guarded release documentation and the remaining visitor fixes. Stable asset URLs revalidate. Only fingerprinted Vite JS and CSS receive the one-year immutable policy. The tested implementation is `75464e7a071b075143eb68b710df69952511aff2`. The previous local build is retained for rollback. Record the distinct local, provider and production evidence before a separate release decision. [Candidate handoff](docs/LOCAL_RELEASE_CANDIDATE.md)

## 2026-11-30T02:53:55+01:00 Production retention and deployment controls

Use the daily site-specific expiry timer, protected decisions journal, bounded submission backups and paired release recovery for deployed source `319aeda23121dde895c9e5c9fec01463162731a5`. The operator receipt records mailbox routing, host backup cadence, exact serving and rollback identities, test results and the notification holds. [Production audit entry](docs/AUDIT_BACKLOG.md)

## 2026-11-30T03:17:19+01:00 Mobile first paint

Prerendered pages give their styles and fonts network priority over interactive modules. Vite groups shared layout and directory code and emits one stylesheet. Maps and individual guides continue to load on demand. Compact, self-hosted Inter and Work Sans faces cover common text, including German practice names. The original licensed files supply the remaining glyphs. The optional font generator runs offline and the checked-in assets keep the production build independent of Python font tooling.

The rollback baseline is the deployed pair at source `319aeda23121dde895c9e5c9fec01463162731a5`. Revert this mobile change and rebuild, or use the paired release recovery procedure. Preserve current submissions.

## 2026-11-30T03:36:27+01:00 Publish the approved mobile performance update

Ali approved publication of `c9bb393`. GitHub quality checks, the VPS pipeline and the live browser checks passed. The public frontend and API share the new release ID, and the watcher is active. The mobile measurements and compatible rollback pair are recorded in [the audit ledger](docs/AUDIT_BACKLOG.md).

## 2026-11-30T15:32:08+01:00 City data and mobile first paint

City and district pages share one city catalogue slice, nearby links and summary using the same verification and distance functions as the national directory. The homepage emits one text run before and after React mounts. Its stylesheet precedes the saved-filter bootstrap in the static document. The quality-page photograph uses the existing bottom-aligned crop. Its three WebP files were encoded from `cat-hero.png` with a 1024 by 539 crop at (0, 485), resized to 480, 768 and 1024 pixels wide, using cwebp quality 49, method 6 and sharp YUV conversion.

The baseline is the missing-pet guide release `d3090ad`. The frontend can be restored by reverting this follow-up and rebuilding from the existing lockfile. No database migration or service configuration is involved.

## 2026-11-30T23:28:25+01:00 Resource hints on the directory homepage and national emergency guide

The two static entry pages let their stylesheet discover fonts and their module entry discover JavaScript dependencies. In paired cold-load trials, speculative downloads competed with the first viewport even with low-priority module hints. The tested change removes hints only after the two routes have been rendered. Styles, font files, the application entry, saved-filter protection and link targets keep their existing load paths. Other routes keep their existing preload policy.

The deployment baseline is `cde3ed7`. Reverting the prerender change and rebuilding both snapshots restores their earlier hints. This change requires no service configuration or data migration.

## 2026-12-01T00:09:48+01:00 First-paint resource order for the six HTTP/1.1 outliers

The Stuttgart, Leipzig and Cologne city snapshots discover site CSS first and preload Inter for the directory heading. The vet costs, cat food and pet insurance guides do the same with Work Sans for the lead paragraph. The other face remains available through the existing CSS. Both groups retain their JavaScript module hints. A live Lighthouse trace for Cologne put the shared React bundle at the end of the slow simulated paint path. In the faster trace for the same route, the font completed that path. Changing only stylesheet order produced inconsistent results in a public-asset replay. Moving the stylesheet and preloading only the font needed by the largest text provided a consistent improvement in the focused comparison.

On a returning visitor's first paint, the shared saved HTML previously displayed a consent prompt even after that visitor had chosen. Only the prerendered copy of the panel now carries a marker. A stored accepted or declined choice hides that copy before the body paints. New visitors and visitors with unavailable storage retain the prompt. React still owns the live settings panel and all consent updates.

The release baseline is `4b369f5`. Reverting this change and rebuilding restores both prior behaviors. This is a local frontend change with no service or data migration.

## 2026-12-16T12:53:21+01:00 Correct two legacy city assignments

The directory now places `Frankfurt-80` in Heidelberg and `Stuttgart-144` in Reutlingen. The published practice addresses agree with the existing pin coordinates. Keep the legacy IDs as stable identifiers for existing reports. Use the complete Heidelberg address and the practice's contact page for bookings. Reutlingen has its own city route and no district entry for the city name. [Heidelberg practice contact](https://kleintierpraxis-martin.de/kontakt.html) · [AniCura Reutlingen contact](https://www.anicura.de/standorte/kleintierzentrum-reutlingen/)

The baseline is `7a3345b`. The two records retain their existing English evidence and phone numbers. Revert this commit and rebuild the directory if needed. No database or service configuration changes are required.

## 2026-12-16T17:16:47+01:00 List the Chemnitz specialist with a named English booking option

The directory uses the Directory research label for VET Chemnitz. Doreen Meyer lists fluent English on her professional profile and appears on the practice team site. The practice takes specialist appointments and directs routine care to general practices. The booking note reflects both facts. [Language profile](https://www.xing.com/profile/Doreen_Meyer28) · [Practice team](https://www.vet-chemnitz.de/doreen-meyer/) · [Services and booking](https://www.vet-chemnitz.de/)

The coordinates identify the clinic at Röhrsdorfer Allee 31 using [Mapcarta](https://mapcarta.com/de/W101842757) and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The [mapped building](https://www.openstreetmap.org/way/101842757) matches the [practice address](https://www.vet-chemnitz.de/kontakt/). The four phone leads remain research entries.


## 2026-12-17T00:11:09+01:00 Add three practices with public English-language evidence

Kaßberg adds a routine-care option in Chemnitz alongside the existing specialist. An older dog-owner review reports that the vet spoke English. The booking note asks owners to request an English appointment. Lichtenau and Alt Tucheband use current Petla evidence and their own municipalities. Clinic and municipal contacts support the published addresses and phone numbers. [Kaßberg review](https://maps.app.goo.gl/M5bVrXbabhRby9cBA) · [Lichtenau language profile](https://petla.app/tierarzt-finden/lichtenau/evidensia-ivc-vet-tiergesundheitszentrum) · [Alt Tucheband language profile](https://petla.app/tierarzt-finden/alt-tucheband/tieraerztliche-gemeinschaftspraxis-alt-tucheband)

Kaßberg uses the position of its named Google Maps place. Lichtenau uses the matching veterinary point from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Alt Tucheband uses the position on the municipal practice record. The production baseline is 2ea78cf. A revert and rebuild restore the earlier directory. [Lichtenau map record](https://www.openstreetmap.org/node/12850494701) · [Municipal practice record](https://www.amt-golzow.de/verzeichnis/visitenkarte/56378/tieraerztliche-gemeinschaftspraxis)

## 2026-12-20T22:51:50+01:00 Apply the guide editorial standard to the directory

Lead with what the reader can do. Keep city and district copy grounded in public listings, name the source of English support and use the clinic’s own arrival instructions for emergencies. An empty district points to the wider city directory. Suggested practices still enter the existing review process.

This copy pass keeps listing records, map coordinates, filter settings and indexing rules in place. The approved production baseline is `d36e5a4`. Reverting the copy commit and rebuilding restores the previous wording.

## 2026-12-26T14:12:58+01:00 Credit the directory creator on the About page

The About page credits Ali Emre Ozen and links to the interactive portfolio example showing how practice listings are organised and verified. Keep the link in the About page body, using the existing section navigation. The directory data, funding links and booking flow stay unchanged.

The release baseline is 91f35b0. Revert this commit and rebuild through the normal deployment process to restore the previous About page.

## 2027-01-01T16:07:31+01:00 Directory filters and visit locations in the local Kelkheim build

The directory, city and district search inputs keep keystrokes as the router catches up. The URL is the source of truth for saved filters and history. Apply incompatible evidence and verification rules in patchDirectoryParams, including edits made before React mounts. Compare full distances before applying any radius or choosing and ordering nearby practices. Round only for display.

A dated home_visit_source records that a practice offers house calls. Only home_visits_only removes a visit location from an otherwise mappable listing. The four felmo mobile listings for Berlin, Hamburg, Munich and Stuttgart follow the existing Frankfurt service-area treatment. The provider's clinic list at https://felmo.de/tierarztpraxis did not match those four street addresses. Kiezfidel offers appointments at its practice and at home, so its public address and pin remain. English evidence and practice IDs are unchanged.

The guide checklist belongs in web-app/src/content/GUIDE-AUTHORING.md. The changes are local to the Kelkheim checkout based on ac99385. Keep the existing branch and build available for Ali's review. No deployment, import or indexing request is part of this work.

## 2027-01-01T17:47:14+01:00 Resolve old district and practice links in Kelkheim

The former Frankfurt Sachsenhausen-Nord district now points to Sachsenhausen and Hamburg’s dotted St. Pauli slug points to St. Pauli. Both redirects preserve the query string. The withheld Frankfurt practice has no confirmed successor. Both known spellings receive the site’s 404 page. The city route plugin reads explicit directory 404 paths from the Nginx configuration at build time so the browser cannot turn a retired practice name into a district after loading.

Local baseline `34e6f9d`. No listing, publication hold or sitemap changes. A future release needs both the client build and a separately validated Nginx site change. Preserve the active site configuration and prior release together for rollback. No live change is authorized by this decision.

## 2027-01-01T19:07:37+01:00 First visits and appointments in Frankfurt

The optional `booking` field belongs to the active practice ID in `web-app/src/data/vets.json`. Store the source, check date and first-visit guidance separately from English evidence. The shared card uses the same information for the directory, city and district. Only clinic calendars count towards online clinic booking. Label requests, home visits and registration separately. Keep the emergency number ahead of registration. A booking form cannot establish current intake, availability or the language of the next appointment.

Local Kelkheim preview based on `6064ee9`. The 14 active records retain their IDs, coordinates, aliases and emergency status. The current Schlosserstraße 21 team is identified by its [practice imprint](https://www.tierarzt-ffm.de/impressum). The [Leerbachstraße imprint](http://www.kleintierpraxis-frankfurt.de/impressum.htm) gives the spelling Moundrianakis. The latter site uses HTTP and is only a reference for telephone booking. Publication remains pending.
