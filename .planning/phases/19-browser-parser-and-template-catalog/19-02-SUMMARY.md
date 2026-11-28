---
phase: 19
plan: "02"
status: complete
requirements-completed: [FSM-02]
---

# NTC Catalog Summary

The pinned NTC v9.4.0 catalog provides 978 individually editable templates. The fetch path loads the manifest on first use and loads only the selected template after that. Search uses readable platform and command labels with upstream aliases as plain text.

The generator uses Python's standard CSV library. It expands index rows that reference separate files and merges alternate patterns for the same template. Regenerating from the verified wheel reproduced all emitted files byte for byte.

Production Chromium found Cisco IOS show ip interface brief, downloaded one template, matched all seven upstream fixture rows, then reparsed after an editor change. The smoke route is gated by TEXTFSM_SMOKE and is absent from tool discovery.
