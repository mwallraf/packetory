# Opt-in TextFSM live parsing

- Start the existing browser worker after the first nonempty source edit or example load. Reuse that startup for an explicit parse and dispose on navigation.
- Add a default-off Live parsing switch. Debounce valid pairs of inputs, share the manual parse path, and cancel stale work without publishing outdated results.
- Verify default-off, opt-in, opt-out, worker reuse, and rebuild the LAN preview.
