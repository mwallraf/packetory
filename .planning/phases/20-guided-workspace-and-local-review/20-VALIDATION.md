---
phase: 20
status: complete
nyquist_compliant: true
wave_0_complete: true
---

# Phase 20 Validation Strategy

| Task | Requirements | Evidence |
| --- | --- | --- |
| 20-01-1 | FSM-03, FSM-04 | Real production browser runs the example and copies its JSON |
| 20-01-2 | FSM-04, FSM-05 | Unit and browser coverage for keyboard parsing, status, cancellation, stale results and error recovery |
| 20-02-1 | FSM-03 | Browser and unit coverage for lazy picker, replacement protection, insertion placement and undo |
| 20-02-2 | FSM-06 | Production browser and local review at 320 px, mobile and desktop widths, timing evidence and a local launch command |

Run the existing Phase 19 production suite as a regression check. Run full tests, typecheck and lint before recording completion. User acceptance is the decision to keep or drop the trial after seeing it locally.
