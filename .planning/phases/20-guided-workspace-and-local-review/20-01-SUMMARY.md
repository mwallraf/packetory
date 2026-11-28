---
phase: 20
plan: "01"
status: complete
requirements-completed: [FSM-04, FSM-05]
---

# Local workspace and parse flow

Commit d8e7eca adds the explicitly enabled /tools/textfsm route, editable CLI output and template, a working example, the responsive results table and clipboard JSON. A workspace-scoped shortcut runs parsing. Draft edits clear previous results, cancel active work and invalidate stale completions. Feedback distinguishes no matches, template errors, timeouts, cancellation and other failures.

The initial Chromium production test verified the example, full clipboard JSON, stale result invalidation, Ctrl+Enter, zero rows and invalid template feedback.
