---
phase: "20"
slug: guided-workspace-and-local-review
status: verified
threats_open: 0
asvs_level: 1
created: "2026-11-28"
---

# Phase 20 security verification

| Threat | Verified control | Status |
| --- | --- | --- |
| T-20-01 | CLI output and custom templates are held in component and worker memory. The worker uses a data-only API, and the workspace has no input persistence or upload path. | Closed |
| T-20-02 | React renders text and errors as text nodes. Edits invalidate results and discard older workers' completions. Clipboard writes require the Copy JSON action. | Closed |
| T-20-03 | The picker aborts stale selections and confirms replacement. It retains CLI output when choosing a template. The browser suite verifies rejecting and accepting a replacement. | Closed |
| T-20-04 | The discovery change intentionally added public navigation and indexing on the release branch at the user's request. Vercel Preview retains its existing access protection. Production publication is governed by the release PR. | Closed |

Checked against the final workspace with worker warm-up and opt-in live parsing. Verified the planned control points in the implementation and reviewed the associated local and Preview evidence. No accepted high-severity risks.
