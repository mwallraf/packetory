# Packetory

## What This Is

Packetory is a single, fast, no-friction website (packetory.dev) hosting a growing collection of small, free network and infrastructure utilities — currently eight: a UUID generator, IP subnet calculator, DNS lookup, MAC address inspector, hash generator, Cisco config syntax highlighter, password/passphrase generator, and Text Diff. Each tool lives on its own page but shares one consistent landing page and navigation, so switching tools is instant and obvious. It's built for network engineers, sysadmins, DevOps/SRE professionals, and developers who need a quick answer and want to leave the site open as a bookmark.

## Core Value

Zero-effort, instant results: every tool shows a useful output immediately with no login, no required input, and one-click copy — engineers should be able to get their answer and leave in seconds.

## Business Context

- **Customer**: Network/infra engineers and developers looking up quick technical answers — no accounts, no billing in v1
- **Revenue model**: None in v1. Later: public developer API (free tier + paid tiers), then partner links, then restrained fixed-position advertising — in that preferred order
- **Success metric**: Traffic and repeat/bookmarked usage, not lead generation or data collection
- **Strategy notes**: Full brief preserved at `project-brief.md` (repo root) — the source document this PROJECT.md was distilled from

## Current State

**Completed locally:** v1.5 BGP Looking Glass (2026-11-27) adds browser-only RIPEstat route lookups, copyable AS paths, ASN holders, and on-demand registration.

**Completed locally:** v1.4 Text Diff (2026-11-27) adds browser-only text comparison with responsive results, bounded automatic comparison, and optional ignore rules. All tool pages share a content width and a Related tools disclosure.

**Previously shipped:** v1.3 Password Generator & Tool Page Polish (2026-11-12) — `/tools/password` shows a fresh 20-character password on load, with length/sets/symbol-set/look-alike options, batch 1–20, per-row copy and Copy all, Regenerate, keyboard shortcuts, an options-only bookmarkable URL, a Passphrase mode over the lazily loaded EFF long word list, and an entropy-based strength meter with crack-time scenarios. Every tool page is now tool-first: the Worked Example and FAQ live in one shared, closed-by-default "About this tool" area below the tool. Config gained its worked example, FAQ and own icon, and the Subnet result fits a 1366×650 laptop viewport without scrolling.

**Previously shipped:** v1.2 Hash Generator (2026-10-17, PR #16) — `/tools/hash`, text-only by design, plus the Config Syntax Highlighter contributed via PRs #14/#15; v1.1 Production Domain & Landing Page Polish (2026-07-25) — clickable landing cards, live at `https://packetory.dev`; v1.0 MVP (2026-07-25) — UUID Generator, IP Subnet Calculator, DNS Lookup, MAC Address Inspector. Full phase history archived under `.planning/milestones/`.

## Current Milestone: v1.6 TextFSM Parser Trial

**Goal:** Evaluate a clean, browser-only TextFSM workspace on a local trial branch.

**Target features:**
- Search a pinned NTC catalog by platform and command, or edit a custom template.
- Get started with a working example and one menu for field, match, and record snippets.
- Parse explicitly and inspect results in a table with copyable JSON and actionable feedback.
- Review first-run performance and usability locally before deciding whether to keep the trial.

## Milestone History

- v1.5 BGP Looking Glass completed locally on 2026-11-27. See the [roadmap](milestones/v1.5-ROADMAP.md) and [audit](milestones/v1.5-MILESTONE-AUDIT.md).

- v1.4 Text Diff completed on 2026-11-27. See the [archived roadmap](milestones/v1.4-ROADMAP.md) and [requirements](milestones/v1.4-REQUIREMENTS.md).

<details>
<summary>v1.3 Password Generator & Tool Page Polish — planning detail (shipped 2026-11-12)</summary>

**Goal:** Add a clean, complete password/passphrase generator and make every tool page tool-first, with informational content clearly secondary.

**Target features:**
- Password Generator (`/tools/password`): random password on load (20 chars, all sets); Password / Passphrase toggle; length, upper/lower/digits/symbols, editable symbol set, avoid look-alikes; passphrase word count, separator, capitalize, append number; batch 1–20 with copy-all; per-item copy; Regenerate; entropy-based strength meter + crack-time estimate; options (never the password) bookmarkable in the URL; `crypto.getRandomValues` with unbiased sampling; fully local (bundled, lazily loaded wordlist); keyboard shortcuts; worked example + FAQ + JSON-LD
- Config Syntax Highlighter parity: worked example, FAQ + FAQPage JSON-LD, distinct icon
- Subnet Calculator compaction: full generated output fits without scrolling on a 1366×768 laptop viewport
- Tool-page info sections: Worked Example and FAQ moved below the tool into a muted "About this tool" area as collapsible, closed-by-default sections — content stays in the HTML for SEO/JSON-LD

**Key context:** Entropy-based strength (no zxcvbn — too heavy for generated passwords). Generated passwords never enter URLs or analytics. No new heavy dependencies. Phase numbering continues from Phase 10.

</details>

<details>
<summary>v1.2 Hash Generator — planning detail (shipped 2026-10-17)</summary>

**Goal:** Add a fifth tool (sixth after the Config Syntax Highlighter merge), `/tools/hash`, that computes ~10 common hashes of text entirely in the browser — like sha1-online.com, but with Packetory's zero-effort, one-click-copy, keyboard-first UX.

**Target features:**
- All supported algorithms computed at once, live as you type (proposed set, max ~10: MD5, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512, SHA3-256, SHA3-512, RIPEMD-160, CRC32)
- Text input only (file hashing descoped 2026-10-17 — never wanted; see Out of Scope)
- Default result on load, per-hash copy + copy-all, bookmarkable text state
- Registered in `tools/registry.ts` (nav/landing card/sitemap automatic) with per-tool SEO (metadata, worked example, FAQ + JSON-LD)
- Framework-agnostic `lib/hash/` core verified against published test vectors (Vitest) + Playwright e2e

**Key context:** User scoped "as many common as possible, but around 10 max". Web Crypto lacks MD5/RIPEMD-160/SHA-224/SHA-3, so a small zero-dep library is needed. Fully local — no third-party requests.

</details>

<details>
<summary>v1.1 Production Domain & Landing Page Polish — planning detail (shipped 2026-07-25)</summary>

**Goal:** Fix the landing page so tool cards are clickable, and cut the site over to the real packetory.dev domain.

**Target features:**
- Landing page grid cards link to their tool pages (parity with the nav menu, which already works)
- Site runs on custom domain packetory.dev via Vercel DNS (no Cloudflare, no per-tool subdomains)
- Canonical URLs/OG tags/sitemap/robots.txt/`SITE_URL` updated from packetory.vercel.app to packetory.dev
- Documented runbook for the manual steps (domain registration + Vercel dashboard DNS pointing) since registering/paying for a domain always requires human action (project-brief.md §14) — **descoped in execution**, see Active requirements

**Key context:** Domain not registered yet at planning time — user later reported having already registered and configured it manually in Vercel before Phase 7 execution began, which narrowed the phase's final scope (redirects/runbook descoped). Vercel DNS confirmed over Cloudflare (avoids proxy/SSL conflicts, no extra account needed). Path-based `/tools/*` routing stays; no per-tool subdomains (would fragment SEO authority and break the shared-nav "switch tools instantly" value prop).

</details>

## Requirements

### Validated

- ✓ BGP Looking Glass (BGP-01 through BGP-07) — v1.5 Phases 17–18.

- ✓ Browser-side Text Diff, shared tool page width, and Related tools links on all eight pages — v1.4

- ✓ Shared site shell: landing page, consistent navigation, tool registry (`tools/registry.ts`) driving nav/cards/sitemap — Phase 1
- ✓ CI: tests, type checking, linting, build validation required on PRs; Vercel preview deployments per PR, `main` auto-deploys to production — Phase 1 (live-verified: a deliberately failing commit was confirmed to block merge via `gh pr merge` rejection before being reverted; production deploy confirmed live at packetory.vercel.app)
- ✓ Privacy-oriented cookie-free analytics with redaction of sensitive query params — Phase 1 (`lib/analytics/redact.ts` safe-by-default allow-list); exercised for real in Phase 3 — `cidr` was deliberately never added to the allow-list, live-verified via grep and UAT, so the subnet CIDR never reaches analytics
- ✓ UUID Generator — v4 (default) and v7, single or batch (1–100) generation, uppercase/lowercase, hyphens on/off, plain text/CSV/JSON output, copy/copy-all/download — Phase 2 (`/tools/uuid`; 70 unit + 27 e2e tests; security-reviewed, 0 open threats)
- ✓ Global interaction model, first live instance — Phase 2: `/` focuses batch-count input, `Enter` regenerates (now guarded against double-firing when focus is on a native button/toggle), Ctrl/Cmd+C copies (disabled in batch view where no visible confirmation exists). Confirms the `useKeyboardShortcut` plumbing built in Phase 1; carried onto Subnet in Phase 3 (`/` focus, `Esc` reset, copy shortcut).
- ✓ Per-tool SEO, first live instance — Phase 2: `/tools/uuid` ships unique title/meta/canonical/OG tags, a worked v4/v7 example, and FAQPage JSON-LD (4 items) server-rendered and content-matched against the visible FAQ. Repeated for `/tools/subnet` in Phase 3 (5 FAQ items, worked IPv4+IPv6 examples); DNS/MAC still need their own instances.
- ✓ IP Subnet Calculator — CIDR input (IPv4 + IPv6, auto-detected), full network breakdown (network/broadcast/usable range/host count/masks/binary/reverse DNS zone for IPv4; normalized prefix/RFC-5952 compressed+expanded/first-last/count/reverse DNS/subdivision options for IPv6), inline validation, bookmarkable URL state (`?cidr=`) — Phase 3 (`/tools/subnet`; 130 unit + 39 e2e tests; BigInt end-to-end, correct at /31,/32,/127,/128 boundaries; security-reviewed, 0 open threats; 2 UAT items user-confirmed)
- ✓ DNS Lookup — A/AAAA/MX/TXT/NS/CNAME via DNS-over-HTTPS, Cloudflare primary + Google fallback with transparent resolver/duration attribution, debounced typed input (700ms) with instant paste/Enter/Refresh trigger, race-safe `AbortController` + sequence-token cancellation (both invalid- and valid-input edits cancel a stale in-flight request), 5-state QUAL-08 error matrix, bookmarkable URL state (`?name=&type=`) — Phase 4 (`/tools/dns`; 60 unit + 12 e2e tests; 4 plans incl. 1 gap-closure round; security-reviewed, 0 open threats — `04-SECURITY.md` confirmed verified, correcting a prior stale note here that listed the review as still outstanding)
- ✓ MAC Address Inspector — live 4-format normalization (colon/dash/Cisco-dot/no-separator), OUI prefix + U/L/I/G bit-level classification with hedged randomization badge (never certain), vendor/organization lookup via a new server-side `/api/mac-vendor` Route Handler (OUI-only privacy boundary, debounced + session-cached, graceful degradation), per-field and full-result copy — Phase 5 (`/tools/mac`; 263 unit + 66 e2e tests; 3 plans; security-reviewed, 0 open threats — 1 deliberately accepted risk, no rate limiting on the vendor proxy; 7/7 UAT items user-confirmed 2026-07-25)
- ✓ Landing page grid cards link to their tool pages (LP-01) — full-card stretched-link click target (click anywhere on the card, not just the title), keyboard Tab/Enter activation, full-card hover/focus-visible accent ring reaching parity with the nav menu; `status:"planned"` cards stay inert — Phase 6 (`components/ToolCard.tsx`; 2 plans, 5 unit + 2 new e2e tests; human-verified ring encloses the full card at desktop and 320px 2026-07-25)
- ✓ Production domain cutover (DOM-01, DOM-03) — site verified live at `https://packetory.dev` over valid HTTPS (`curl -sI` → `HTTP/2 200`, TLS `CN=packetory.dev`); every canonical URL/OG tag/sitemap entry/`robots.txt` reference confirmed to derive from the single `SITE_URL` constant (`app/sitemap.ts`) via a repo-wide audit — zero code changes needed — Phase 7 (1 plan, docs-only; DOM-02 redirects and DOM-04 runbook deliberately descoped, see Active)

- ✓ Framework-agnostic core logic (`lib/`) per tool, independently unit-testable, shared by pages and future API routes — Phase 2 (`lib/uuid/*`), Phase 3 (`lib/subnet/*`), Phase 4 (`lib/dns/*`), Phase 5 (`lib/mac/{types,parse,format,classify,vendor}.ts`) — all zero framework imports, all unit-tested in isolation. Established as a consistent pattern across all 4 v1 tools.
- ✓ Per-tool SEO — unique title/meta/canonical/OG tags, worked example, and content-matched FAQPage JSON-LD — shipped for all 4 v1 tools: UUID (Phase 2), Subnet (Phase 3), DNS (Phase 4, `app/tools/dns/faq-data.ts`), MAC (Phase 5, `app/tools/mac/faq-data.ts` — includes D-01/D-02 privacy disclosure and D-09 randomization-wording FAQ)
- ✓ Light/dark mode, mobile usability down to 320px, CLS-free async states (loading/error/empty/success) — shell-level theme toggle and 320px CLS manually verified in Phase 1 UAT; Phase 3 user-confirmed 320px wrapping for subnet field values; Phase 5 user-confirmed 320px layout integrity for messy MAC input and long vendor-name wrap — re-verified per-tool across all 4 tool families (calculation-heavy, list-heavy, async-network, badge-heavy)

- ✓ Hash core (HASH-01..04) — `lib/hash/`: all 10 digests verified against published vectors (padding boundaries, SHA3-not-Keccak, exact UTF-8 bytes, chunk-split invariance vs node:crypto/zlib oracles), computed in a production-build Web Worker with `@noble/hashes` kept out of initial page JS — v1.2 Phase 8 (5 plans)
- ✓ Hash Generator, text mode (TEXT-01..04, OUT-01..05, INT-01, INT-03, INTG-01, INTG-02) — `/tools/hash` paints sample digests for all 10 algorithms on load, hashes typed/pasted text live in a Web Worker, per-row copy + copy-all (labeled list or checksum lines), hex/HEX/Base64 without re-hashing, tolerant paste-to-verify, `?text=` restore with explicit capped Copy link (URL never written), `/`/Esc/SHA-256 copy shortcuts, registry/nav/sitemap/SEO with FAQPage JSON-LD, CLS-free pinned skeleton — Phase 9 (9 plans; 5/5 UAT items user-confirmed 2026-10-17; re-verified after the origin/main merge; digest wrapping made cross-platform by quick task 261017-f4s) — v1.2
- ✓ Config Syntax Highlighter (`/tools/config`) — Cisco IOS/IOS-XE/IOS-XR config highlighting with rich-text and plain-text copy, fully client-side; contributed outside GSD by KoffeePi via PRs #14/#15 (merged to `main` 2026-08-26/31), merged into the v1.2 branch by quick task 261017-cnt and shipped with v1.2 (PR #16); SEO/FAQ parity added in Phase 10 (below)
- ✓ Shared "About this tool" section (INFO-01..05) — one server component (`components/ToolAbout.tsx`) renders the Worked Example and FAQ as closed native `<details>` below the tool on every tool page (seven since v1.3), with the single escaped FAQPage JSON-LD builder in `lib/seo/jsonld.ts` (registry-driven guard in `app/tools/pages-about.test.ts`); Enter on a focused `<summary>` no longer fires a tool's global shortcut — v1.3 Phase 10 (6 plans; 743 unit + 142 e2e + 13 prod e2e; security 0 open threats)
- ✓ Subnet Calculator compaction (SUBNET-08..10) — the full default /24 result fits 1366×650 (and 1280×600) without scrolling, the IPv6 /64 target is stated and gated, no field, copy control, testid or 14px+ body text lost, no overflow at 320/375px, skeleton pinned with a per-width `min-[Npx]` height ladder — v1.3 Phase 11
- ✓ Password core library (PWD-04) — framework-agnostic `lib/password`: unbiased CSPRNG sampling with rejection, whole-password resampling so every enabled set appears without bias, typed `CryptoUnavailableError` with no fallback, the EFF long list (7776 words, SHA-256-pinned) behind a lazy chunk, entropy/crack-time maths and a whitelisting URL options codec — v1.3 Phase 12
- ✓ Password Generator (PWD-01..03, 05..08, POUT-01..05) — `/tools/password`: fresh all-sets 20-char password on load (no SSR password, text-free skeleton), length slider + number, four set switches with last-set lock, editable symbols, avoid look-alikes, per-run coloring, batch 1–20 with per-row copy and Copy all, Regenerate, `/`·Enter·Esc·Ctrl/Cmd+C shortcuts, options-only URL via `history.replaceState`, analytics-redacted, password-manager and translate guards — v1.3 Phase 13
- ✓ Passphrase, strength and launch (PHR-01..04, STR-01..04, PREG-01..03) — Password/Passphrase toggle (default 6 EFF words, 3–20, separator, capitalize, append number), lazy word list with Retry and no fallback, EFF CC BY attribution, entropy meter with bits, pool line and crack time at fast/slow scenarios (never sees the password), registry/nav/landing/sitemap entry (KeyRound, seven links fit at 640px), SEO/About/FAQ, Lighthouse 90+ on a Vercel preview — v1.3 Phase 14
- ✓ Config Syntax Highlighter parity (CFG-01..03) — server-rendered highlighted worked example (RFC 5737 sample, shared `lib/config/token-classes.ts`), 4-item FAQ + JSON-LD, own `FileTerminal` landing-card icon with a throwing `assertToolIcon` (no fallback icon) — v1.3 Phase 10

### Active

- [ ] Browser-only TextFSM parser trial with searchable NTC templates, editor snippets, parse feedback, and local review — v1.6 Phases 19–20

- [ ] Global Ctrl/Cmd+C and Esc shortcuts should not fire while the user has selected text or has focus inside the About area (Phase 10 review WR-01/WR-02; made newly reachable by the About prose) — candidate for a quick task; still open at v1.3 close
- [ ] Site footer contrast — muted-foreground #64748b on #f1f5f9 measures 4.34:1 (4.5:1 required), the only thing holding Accessibility at 96 on tool pages (deferred at v1.3 close)
- [ ] Accessibility: full keyboard nav, contrast, labels, logical focus order, screen-reader announcements — shell-level focus order and focus-ring visibility manually verified in Phase 1 UAT; Phase 2 added accessible names to the UUID tool's Version/Export-format toggle groups; not re-audited per-tool since; candidate for a dedicated a11y pass in v1.1
- [ ] Public developer API (`@packetory/core` style package reusing the same `lib/` modules) — deferred to a post-v1 milestone per Business Context; no work started
- [ ] Build-time OUI dataset compaction to replace `/api/mac-vendor`'s interim API-proxy architecture — tracked tech debt from Phase 5 (CLAUDE.md's stated long-term direction); no work started
- [ ] Rate limiting on `/api/mac-vendor` — accepted risk (AR-05-01) at v1.0 launch; revisit if production traffic warrants it
- [ ] `packetory.vercel.app` / `www.packetory.dev` → apex redirects (DOM-02) — deliberately descoped in Phase 7 after the user reviewed live evidence; accepted consequence: `packetory.vercel.app` stays live as a duplicate-content URL and `www.packetory.dev` keeps failing TLS; revisit if duplicate-content SEO or the `www` TLS gap becomes a priority
- [ ] Domain registration / DNS runbook (DOM-04) — deliberately descoped in Phase 7; the user had already completed the one-time manual registration and Vercel-dashboard steps and did not want them documented after the fact

### Out of Scope

- User accounts or login — no-friction goal; nothing in v1 needs persistent identity
- Saved history across devices — local-only convenience storage (e.g. last 5 UUIDs) is fine; no server-side history
- Collection of PII — privacy-first positioning
- Payment processing, ads, affiliate/sponsored content — monetization deferred until usage data exists
- Non-English localization — v1 is English-only
- Full VLSM planner / subnet splitting — flagged as v2 in the brief
- Port scanning or arbitrary server-side network probing — abuse/liability risk, explicitly excluded
- Public API authentication, billing, metering — API is a post-v1 milestone once traffic justifies it
- UUID v1 — only v4/v7 supported unless later demand justifies it
- DNSSEC inspection, authoritative-path analysis — later DNS enhancement
- Hash Generator file hashing (drop/picker, large-file streaming, progress/cancel, multi-file) — user decision 2026-10-17: never wanted, a misread during v1.2 scoping; the shipped text-only tool is the complete intended scope. Phase 10 removed
- Hash Generator release hardening (Lighthouse run on `/tools/hash`, page-level network-silence e2e, `#fragment` analytics redaction) — dropped with Phase 10 by user decision 2026-10-17; accepted that Lighthouse on `/tools/hash` is unmeasured and `redactBeforeSend` ignores URL fragments (no tool uses them today)

## Context

- **v1.0 shipped** 2026-07-25: all 5 phases (Shared Shell, UUID, Subnet, DNS, MAC), 21 plans, 48/48 v1 requirements complete. ~12,500 LOC TypeScript across `app/`, `lib/`, `components/`. Live at packetory.vercel.app; CI-gated (`main` auto-deploys, PRs require tests/typecheck/lint/build/e2e). Every tool's core logic lives in a framework-agnostic `lib/` module with its own unit test suite; all 4 tools passed security review (0 open threats each) and user UAT with zero unresolved issues.
- **Known tech debt carried into v1.1+**: `/api/mac-vendor` interim API-proxy (build-time OUI dataset is the intended permanent architecture per CLAUDE.md); no rate limiting on that same route (accepted risk); no related-tool links yet; no dedicated per-tool accessibility re-audit since Phase 1's shell-level pass.
- **v1.1 progress**: Phase 6 (Landing Page Card Navigation, LP-01) shipped 2026-07-25. Phase 7 (Production Domain Cutover to packetory.dev) is now also complete, 2026-07-25 — its scope narrowed during discussion once the user reported having already manually registered `packetory.dev` and configured it in the Vercel dashboard. DOM-01 (live HTTPS) was verified live during that discussion: `curl -sI https://packetory.dev` returned `HTTP/2 200` with a valid TLS certificate (`CN=packetory.dev`, issued 2026-07-25). DOM-03 (canonical origin usage) was confirmed complete by a repo-wide audit — `SITE_URL` in `app/sitemap.ts` already derived every canonical URL, OG tag, sitemap entry, and robots.txt reference, so no code changes were needed. DOM-02 (redirects from `packetory.vercel.app`/`www.packetory.dev` to the apex) and DOM-04 (registration/DNS runbook) were both **deliberately descoped** by the user's explicit, live-evidence-informed decision, not left incomplete by oversight: the user chose not to add redirect config after being shown that neither `packetory.vercel.app` nor `www.packetory.dev` currently redirects, and did not want a runbook documenting manual steps they had already completed themselves. Accepted consequences, preserved here for future readers: `packetory.vercel.app` remains permanently live as a duplicate-content URL, and `www.packetory.dev` continues failing TLS (its certificate covers only the apex) — both indefinitely, unless a future phase revisits them. v1.1 milestone work is now complete (Phases 6 and 7 both shipped). Phase 6's code review flagged two pre-existing/adjacent, non-blocking accessibility items (`CardTitle` renders a `<div>` not a heading element; `status:"beta"` tools are visually indistinguishable from `"active"`) — folded into the existing "dedicated per-tool accessibility re-audit" tech debt line above rather than tracked separately.
- **v1.2 shipped** 2026-10-17 (PR #16): Phases 8-9, 14 plans, 17/17 in-scope requirements; ~20,900 LOC TypeScript (app/lib/components/tools/tests). Six live tools. CI merge gate is now typecheck/lint/test/build only — the Playwright e2e job was removed 2026-10-17 to save GitHub Actions minutes, so `npm run test:e2e` and `npm run test:e2e:prod` must be run locally before merging. Accepted at close: Lighthouse on `/tools/hash` unmeasured; analytics redaction ignores `#fragments`.
- **v1.3 shipped** 2026-11-12: Phases 10-14, 26 plans, 35/35 requirements; ~36,200 LOC TypeScript (app/lib/components/tools/tests). Seven live tools. 216 commits since v1.2; 108 source files changed. All manual UAT was batched after Phase 14 by user choice; Phases 10, 12 and 13 needed their verification reports regenerated at close because later phases edited covered files (all passed). Tech debt carried: Phase 10 WR-01..03 (keyboard shortcuts firing from the About area, `about-prod.spec.ts` not in CI), footer contrast, Phase 11 before/after Lighthouse numbers never recorded (user decision), Tailwind "Invalid media query" build warning from placeholder `min-[Npx]` text in comments. Audit: `.planning/milestones/v1.3-MILESTONE-AUDIT.md`.
- **Source document**: `project-brief.md` at the repo root is a comprehensive, near-final brief (design principles, per-tool specs, tech stack, NFRs, ops model). The user confirmed it's accurate as-is — treat it as the authoritative detail reference; this PROJECT.md is the distilled/living version GSD workflows act on.
- **Build order** (confirmed): UUID Generator → IP Subnet Calculator → DNS Lookup → MAC Address Inspector. UUID first because it's fully self-contained (no external data/services); DNS and MAC come later because they depend on external resolvers / vendor data.
- **Open decisions deferred to relevant phases** (per brief §15, user confirmed defer-not-block): MAC vendor data source — API proxy at launch vs. locally maintained OUI dataset longer-term (resolve during MAC Inspector phase), ad slot placement (footer vs. sidebar — layout reserves space only, no v1 implementation), final logo/visual identity, and `@packetory` package-name registry availability (only matters once the public API/package is on the roadmap). Primary/fallback DNS-over-HTTPS resolver choice resolved in Phase 4 (Cloudflare primary, Google fallback).
- **Architecture intent**: adding a new tool should mean creating its module + registering it in `tools/registry.ts` — never touching multiple shared nav components by hand.
- **Longer-term direction**: once free tools have meaningful traffic, expose a public API (`@packetory/core` style package) reusing the same core logic modules — website and API stay one codebase.
- **Automation model**: GSD-driven spec → plan → execute → verify → ship. Routine commits/PRs/preview deploys/reversible maintenance can proceed autonomously; human approval is required before domain/service purchases, first-time publishing on a new public channel, API pricing decisions, legal/privacy text, consent/cookie behavior changes, irreversible deletions/force-pushes, and any out-of-band merge.

## Constraints

- **Tech stack**: Next.js (App Router) + TypeScript, Tailwind CSS, hosted on Vercel connected to GitHub — confirmed, not open for reconsideration
- **Rendering**: Static-first; client components only where interaction requires them; API routes used only where browser-only execution isn't appropriate
- **Local-first processing**: Calculations/transformations run in-browser when practical — external services only when the result inherently requires network data (DNS resolution, MAC vendor lookup)
- **No third-party requests** for tools that can operate fully locally (perf + privacy)
- **Performance**: Target 90+ Lighthouse across all categories; minimal JS per page; no avoidable CLS
- **Privacy**: No tracking cookies, no accounts, no PII in v1; sensitive URL query params (MACs, internal hostnames, private IPs, secrets) must be excluded/redacted from analytics
- **UX non-negotiables** (from brief, apply to every tool): zero-effort default result on load, minimum required input, one-click copy with visible confirmation everywhere, keyboard-first operation, no modal ads/popups/interstitials ever
- **Region**: Belgian/EU — final analytics and disclosure configuration must be confirmed before launch

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Build order: UUID → Subnet → DNS → MAC | UUID has zero external dependencies, fastest to ship end-to-end and validate the shared shell/registry pattern; DNS and MAC need external resolver/vendor-data decisions best made closer to their own phase | ✓ UUID (Phase 2), Subnet (Phase 3), DNS (Phase 4) shipped — MAC pending |
| Every state-transition path that can supersede an in-flight async request (not just the "obvious" ones) must cancel it — abort the controller + bump the sequence token — before scheduling or dispatching the next one | Phase 4 code review (CR-01) found the DNS-04 race guard wired into the invalid-input branches only; verification then caught that the *valid*-input branch had the identical gap (a slower stale response could still render after a newer valid edit). Two review passes were needed because the fix was applied by analogy to one path without auditing every path that reaches the same guarded state | ✓ Fixed (Phase 4, gap-closure plan 04-04) — audit ALL paths into `runLookup`/equivalent for MAC Inspector's async vendor lookup (Phase 5), not just the ones exercised by the first test written |
| URL state via raw History API (`window.history.replaceState`), never `router.replace()`/`next/navigation` | App Router has no Pages-Router-style shallow routing; `router.replace` re-triggers client navigation machinery on every keystroke — undesirable for a live-typing CIDR field. Established in Phase 3, reusable for DNS's `?name=&type=` state | ✓ Shipped (Phase 3) — reapply for DNS Lookup phase |
| BigInt end-to-end for all subnet/address math, zero `Number()` coercion | IPv6 128-bit addresses and counts overflow `Number`'s safe-integer range; fast-check property tests prove exact counts over the full prefix range (0-128) rather than spot-checking a few values | ✓ Shipped (Phase 3) |
| Reverse-DNS zone for non-aligned prefixes: truncate to nearest fully-covered boundary + explanatory note (not a full RFC 2317 classless-delegation name) | Simpler to implement and reason about than classless delegation; flagged as an unresolved planner assumption (A1) and explicitly confirmed as desired UX via UAT | ✓ Confirmed by user (Phase 3 UAT) |
| Subdivision suggestions: bounded ≤3-item `{48,56,64}` prefix list, never per-child enumeration | A wide IPv6 prefix (e.g. `/32`) could otherwise enumerate an astronomically large child list — DoS risk (T-03-04) and unusable UI | ✓ Shipped (Phase 3) |
| Defer remaining open decisions (DNS resolver, MAC vendor source, ad slot, logo, package naming) to their owning phases rather than resolving upfront | Brief already flags these explicitly as open; resolving them now would block project setup on decisions better informed by phase-specific research | — Pending |
| Use project-brief.md as-is, distilled into PROJECT.md rather than rewritten from scratch | User confirmed the brief is accurate and complete; re-deriving it via cold questioning would be redundant | ✓ Good |
| Vercel Framework Preset must be explicitly pinned via `vercel.json` (`{"framework":"nextjs"}`) rather than relying on dashboard auto-detection | Dashboard defaulted to "Other" (static) on project creation, causing every deploy to fail looking for a `public/` output dir | ✓ Fixed (Phase 1) |
| CI must pin the npm version to match the committed lockfile's origin | GitHub Actions' bundled npm (10.9.8) failed `npm ci` against a lockfile generated with local npm 11.10.1 | ✓ Fixed (Phase 1) |
| GitHub branch protection requires an explicit `required_status_checks` + `pull_request` ruleset rule, not just deletion/non-fast-forward | Initial ruleset only blocked deletion/force-push, silently allowing merges/pushes with red CI; verified live by pushing a deliberately failing commit and confirming `gh pr merge` was rejected before fixing | ✓ Fixed (Phase 1) |
| Keyboard-shortcut hook (`useKeyboardShortcut`) ships as unbound, tested plumbing in Phase 1 rather than being wired to a no-op target | Landing page has no primary input for `/` to focus until Phase 2's first tool page exists | ✓ Went live (Phase 2) |
| Every tool page follows a Server-shell + Client-island split (`page.tsx` server component wraps a `next/dynamic(..., { ssr: false })` loader) | Client-random values (UUIDs) baked into SSR HTML would hydration-mismatch; established as the reusable pattern for Subnet/DNS/MAC too | ✓ Established (Phase 2) |
| Global `Enter` shortcut must ignore native interactive targets (buttons, `role="radiogroup"` toggles) | Without a focus guard, `Enter` on a focused Copy/Download/toggle button double-fires: the button's own click *and* the global regenerate handler, desyncing what's copied/downloaded from what's displayed — found by code review (CR-01), fixed in `useKeyboardShortcut` | ✓ Fixed (Phase 2) — apply the same guard to every future tool with a global `Enter` handler |
| CSV export needs no escaping library when the exported alphabet structurally can't start a spreadsheet formula or break CSV structure | UUID output is hex digits + hyphen only, so `=`/`+`/`@`/comma/quote/newline injection is impossible; accepted as a documented risk (T-02-06) rather than adding a dependency — re-evaluate per-tool if a future export includes free-text/user-derived fields | ✓ Accepted (Phase 2) |
| MAC vendor lookup ships as a server-side Route Handler (`app/api/mac-vendor/route.ts`) proxying to `api.maclookup.app`, sending only the 6-hex OUI — never the full MAC | Brief's open decision (API proxy vs. local OUI dataset) resolved during Phase 5 planning in favor of the interim API-proxy path (CLAUDE.md §MAC/OUI Vendor Data); this is also the phase's signature architectural seam proving API-route/core-logic separation ahead of a future public API | ✓ Shipped (Phase 5) — build-time OUI dataset compaction remains the intended permanent architecture per CLAUDE.md; API proxy is explicit interim tech debt, not yet scheduled |
| No rate limiting added to `/api/mac-vendor` for v1 | maclookup.app's own unauthenticated ceiling (10 req/sec, 25K/6h) plus low expected traffic make an app-level limiter unnecessary; a naive in-memory/IP-based limiter was explicitly considered and rejected (would misuse `parseForwardedIp.ts`, whose docstring forbids use in security decisions) | ✓ Accepted (Phase 5, T-05-03/AR-05-01) — revisit if production traffic suggests otherwise; needs an infra decision (Vercel KV/Upstash or Firewall rules) if ever added |
| Every async-superseding path must cancel its predecessor (abort + sequence token) — carried forward from the Phase 4 lesson, now applied to MAC's vendor lookup | Phase 4 needed two review passes because the fix for DNS-04's race guard was applied to only the "obvious" invalid-input path first, missing the valid-input path that reached the same guarded state | ✓ Shipped correctly on the first pass (Phase 5) — `MacTool.tsx` audited all paths into vendor lookup (typing/debounce, new valid paste, demo-on-load, Esc-reset) up front, per the Phase 4 retrospective decision above |
| Full-card click target via stretched-link (`Link` + `after:inset-0` inside `CardTitle`, `relative` on `Card`), no JS click handler | Makes the entire card — not just the title text — clickable and keyboard-focusable natively, reaching nav-menu parity for LP-01; `status:"planned"` cards stay inert by simply omitting the `Link` wrapper, no extra conditional needed | ✓ Shipped (Phase 6) — human-verified the ring geometrically encloses the full card at desktop and 320px |
| Domain cutover redirects (DOM-02) and a registration runbook (DOM-04) deliberately descoped rather than implemented | User had already manually registered and configured `packetory.dev` in Vercel before Phase 7 execution began; after being shown live `curl`/TLS evidence, the user judged redirects and a runbook for an already-completed one-time action not worth building, accepting that `packetory.vercel.app` stays live as duplicate content and `www.packetory.dev` keeps failing TLS | ✓ Accepted (Phase 7) — revisit if duplicate-content SEO or the `www` TLS gap becomes a priority |
| Hash worker client (`lib/hash/client.ts`) returns raw `Uint8Array` digests per algorithm; hex/Base64 formatting lives in the pure `lib/hash/format.ts` layer | Keeps the worker protocol format-agnostic so Phase 9's hex/Base64/`sha256sum` output options are pure presentation over one byte result, with no re-hash on format toggle | ✓ Shipped (Phase 8) — production Worker verified by Playwright (Chromium) plus manual Firefox + Safari smoke (sha256("abc") correct) |
| Outside contributions merged into the v1.2 branch with a merge commit, not a rebase | PRs #14/#15 landed on GitHub `main` while v1.2 was being built locally (107 unpushed commits); a merge keeps the existing history intact and resolves the registry conflict once (both tools kept, 6 total) | ✓ Merged (quick task 261017-cnt, `30e5a1d`) — full CI green, six-link nav fits at 640px |
| Hash digests render with `text-rendering: geometricPrecision` | Linux Chromium rounds Geist Mono advances (9.6→10px), wrapping 128-char digests onto an extra line at 320px and breaking the pinned no-CLS skeleton on CI; the property keeps fractional advances so wrapping matches macOS | ✓ Fixed (quick task 261017-f4s) — Linux island 2237.9px = macOS |
| Playwright e2e removed from CI | User decision 2026-10-17 to save GitHub Actions minutes; the `protect-main` ruleset already required only typecheck/lint/test/build | ⚠️ Revisit — browser-level regressions (layout, keyboard, worker) are now caught only if someone runs the suites locally |
| v1.2 Hash Generator ships text-only; Phase 10 (file hashing + release hardening) removed | User clarified on 2026-10-17 that file hashing was never wanted and the Phase 9 tool is exactly the intended functionality; release checks dropped along with it | ✓ Accepted — FILE-01..05, INT-02, INTG-03, INTG-04 moved to Out of Scope |
| Entropy-based strength meter, no zxcvbn | Generated passwords are uniformly random, so entropy from pool size and length is exact; zxcvbn would add weight for pattern detection that cannot apply | ✓ Shipped (v1.3 Phase 14) |
| Passwords never enter URLs, analytics, SSR HTML or the strength panel | Options-only URL via `history.replaceState`, `ssr:false` island with a text-free skeleton, analytics allow-list `[]`, StrengthPanel takes options only; each guarded by tests (prod raw-HTML leak detector, boundary guards) | ✓ Shipped (v1.3 Phases 13-14) |
| Whole-password resampling for "every enabled set appears" (PWD-04), no shuffle or position patching | Patching positions biases the distribution; rejecting whole candidates keeps every output uniform over the valid set | ✓ Shipped (v1.3 Phase 12) |
| EFF long word list as a lazy chunk with Retry and no fallback list | Keeps ~24 KB gzip out of initial JS; a silent fallback list would change entropy claims | ✓ Shipped (v1.3 Phases 12, 14) |
| One shared `ToolAbout` server component + one JSON-LD builder for every tool page | Tool-first layout everywhere, FAQ and FAQPage JSON-LD built from the same array so they cannot drift | ✓ Shipped (v1.3 Phase 10) |
| Phases 11-14 run back to back with all manual UAT batched at the end | User instruction 2026-11-11 to minimise interaction | ⚠️ Revisit — worked, but three verification reports went stale and had to be regenerated at milestone close |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-11-28 after v1.6 roadmap approval*
