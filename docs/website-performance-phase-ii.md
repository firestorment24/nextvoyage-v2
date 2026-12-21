# Website performance optimization — Phase II
December 21, 2026 • Internal review only. Production and Wave Season publication remain on hold.

## Measurement contract
| Event | Meaning | Parameters beyond sanitized public page and campaign |
| --- | --- | --- |
| page_view | Consented visit to allowlisted public route | none |
| inquiry_start | Link to inquiry clicked; not a submission | none |
| consultation_click | Discovery-call booking link clicked; not a booked appointment | none |
| generate_lead | Successful inquiry API response followed by return to a public route within 30 minutes, with consent | none |
| event_filter | Event Ledger category selected | event_category |
| event_inquiry | Public curated event inquiry clicked | event_category, event_title, event_edition |
| event_source | Official event source link clicked | event_category, event_title, event_edition |
| collection_select | Public collection CTA clicked | collection_name |

An event/collection inquiry may also count as inquiry_start: do not sum these as separate leads. Multiple clicks are possible; use event counts for interaction volume and users/sessions for denominators. Confirmed inquiry measurement undercounts successful submissions without a consented return; never present it as total inquiries. Reconcile privately with aggregate operational inquiry and confirmed booking counts; no client names, reference IDs or form data. Consultations completed and sales are operational totals, not GA click counts.

## Campaign attribution
Use exactly lowercase allowlisted UTM triples, e.g.
https://nexvoyagecollective.com/events?utm_source=facebook&utm_medium=organic_social&utm_campaign=event_ledger
https://nexvoyagecollective.com/collections?utm_source=substack&utm_medium=newsletter&utm_campaign=travel_collections
Allowed sources/medium pairs: facebook, instagram, linkedin / organic_social; substack / newsletter; email / email; google / organic; partner / referral.
Campaigns: brand, event_ledger, travel_collections, editorial, seasonal. No individual names, dates of travel, emails, click IDs, utm_term or free-text content. Unknown or duplicate triples ignored. Latest valid consented triple retained within tab, reported as custom nv_source, nv_medium, nv_campaign; not a replacement for GA's native channel attribution. Unattributed is not proof of direct traffic. Examples are internal only, not authorization to publish links.

## Privacy and activation
Basic consent, production-host allowlist, only /, /collections, /events, /holidays, /services, advertising signals off. Existing denials honored; prior allow requires renewed consent for expanded measurement. No analytics vendor requests made by this code on inquiry/private pages; no preview GA data. No search terms, raw query strings, raw link targets, user identifiers or form details sent in configured events. A tab-local timestamp represents a successful inquiry, usable for 30 minutes, consumed once, cleared on revocation. No server-side tracking. No changes to existing inquiry API or public marketing content.
Before release: confirm GA4 enhanced measurement (especially form interactions, site search, outbound clicks, history page views) remains disabled; no automatic PII or advertising collection. After approval and deployment, validate real network payloads in a browser and GA4 Realtime/DebugView. Use a separately authorized test inquiry or mock successful API; do not create real lead without approval. Register event-scoped dimensions event_category, event_title, event_edition, collection_name, nv_source, nv_medium, nv_campaign. Mark generate_lead as a key event only after validation; no click events as key events. GA reports are prospective; allow processing time. Do not use ads, paid integrations or external campaign publication.

## Weekly internal executive review (Sunday evening ET)
Reporting windows: last seven complete days vs prior seven, and trailing 30 complete days where available, with date range, time zone, source and freshness. Exclude identifiable test traffic where possible and label early baseline. 
- GA4: users, sessions, page views, engagement, top public landing pages, device mix, approved campaign labels; inquiry_start, consultation_click, generate_lead; interaction counts by event category/title and collection. Lead rate = measured confirmed inquiries / consented sessions; caveat incomplete coverage.
- GSC: web clicks, impressions, CTR, average position; leading queries and pages, mobile vs desktop, indexing and sitemap status, Core Web Vitals where available. No private pages in sitemap; investigate indexing/coverage anomalies. Do not treat GSC clicks as GA sessions. 
- Vercel: latest production status/commit, build and runtime issues if available; live homepage, collections, events, robots and sitemap health; preview separately.
- Commercial: aggregate operational inquiries, booked consultations, and sales only if authorized and available; no client data. Identify top 3 actions, owner, priority, approval needed.
- Missing data: report unavailable, pending, or insufficient sample (never substitute zero); if data connector unavailable request aggregate exports, do not use paid upgrade or access private proposals. Initial Phase I test traffic is not organic baseline.
- Every report is internal; do not deploy changes, change tracking configuration, publish events or campaign assets, or send any marketing communication without the applicable explicit permission. Verified event-only synchronization remains governed by its separate existing authorization.
