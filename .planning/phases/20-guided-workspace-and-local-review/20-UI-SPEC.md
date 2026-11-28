---
phase: 20
status: ready
---

# Guided TextFSM workspace UI contract

## Layout and visual system

Reuse Packetory's Text Diff shell, shared page width, typography, spacing, Button styles, focus rings, and light/dark tokens. Put the CLI output first. On wider screens, show CLI output and an open template editor side by side, with full-width results below. Stack in reading order on narrow screens. When an NTC template has just been selected, collapse the template editor and show its label with an Edit template disclosure. Keep it open while editing. Use monospace in editors and result values. Use a labelled horizontal scrolling region for wide tables and retain document width at 320 px.

## Controls and copy

- The empty workspace has a short instruction, CLI output editor, Browse templates, Write your own and a single Start from an example link.
- The picker opens on demand with a labelled search field, readable platform and command labels, and loading, error, no-match and retry states. Restore focus to the trigger when dismissed. Provide keyboard selection and Escape.
- In the open editor, one Insert snippet menu contains Start from an example, Add a field, Add a match rule and Add a record rule. Put brief syntax hints in the menu. Place snippets where they are structurally valid, select the editable placeholder, and support undo. A full example or another template can replace nonempty affected fields only after confirmation. Cancel preserves text, selection and focus.
- Parse is the primary action. Support Ctrl/Command+Enter within the workspace and expose the shortcut in its accessible description. During a run show a working status and a Cancel action.
- Results show a row count, readable column headers and Copy JSON. A valid zero-row result suggests checking that the template matches the device command and expected header. A template error shows upstream detail and line number when available. Separate timeout, input limit and runtime failure with a practical recovery action.

## Interaction and accessibility

Use labels for editors and dialogs, native table headers, polite announcements for status, and visible focus. Maintain predictable focus after picker selection, cancel, snippet insertion and result updates. Never render templates, errors or values as HTML. Changes to either source input invalidate prior copyable results. Keep CLI input and template source in memory only. Use the existing Clipboard hook and show success or failure adjacent to the action.
