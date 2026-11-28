# TextFSM discovery and Preview

Commits 2a3739b and c91275a register TextFSM in navigation, the home grid and sitemap. The page has production canonical and Open Graph metadata, a worked example and FAQ via ToolAbout. The trial branch now serves the route without an environment flag.

The 1,527 unit tests and nine production Chromium tests passed. A local Chromium check confirmed the home card, menu, About section and header containment at 640, 700, 768, 800 and 1,280 px after the spacing adjustment.

Vercel Preview for c91275a deployed successfully. Browser smoke testing on the hosted URL requires Vercel authentication. Production was outside this change.
