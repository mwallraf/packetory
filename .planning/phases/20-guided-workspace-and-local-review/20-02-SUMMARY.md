---
phase: 20
plan: "02"
status: complete
requirements-completed: [FSM-03, FSM-06]
---

# Template picker, snippets and local review

The catalog picker loads on demand and fetches one selected template. Selection retains the CLI output and prompts before replacing a different template. The editor keeps field, match and record snippets in a single menu and supports immediate undo by button or keyboard. The initial example is available before a template is selected.

The production browser flow checks keyboard selection, focus, placeholder selection, undo and draft protection. Responsive review and cold-start measurements are documented in 20-LOCAL-REVIEW.md.
