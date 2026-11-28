---
phase: "19"
slug: browser-parser-and-template-catalog
status: verified
threats_open: 0
asvs_level: 1
created: "2026-11-28"
---

# Phase 19 security verification

The browser UI sends text and templates to the local module worker. Only versioned runtime and catalog assets cross the HTTP boundary.

| Threat | Verified control | Status |
| --- | --- | --- |
| T-19-01 | Input limits on both sides of the worker boundary, separately timed startup and parse, worker termination, result-size checks and a capped table preview. Chromium and fake timers verify timeout and recovery. | Closed |
| T-19-02 | A constant Python bridge passes user strings as arguments to upstream TextFSM. The worker fetches fixed assets on the same origin. Chromium verifies requests have no input payload. | Closed |
| T-19-03 | Runtime preparation verifies SHA-256 digests and checks in the extracted assets. | Closed |
| T-19-04 | Catalog validates manifest IDs, requires membership and builds fetches under the fixed versioned prefix. Unit coverage rejects an invalid path. | Closed |
| T-19-05 | The generator verifies the wheel digest and manifest references. Phase 19 reproduced all emitted files byte for byte. | Closed |

The worker deadline limits how long parsing runs. The result-size limit applies after TextFSM creates its rows, and the worker has no independent hard heap quota. These are local resource constraints. No accepted high-severity risks.
