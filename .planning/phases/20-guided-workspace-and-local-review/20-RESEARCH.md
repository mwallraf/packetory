# Phase 20 Research

- Phase 19 proved upstream parsing, lazy asset delivery and the NTC selection flow. Reuse lib/textfsm client and catalog; create one client per workspace and dispose on unmount. Reuse app/tools/diff for shell and input/result layout and lib/hooks/useCopyToClipboard.ts for clipboard behavior after confirming its failure contract.
- The Phase 19 baseline is 714 ms cold and 17 ms warm on desktop loopback. Compare cold and repeat parses in a clean production browser context at desktop and mobile viewport sizes. Record environment, runtime bytes and a throttled scenario separately from local measurements.
- Snippets need placement rules for Value declarations and state rules. Define deterministic transforms with selection ranges, preserve input if the editor lacks a safe insertion position, and test undo behavior in the real browser.
- Use an explicitly enabled local trial route patterned after app/tools/textfsm-smoke. Keep it out of indexed discovery and deployment workflows while the keep-or-skip decision is open.
