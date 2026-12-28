# Phase IV commercial readiness (review only)

This branch is based on the protected Phase III review branch, not the production branch. No campaign content, payment activation, production merge or deployment promotion is authorized by these changes.

## Changes
- Each collection has specific consultation preparation guidance and a distinct search-intent title. Event concepts use the same verified ledger eligibility checks and an admission/transport planning checklist. No new event dates or availability claims.
- Plan page explains the two starting paths. Inquiry preserves required name/email and existing server contract, connects labels with input IDs, improves mobile input sizing and autofill, and starts in preview-safe mode until the real hostname is known.
- Collection grids and detail pages use responsive Next Image; the homepage hero uses preload and viewport sizing. Validate actual rendering and mobile transfer size on the protected deployment; no performance gain is claimed without measurement.
- Homepage canonical, preview robots exclusion and internal route robots exclusion. Robots is indexing guidance, not access control; keep deployment authentication on.
- Footer opt-in analytics and all public route allowlists remain unchanged. No client data, inquiry submissions, internal campaign assets or new tracking events are required for QA.

## Release gates
1. Reconcile current production and protected Phase III heads before release; do not overwrite independently verified Event Ledger corrections.
2. Validate the exact protected deployment on desktop and mobile; inspect the seven collections, eligible event experiences, inquiry prefill and disabled preview submission, links, keyboard labels and focused controls, and image load. Use fictional preferences only and no real booking actions.
3. Verify analytics stays disabled on preview and private/inquiry pages; confirm only public, opted-in production activity after separate release approval.
4. Review complete seven-day GA4 and Search Console reports once available. Record the change in consent presentation as a measurement break; compare periods with consistent consent UX.
5. Obtain explicit approval for Phase III/IV production release; retain all campaign-specific holds and rollback plan. Wave Season content stays restricted to the original approved Phase III review route and never enters this branch.
