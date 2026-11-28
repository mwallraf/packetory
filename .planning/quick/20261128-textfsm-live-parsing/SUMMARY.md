# Opt-in TextFSM live parsing complete

Commit c2e5604 adds a default-off, page-local switch and a 350 ms pause before automatic parsing. Manual parsing stays available. The worker starts on nonempty input or example/template load and keeps warming when a queued parse is cancelled.

Nine focused unit tests and nine production Chromium tests passed, including the opt-in, opt-out, manual retry and reload flows. Typecheck passed. Lint reported the existing MAC vendor warning.
