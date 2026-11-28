# Roadmap: Packetory

## Milestones

- ✅ **v1.0 MVP** — Phases 1-5 (shipped 2026-07-25)
- ✅ **v1.1 Production Domain & Landing Page Polish** — Phases 6-7 (shipped 2026-07-25)
- ✅ **v1.2 Hash Generator** — Phases 8-9 (shipped 2026-10-17)
- ✅ **v1.3 Password Generator & Tool Page Polish** — Phases 10-14 (shipped 2026-11-12)
- ✅ **v1.4 Text Diff** — Phases 15–16 ([completed locally 2026-11-27](milestones/v1.4-ROADMAP.md))
- ✅ **v1.5 BGP Looking Glass** — Phases 17–18 ([completed locally 2026-11-27](milestones/v1.5-ROADMAP.md))

- **v1.6 TextFSM Parser Trial** — Phases 19–20 (approved)

## Phases

### Phase 19: Browser parser and template catalog

**Goal:** Establish compatible, bounded local parsing and template lookup.

**Requirements:** FSM-01, FSM-02

**Success Criteria** (what must be TRUE):
1. Compare representative results with upstream TextFSM fixtures.
2. Verify the worker can recover from a timed-out or cancelled parse.
3. Find and load a template from the pinned NTC catalog using a readable platform and command label.

**Plans:** 2/2 plans complete
**Wave 1**
- [x] 19-01-PLAN.md — Browser parser and production worker verification

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 19-02-PLAN.md — Versioned NTC catalog and integration verification

### Phase 20: Guided workspace and local review

**Goal:** Deliver a clean local trial and enough evidence to decide whether to keep it.

**Requirements:** FSM-03, FSM-04, FSM-05, FSM-06

**Success Criteria** (what must be TRUE):
1. Run a working example, edit a template with snippets and copy parsed JSON.
2. Verify actionable feedback for invalid templates and zero rows.
3. Review narrow and wide layouts and record first-run and repeat parse timings.
4. Present the trial locally for user review.

**Plans:** 2/2 plans complete
**Wave 1**
- [x] 20-01-PLAN.md — Local workspace and example-to-results flow

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 20-02-PLAN.md — Template picker, editor snippets and local review


<details>
<summary>✅ v1.0 MVP (Phases 1-5) — SHIPPED 2026-07-25</summary>

- [x] Phase 1: Shared Shell + Registry (5/5 plans) — completed 2026-07-23
- [x] Phase 2: UUID Generator (4/4 plans) — completed 2026-07-24
- [x] Phase 3: IP Subnet Calculator (5/5 plans) — completed 2026-07-24
- [x] Phase 4: DNS Lookup (4/4 plans) — completed 2026-07-25
- [x] Phase 5: MAC Address Inspector (3/3 plans) — completed 2026-07-25

Full phase details archived at `.planning/milestones/v1.0-ROADMAP.md`.

</details>

<details>
<summary>✅ v1.1 Production Domain & Landing Page Polish (Phases 6-7) — SHIPPED 2026-07-25</summary>

- [x] Phase 6: Landing Page Card Navigation (2/2 plans) — completed 2026-07-25
- [x] Phase 7: Production Domain Cutover (packetory.dev) (1/1 plans) — completed 2026-07-25

Full phase details archived at `.planning/milestones/v1.1-ROADMAP.md`.

</details>

<details>
<summary>✅ v1.2 Hash Generator (Phases 8-9) — SHIPPED 2026-10-17</summary>

- [x] Phase 8: Hash Core & Worker Runtime (5/5 plans) — completed 2026-10-15
- [x] Phase 9: Hash Tool Page & Text Hashing (9/9 plans) — completed 2026-10-17

Phase 10 (File Hashing & Release Hardening) was removed 2026-10-17 by user decision; text-only is the intended scope. Full phase details archived at `.planning/milestones/v1.2-ROADMAP.md`.

</details>

<details>
<summary>✅ v1.3 Password Generator & Tool Page Polish (Phases 10-14) — SHIPPED 2026-11-12</summary>

- [x] Phase 10: Shared About Section & Config Parity (6/6 plans) — completed 2026-11-11
- [x] Phase 11: Subnet Calculator Compaction (1/1 plans) — completed 2026-11-12
- [x] Phase 12: Password Core Library (5/5 plans) — completed 2026-11-12
- [x] Phase 13: Password Generator Page (6/6 plans) — completed 2026-11-12
- [x] Phase 14: Passphrase, Strength & Launch (8/8 plans) — completed 2026-11-12

Full phase details archived at `.planning/milestones/v1.3-ROADMAP.md`.

</details>
