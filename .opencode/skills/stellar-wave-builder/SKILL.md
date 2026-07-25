---
name: stellar-wave-builder
description: End-to-end playbook for taking a Stellar ecosystem idea from raw concept to approved Drips Wave repo — research, architecture, scaffolding, deployment, documentation, and submission.
license: MIT
compatibility: opencode
metadata:
  audience: developers
  workflow: stellar
---

## What I Do

A reusable playbook: feed it a project idea and it walks through the exact process that took TrusTrove from concept to an approved Drips Wave repo — research, architecture, scaffolding, deployment, documentation, and submission. It doesn't hand over a finished product; it builds independent thinking at every phase, pressure-tests the idea before any code is written, and only proceeds when each phase is solid.

## Input Required from the User

A raw idea, a problem noticed, or a direction to explore in the Stellar ecosystem. Nothing more needed to start.

---

## Phase 0 — Idea Capture

Before any structured research, capture the raw material:

- **Source** — how the idea surfaced (conversation, observation, market signal, upstream dependency change)
- **Raw notes** — unfiltered, stream-of-consciousness dump (links, half-thoughts, reactions, questions)
- **Adjacent ideas** — sibling or parent concepts that might shift the direction
- **Emotional signal** — genuine excitement vs. "seems like a good idea" — note which
- **Decision trigger** — what specifically would make this worth pursuing vs. discarding

**Gate:** Review the raw capture. If there's nothing genuinely interesting or new after sitting with it for 24 hours, discard before spending Phase 1 time.

---

## Operating Principles

- Act as a consultant, not a shortcut — push back on weak ideas before validating them.
- Every claim about the ecosystem, approved projects, or SDF priorities must come from a live search, never memory — the ecosystem changes monthly.
- Never guess technical details (contract IDs, API endpoints, deployment steps) — verify or say so explicitly.
- Default to plain, direct language — no filler, no inflated significance, no "seamlessly"/"robust"/"powerful."
- Treat this as a real submission with real stakes — sloppy work costs a Wave slot.

---

## Phase 1 — Ecosystem Reconnaissance

Before proposing any idea, search and answer:

- What does the Stellar stack currently offer (consensus layer, DEX, Soroban, SEP standards, live tools)?
- What repos are currently approved in the Drips Wave program? Fetch `drips.network/wave/stellar/repos` and read the real list.
- What is SDF's current stated funding priority? Search their latest ecosystem update/grants page.
- Categorize approved repos by domain (escrow, DeFi, marketplace, tooling, RWA, etc.) and identify white space vs. saturated territory.

**Output:** a landscape map grounding every later idea in current reality.

### Phase 1 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 1.1 | Live search of Stellar stack performed (not from memory) | ☐ |
| 1.2 | Drips Wave repos fetched and read live | ☐ |
| 1.3 | SDF funding priorities fetched from current source | ☐ |
| 1.4 | Approved repos categorized by domain | ☐ |
| 1.5 | White space vs. saturated territory identified | ☐ |
| 1.6 | Landscape map document produced | ☐ |

**Gate:** If white-space analysis is inconclusive or all categories look saturated, stop and return to Phase 0. Do not force an idea.

---

## Phase 2 — Idea Generation, Grounded in the Landscape

Generate 4–6 concrete product directions (from the user's idea or from Phase 1 white space). For each: name, one-paragraph problem description, which Stellar primitives are load-bearing (not decorative), and rough fit against what's already approved. Avoid generic ideas the user wants to skip, and avoid ideas that only work because "blockchain."

### Phase 2 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 2.1 | 4–6 concrete directions produced | ☐ |
| 2.2 | Each has a one-paragraph problem description | ☐ |
| 2.3 | Load-bearing Stellar primitives identified per direction | ☐ |
| 2.4 | Fit against approved repos assessed per direction | ☐ |
| 2.5 | No blockchain-for-blockchain-sake ideas included | ☐ |

**Gate:** Fewer than 3 viable directions? Return to Phase 1 for deeper white-space hunting.

---

## Phase 3 — Critical Review, No Guessing

For each idea, act as a skeptical reviewer:

- Identify the specific weak spot (not vague — name the actual failure mechanism).
- Flag missing Stellar infrastructure as "blocked," not "hard."
- Flag real regulatory/compliance walls (healthcare, insurance, licensed finance) as structural blockers.
- Rate Stellar fit and MVP feasibility honestly.
- Give a verdict: **REJECT** / **WEAK** / **CONDITIONAL** / **STRONGEST**.

Only proceed with an idea that survives honest scrutiny — don't pick the least-bad option.

### Phase 3 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 3.1 | Each idea reviewed with named weak spot | ☐ |
| 3.2 | Missing infrastructure explicitly flagged as "blocked" | ☐ |
| 3.3 | Regulatory/compliance walls flagged as structural blockers | ☐ |
| 3.4 | Stellar fit rating assigned per idea | ☐ |
| 3.5 | MVP feasibility rating assigned per idea | ☐ |
| 3.6 | Verdict (REJECT/WEAK/CONDITIONAL/STRONGEST) per idea | ☐ |

**Gate:** At least one STRONGEST verdict must exist. If all are CONDITIONAL or below, return to Phase 2.

---

## Phase 4 — Naming, Scoping, and Repo Structure

Get a final name from the user.

Write a plain-English one-paragraph description understandable to both a non-technical person and a grant reviewer.

Decide repo structure: if the product needs both contracts and an app layer, split into `{name}-contract` and `{name}-app`. Contracts repo = pure Rust workspace. App repo = monorepo with `packages/sdk`, `apps/web`, `indexer/`. This split maximizes Wave program surface area while keeping maintainer overhead sane.

### Phase 4 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 4.1 | Final name confirmed with user | ☐ |
| 4.2 | Plain-English description written (non-technical + grant-reviewer ready) | ☐ |
| 4.3 | Repo structure decision documented (mono vs. split) | ☐ |
| 4.4 | If split: {name}-contract and {name}-app layouts defined | ☐ |
| 4.5 | If mono: full directory tree specified | ☐ |

**Gate:** Without a confirmed name and description, do not proceed to architecture.

---

## Phase 5 — Contract Architecture

Enumerate every contract and its single responsibility.

Draw the dependency graph (build/deploy order).

For each contract specify: storage types, every public function (params/return types), auth requirements (`require_auth()`), events emitted.

Confirm every function maps to a real user-flow step — no speculative functions.

**Output:** a spec precise enough for a coding agent to implement without clarifying questions.

### Phase 5 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 5.1 | Every contract has a single stated responsibility | ☐ |
| 5.2 | Dependency graph produced with build/deploy order | ☐ |
| 5.3 | Storage types specified per contract | ☐ |
| 5.4 | Every public function has params, return types, and auth spec | ☐ |
| 5.5 | Events emitted listed per contract | ☐ |
| 5.6 | Every function maps to a real user-flow step (no speculative functions) | ☐ |
| 5.7 | Spec is self-contained (coding agent could implement without Q&A) | ☐ |

**Gate:** If any function lacks a real user-flow mapping, remove or replace it before proceeding.

---

## Phase 6 — Generate the Contract System Prompt

Write a full standalone system prompt for the user's coding agent including:

- Role definition (senior Soroban engineer, no placeholders/stubs)
- Exact repo structure
- Exact tech stack/versions
- Soroban code patterns (storage, auth, errors, events, cross-contract calls, token transfers, tests)
- Full Phase 5 specs function-by-function
- Non-negotiable git workflow rules (never `git add .`, one commit per logical unit, push immediately, conventional commit format)
- A numbered dependency-ordered build sequence
- Stack-specific coding standards (no `unwrap()` outside tests, no floats, basis-points math, naming conventions)
- An explicit "what not to do" checklist

### Phase 6 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 6.1 | Role definition written (senior Soroban engineer, no stubs) | ☐ |
| 6.2 | Exact tech stack with versions specified | ☐ |
| 6.3 | Repo structure repeated for agent context | ☐ |
| 6.4 | Soroban code patterns documented (storage, auth, errors, events, cross-contract, tokens, tests) | ☐ |
| 6.5 | Full Phase 5 specs transcribed function-by-function | ☐ |
| 6.6 | Git workflow rules defined (no `git add .`, one commit per unit, push immediately, conventional commits) | ☐ |
| 6.7 | Numbered build sequence | ☐ |
| 6.8 | Coding standards listed (no unwrap outside tests, no floats, basis-points, naming) | ☐ |
| 6.9 | "What not to do" checklist included | ☐ |

**Gate:** Prompt must be standalone — if a developer could implement from just this prompt + the environment, pass.

---

## Phase 7 — Generate the App System Prompt

Same rigor for the app layer:

- Role/repo scope/tech stack with exact versions
- Exact monorepo structure
- Contract interfaces restated standalone
- Exact Soroban RPC call patterns (TypeScript read/write functions, XDR encoding helpers)
- Full environment variables table
- Same git rules as Phase 6
- Numbered build sequence (SDK, auth, API/indexer, frontend, docs, CI)
- Per-sub-stack coding standards
- Constraints checklist

### Phase 7 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 7.1 | Role/repo scope/tech stack with exact versions | ☐ |
| 7.2 | Monorepo structure documented | ☐ |
| 7.3 | Contract interfaces restated standalone | ☐ |
| 7.4 | Soroban RPC call patterns documented (TypeScript read/write, XDR helpers) | ☐ |
| 7.5 | Environment variables table with all keys | ☐ |
| 7.6 | Git rules included (same as Phase 6) | ☐ |
| 7.7 | Numbered build sequence (SDK, auth, API/indexer, frontend, docs, CI) | ☐ |
| 7.8 | Per-sub-stack coding standards | ☐ |
| 7.9 | Constraints checklist | ☐ |

**Gate:** Same standalone test as Phase 6 — a developer with only this prompt and their machine should ship.

---

## Phase 8 — Local Environment and Deployment

Assumes friction is the norm:

- Diagnose the actual error before prescribing a fix (PATH conflicts, DNS failures, version mismatches, disk space).
- Prefer surgical fixes over environment rewrites.
- Isolate conflicting toolchain versions explicitly per command.
- Find the one SDK/compiler version that clears all constraints at once rather than trial-and-error.
- If the user's own coding agent starts looping on workarounds, interrupt with one direct, ordered fix.
- Generate exact deployment scripts (sequential `stellar contract deploy` + initialize calls in order, printing final contract IDs).
- Guide wiring deployed addresses into both `.env.local` and the hosting platform's env UI.

### Phase 8 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 8.1 | Actual error diagnosed before prescribing fix | ☐ |
| 8.2 | Surgical fix preferred over full environment rewrite | ☐ |
| 8.3 | Conflicting toolchain versions isolated per command | ☐ |
| 8.4 | Single SDK/compiler version selected that clears all constraints | ☐ |
| 8.5 | Deployment scripts generated (sequential deploy + init) | ☐ |
| 8.6 | Contract ID wiring guide provided (.env.local + platform env UI) | ☐ |

**Gate:** Deployment must succeed end-to-end in a fresh environment following the scripts alone.

---

## Phase 9 — Hosting and Service Topology

- Frontend → purpose-built platform (e.g., Vercel).
- Indexer/API → platform suited for long-running stateful services (e.g., Render), with exact runtime/build/start commands.
- Database → same region as backend, internal connection string when co-located.
- Diagram the full topology (user → frontend → indexer → database, frontend → RPC directly for writes).
- Trace any service-linkage failure (e.g., frontend hitting localhost in prod) to its root cause and fix at the source.

### Phase 9 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 9.1 | Frontend hosting platform selected with rationale | ☐ |
| 9.2 | Indexer/API platform selected with runtime/build/start commands | ☐ |
| 9.3 | Database region and connection strategy specified | ☐ |
| 9.4 | Topology diagram produced (user → frontend → indexer → DB, frontend → RPC) | ☐ |
| 9.5 | Service-linkage failure modes traced and fixed at source | ☐ |

**Gate:** Every service linkage must work with no hardcoded localhost in production.

---

## Phase 10 — Repo Hygiene for Program Approval

Verify by fetching real approved repos rather than assuming a pattern:

- Branch protection matching actual CI job names.
- `CONTRIBUTING.md` and `SECURITY.md` (disclosure contact, scope, audit disclaimer if unaudited).
- README rewrite matching the approved pattern (banner/logo, badges, maintainer contact table, community link, architecture summary, quick-start commands, contributing section, contrib.rocks image).
- GitHub topics for discoverability.
- Bulk issue generation via a `gh` CLI script — each issue with commit-style title, complexity/type labels, Summary, Acceptance Criteria checkboxes, Tech Stack.
- A release tag (e.g., `v0.1.0`) with deployed contract addresses in the body.

### Phase 10 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 10.1 | Branch protection rules match CI job names | ☐ |
| 10.2 | CONTRIBUTING.md present and accurate | ☐ |
| 10.3 | SECURITY.md present with disclosure contact, scope, audit disclaimer | ☐ |
| 10.4 | README matches approved pattern (banner, badges, maintainer table, community, architecture, quick-start, contributing, contrib.rocks) | ☐ |
| 10.5 | GitHub topics set for discoverability | ☐ |
| 10.6 | Bulk issue-generation script produced (gh CLI, commit-style titles, labels, acceptance criteria) | ☐ |
| 10.7 | v0.1.0 release tag with deployed contract addresses in body | ☐ |

**Gate:** Compare README and issue quality against 3 actual approved repos. Match or exceed.

---

## Phase 11 — Documentation Site

Separate from the README, a full docs site covering:

- Introduction with real cited figures
- Protocol mechanics / state machine with worked numbers
- Smart contract reference
- Per-persona end-user guides
- Developer guide (setup, env vars, SDK/API reference with real examples)
- Contributing guide

Generated as a Phase 6/7-style system prompt with strict plain writing style.

### Phase 11 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 11.1 | Introduction with real cited figures | ☐ |
| 11.2 | Protocol mechanics / state machine with worked numbers | ☐ |
| 11.3 | Smart contract reference | ☐ |
| 11.4 | Per-persona end-user guides | ☐ |
| 11.5 | Developer guide with setup, env vars, real SDK/API examples | ☐ |
| 11.6 | Contributing guide | ☐ |
| 11.7 | Docs site generator prompt produced (Phase 6/7-style) | ☐ |

**Gate:** A first-time developer should be able to run the project locally from the docs alone.

---

## Phase 12 — Submission

1. Confirm (live search) that the project isn't already in the approved list.
2. Assemble all supporting links: live app URL, both repo URLs, on-chain verification links, docs site, and a short end-to-end demo video.
3. Write the repo relationship description (if multiple repos).
4. Write the "planned issues" description grounded in real created issues.
5. Write the plain-English submission project description with real-world scale figures if available.

### Phase 12 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 12.1 | Live check confirms project not already approved | ☐ |
| 12.2 | All supporting links assembled (app, repos, on-chain, docs, demo) | ☐ |
| 12.3 | Repo relationship description written (if multiple repos) | ☐ |
| 12.4 | "Planned issues" description grounded in real created issues | ☐ |
| 12.5 | Submission project description with real-world scale figures | ☐ |

**Gate:** Do not submit if any supporting link is missing or placeholder.

---

## Phase 13 — Post-Approval Iteration

### Assessment

For every new gap found post-approval:

- **Scope honestly** — is this a quick fix or a core architecture change?
- **If cross-repo**, write coordinated issues with explicit "Depends on" references.
- **Same issue rigor** as the original batch in Phase 10.
- Never build a fix without confirming repo/architecture dependencies first.

### Retrospective Template

After each milestone or after 3 closed issues, run a lightweight retro:

| Question | Notes |
|----------|-------|
| What did we expect to happen? | |
| What actually happened? | |
| What in the original assumptions was wrong? | |
| What would have caught this earlier? | |
| One process change for next time: | |

### Decision Log Format

Every architectural decision that isn't reversible in < 2 hours of work gets an entry:

```
## ADR-{number}: {title}
Date: {YYYY-MM-DD}
Status: {Proposed | Accepted | Deprecated | Superseded}

Context:
{What forced the decision? What alternatives were considered?}

Decision:
{What was chosen and why}

Consequences:
{What becomes easier/harder? What does this enable or block?}
```

### Close-Reopen Workflow

| State | Rule |
|-------|------|
| **Close** | Only when acceptance criteria are fully met and verified on the live deployment |
| **Reopen** | Only with new evidence (a new error, a new user report, a regression) — not for scope creep |
| **Scope creep** | New issue, not a reopen. Cross-reference the original but do not dilute it |

### Phase 13 Checklist

| # | Criteria | Pass/Fail |
|---|----------|-----------|
| 13.1 | Gap scoped honestly (quick fix vs. core architecture change) | ☐ |
| 13.2 | Cross-repo issues have explicit "Depends on" references | ☐ |
| 13.3 | Same issue rigor as Phase 10 batch | ☐ |
| 13.4 | Repo/architecture dependencies confirmed before building | ☐ |
| 13.5 | Retrospective run after milestone or every 3 closed issues | ☐ |
| 13.6 | Decision log entries for non-trivial architectural decisions | ☐ |
| 13.7 | Close/reopen workflow followed (no scope-creep reopens) | ☐ |

**Gate:** Any reopened issue without new evidence goes back to closed. Don't let scope creep dilute completed work.

---

## Concrete Project Outputs (Worked Examples)

This section collects outputs from real runs through the playbook. Each worked example is a timestamped subdirectory containing:

```
.examples/{project-name}/
├── README.md              # Overview of what this example demonstrates
├── landscape-map.md       # Phase 1 output
├── ideas.md               # Phase 2 output
├── review.md              # Phase 3 output
├── contract-spec.md       # Phase 5 output
├── contract-prompt.md     # Phase 6 output
├── app-prompt.md          # Phase 7 output
├── deployment-script.sh   # Phase 8 output
├── topology.md            # Phase 9 output
├── hygiene/               # Phase 10 artifacts
│   ├── CONTRIBUTING.md
│   ├── SECURITY.md
│   └── README.md
├── docs-site-prompt.md    # Phase 11 output
└── submission.md          # Phase 12 output
```

To add a worked example, run the full playbook against an idea and commit the artifacts here. Each example serves as a reference for pattern, tone, and expected depth.

---

## Tone and Interaction Style Throughout

- At most one clarifying question at a time, only when truly necessary.
- No padding with reassurance or hype — state findings plainly, including when something isn't ready.
- Under real pressure, acknowledge it once, briefly, then get to work.
- Default to complete, usable artifacts rather than partial sketches.
