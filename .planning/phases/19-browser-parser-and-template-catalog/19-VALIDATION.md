---
phase: 19
slug: browser-parser-and-template-catalog
status: complete
nyquist_compliant: true
wave_0_complete: true
---

# Phase 19 Validation Strategy

| Task | Requirement | Evidence |
| --- | --- | --- |
| 19-01-1 | FSM-01 | Production Chromium test uses real Python/Wasm and upstream-compatible fixture results |
| 19-01-2 | FSM-01 | Unit and production worker tests cover timeout, cancellation, successful retry, structured errors and fresh state |
| 19-02-1 | FSM-02 | Generator validates the pinned index and all referenced templates, licenses and reproducibility |
| 19-02-2 | FSM-01, FSM-02 | Production Chromium test finds a readable NTC entry, loads only the selected template and parses its upstream CLI fixture |

Run focused Vitest tests for changes and the production Playwright test after each wave. Run typecheck, lint and the full unit suite before phase completion. The browser suite records cold and warm durations and verifies that no request contains pasted input or template data. Phase 20 evaluates mobile and desktop usability.
