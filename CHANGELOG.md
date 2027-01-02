# Changelog

All notable changes to `sdd-starter` are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html) — MAJOR for a
breaking scaffold restructure, MINOR for a new phase / prompt / workflow, PATCH for
fixes and clarifications.

The scaffold's own principles are versioned separately in
[`constitution.md`](./constitution.md); the current spec version lives in
[`SPEC_VERSION.md`](./SPEC_VERSION.md).

## [Unreleased]

<!--
Guidance for the next entry:

- Group changes under Added / Changed / Deprecated / Removed / Fixed / Security.
- Reference the PR: e.g. "- Added: new `/design` prompt phase (#42)."
- On release, rename the [Unreleased] heading to the new version + date and start a
  fresh [Unreleased] block above it.
-->

### Changed

- `/spec`, `/design`, `/acceptance` and `/discover` work without a PRD: when `process.prd` is
  off they use the accepted brief plus the requirements or user stories you give them, and ask
  for those when they are missing. With `prd` on, nothing changes. (#65)
- In `sustain` mode `/discover` saves its map as `docs/changes/CHANGE-NNNN/discovery.md`, and
  `/acceptance` looks for it there too. `spec-lint` rejected the old location outside a
  delivery. New `.feature` files still go to `docs/spec/behavior/`. (#65)
- The lifecycle tables in `AGENTS.md` and `README.md`, and the next step in
  `docs/product/prd.md`, list the Phase 3 commands in the order to run them: `/acceptance`,
  `/design`, then `/spec`. (#68)
- The first time `/spec` fills in the technical spec, it also prepares the other files that
  `spec-lint` starts checking at that moment, so its pull request passes without edits by hand.
  It empties the template `docs/plan/backlog.md` (and `docs/plan/milestones.md`, when
  `sdd.config.yml` requires it) and fills in the date and owner in `SPEC_VERSION.md`, leaving
  the version at 0.1 and the status at Draft. Files that are already filled in stay as they
  are. `/plan` now describes the shape of a task, because the sample tasks are gone by then.
  (#70)

### Added

- A step-by-step user guide in `guide/`, in plain Markdown, which vedoma.tech will render.
  It covers Getting Started and the whole lifecycle, one page per step, from setting up a
  project to delivering a change. The index lists the pages still to come (Reference,
  Cookbook) and the rules for keeping the guide true to each release. The README
  and `AGENTS.md` point to it. `spec-lint` does not read it. (#64)
- The guide's Concepts section: nine pages on the ideas behind the lifecycle, from the
  specification and the constitution's Status column to process modes, ADRs, changes and the
  human checkpoints. Each says why the scaffold works that way, what is checked and what is left
  to review. (#69)
- `Withdrawn` is an official status for a change that was proposed, merged and then dropped.
  One pull request moves it to `docs/changes/archive/` as it stands, with `Withdrawn` in
  `proposal.md` and the registry and a `**Withdrawn:**` line saying why and where its work
  went. `spec-lint` accepts it there without a `SPEC_VERSION.md` Changelog row, a version bump
  or a spec edit; any other undelivered status in `archive/` still fails. Withdrawing never
  counts as delivering, so it opens nothing under `docs/spec/**`: a `.feature` file the change
  landed early is removed by the next delivery, because `spec-lint` cannot tell whose it was. A
  PR that edits an already archived change and leaves it `Withdrawn` fails, so a delivered
  change cannot be relabelled. The `**Withdrawn:**` line is review-only, and a `Withdrawn`
  change left in `docs/changes/` still passes. Constitution C3 and C8 record this and stay
  `partial`. (#67)
- `spec-lint` checks the successor of a superseded ADR. `superseded by ADR-NNNN` fails when no
  other ADR has that number, or when that ADR is `proposed` or `rejected`, so a decision cannot be
  retired in favour of one that was never written or never accepted. `/adr accept supersedes`
  already leaves both ADRs in a state that passes. Constitution C4 records it and stays
  `partial`. **If it fails after an upgrade,** correct the number in the old ADR and its registry
  row, or restore the missing file. Accept a successor that is still `proposed` with `/adr accept`.
  If it was `rejected`, name the ADR that did replace the old one, or correct the old one's
  status. (#71)

### Fixed

- Template comments no longer point at things that are gone: the "Master Prompt MP-0x" next
  steps now name the current commands, the brief uses the `[OPEN - REQUIRES INPUT]` marker,
  and the backlog says delivered tasks move to `docs/plan/archive/`. The Cursor rule, the
  issue form link and `CONTRIBUTING.md` lose an old principle count, phase count and path.
  (#63)
- `docs/design/design.md`, `prompts/design.md` and `tests/README.md` no longer claim that
  `spec-lint` checks fonts, enforces the anti-patterns or makes scenarios pass. It warns on
  six-digit hex colors under `src/`, and checks that cited `@AC-` ids exist. (#63)
- `/adr accept`, `/adr reject` and `/adr deprecate` write their line inside
  `## Status history` when an ADR keeps the template's comment. The comment names that
  heading, so the line landed above the section. An ADR that has the comment but no section
  is now reported as missing it. (#66)

## [0.2.0] - 2026-11-26

`spec-lint` grows from presence checks into the enforcement the constitution's `Status`
column describes: process mode, the change lifecycle, ADR acceptance, scaffold
placeholders, resolving Spec References, the PR template and canonical headings - each
covered by `node --test` fixtures. **Two changes are breaking**; each entry under Changed
says how to migrate.

### Added

- Diff-aware `spec-lint` checks: on a pull request the workflow passes the changed paths as
  `CHANGED_FILES`; local runs leave it unset and those checks are skipped. (#46)
- `spec-lint` blocks merging an ADR that is still `proposed`, and an ADR's front-matter
  `status` must be one of the lifecycle states. It cannot tell who accepted an ADR, so a
  status edited by hand passes; the required review is the gate for that. `adr-status` now
  updates the registry row too, then dispatches `spec-lint` on the PR branch, because its
  workflow-token commit does not trigger `pull_request` (other required checks are not
  re-run; see `docs/repo-setup.md` §6). Constitution C4 records the new coverage and stays
  `partial`. (#47)
- `spec-lint` fails a filled-in project whose required documents, `SPEC_VERSION.md` or active
  change directories still carry the scaffold's own placeholder markers (`[Product Name]`,
  `[Name]`, `[Task Title]`, `[Title]`, `[Date]`, `[x.x]`; `[name]` or a `YYYY-MM-DD` date as a
  table cell or after a `**Label:**`). It is a fixed list, not every template hint. HTML
  comments, fenced and inline code, and links (including reference-style ones) are ignored,
  so prose does not trip it; fences are read as GitHub renders them. Constitution C1 records
  it. A leftover backlog template block now fails
  instead of silently switching the task checks off. (#48)
- The relationship between the spec's Revision History and `SPEC_VERSION.md` is written down
  (`SPEC_VERSION.md` → "Two version records"): the history may advance while `Draft`;
  `SPEC_VERSION.md` moves only on acceptance and amendments. `spec-lint` fails a `sustain`
  project whose two records disagree, whose `SPEC_VERSION.md` is missing, or whose records
  hold a version it cannot compare (dotted numbers, optionally `v`-prefixed), and warns under
  `greenfield` once the spec is `Accepted`. (#49)
- `CHANGE-NNNN` numbering is defined (the next free four-digit number, never a tracker id),
  and `docs/changes/README.md` gains a Change Registry. `spec-lint` fails a change directory
  not named `CHANGE-NNNN` (and any other directory under `docs/changes/` besides `archive/`),
  a change with no registry row or with a row whose Status disagrees with its `proposal.md`,
  a row whose directory is gone, and a malformed or duplicated registry ID. (#50)
- The second half of the change lifecycle is enforced. `spec-lint` fails a `Delivered` or
  `Archived` change outside `docs/changes/archive/`, an archived change that was never
  delivered or that no `SPEC_VERSION.md` Changelog row cites, a PR that archives a change
  without also changing `SPEC_VERSION.md` (the citing row at the Current Version) and the
  living spec, and a PR that deletes a change. Under `sustain`, delivering means archiving: a PR
  that edits `docs/spec/**` must archive the change it delivers - except a new
  `docs/spec/behavior/*.feature` file, which may land earlier together with the active change
  (C10); the workflow passes the added paths as `ADDED_FILES`. A
  merged change id is permanent; renumbering reads as a deletion. A change whose
  every task box is ticked while it is still active warns. The proposal's state machine
  (`Proposed → Accepted → Delivered → Archived`) is spelled out. Constitution C3 records the
  mechanics and stays `partial`: whether a folded spec edit matches its delta, and whether a
  change that shipped was ever delivered, are review-only. (#51)
- `Spec Reference` values resolve. In backlog tasks, change tasks and the PR body, a `§N` -
  both ends of a range - must be a numbered heading of `technical-spec.md` (or a section the
  named change's `spec-delta.md` touches; a change's own tasks name it implicitly), and a
  change id must be spelled `CHANGE-NNNN` and exist, active or archived. Each `§` belongs to
  the document named before it, so a `§` after another document (`data-model.md §3`) and a
  value naming neither form (`N/A`) are still accepted on presence alone, and `spec-lint`
  prints a note naming each one. Tasks and the PR body read the value the same way (a table
  cell or a `Spec Reference:` line). Constitution C1 stays `partial`. (#52)
- The `spec-lint` checks added so far are covered by `node --test` fixtures in
  `tests/integration/` (stock Node, no dependencies), which the `spec-lint` workflow runs
  before linting. (#52, #53)
- `spec-lint` enforces the PR template's structure, not just its Spec Reference row. The
  headings and placeholders are read from `.github/PULL_REQUEST_TEMPLATE.md` at runtime; a
  body that drops or demotes a heading, quotes the template in a code fence, keeps a
  placeholder, or is blank fails, naming what is missing. Ticked boxes are not required.
  Allowlisted dependency and release bots (`PR_EXEMPT_BOTS` in the workflow; `dependabot[bot]`
  and `renovate[bot]` by default) skip the PR-body checks, and a
  `spec-lint: skip-pr-template - reverts #123` line skips the structure check only (its reason
  must cite a #N; the Spec Reference still applies), each with a note. The workflow re-runs on
  `edited`, so the result follows the current description. Its cases join the `node --test`
  fixtures in `tests/integration/`, which run against a frozen copy of the template, so an
  adopter editing theirs cannot turn them red. (#53)
- `spec-lint` pins the canonical section headings of the scaffolded documents (brief, PRD,
  technical spec, API contracts, data model, design, backlog, milestones). A filled-in
  required document that renames, re-cases, re-punctuates, demotes, moves or drops one fails,
  naming what it found instead where it can (the same words at another level or under another
  section, other case or punctuation, an underlined heading, or the likeliest rename);
  sections may be added and renumbered in any number style. The list lives in
  `scripts/spec-lint.mjs`, and while the repo is a pristine scaffold spec-lint fails any
  template whose headings disagree with it, so the list cannot drift from the templates. The
  tests of that sync read the repo's own templates, so they run only while the repo is the
  untouched starter; every other test builds from frozen fixtures. (#54)
- A review standard for every pull request: `prompts/pr-review.md`, with a `/pr-review`
  wrapper. Verify each finding before reporting it, separate what blocks merge (an
  undocumented spec deviation, C2, or an edited accepted ADR, C4, as well as defects) from
  what does not, and say what was not checked. `AGENTS.md` points at it, so it is in context
  whenever a review starts. The agent drafts the review; a human posts it. (#55)

### Changed

- **Breaking:** `sdd.config.yml` must declare `process.mode` (`greenfield` | `sustain`),
  and `spec-lint` holds the project to it: `greenfield` fails on any `docs/changes/CHANGE-*`
  directory; `sustain` requires an `Accepted` technical spec and fails a PR that edits
  `docs/spec/**` without delivering a change. Constitution C3 moves from
  `unenforced` to `partial`. **Migrating:** add `mode:` under `process:` in
  `sdd.config.yml` — `greenfield` while you are still writing the spec, `sustain` if it is
  accepted and you already work through `docs/changes/`. Without it `spec-lint` fails. (#46)
- **Breaking:** the ADR Decision Registry must agree with the ADRs in both directions: each
  row's Status matches its ADR's front-matter `status` (a superseded row names the
  successor), and every row has its file. Earlier `adr-status` updated only the front matter,
  so a project that used `/adr accept` has rows still reading `Proposed`. **Migrating:**
  before upgrading, set each registry row's Status to its ADR's front-matter `status`. (#47)
- The `technical-spec.md` template starts at version `0.1`, matching `SPEC_VERSION.md`. It
  said `1.0`, so the starter shipped the very disagreement it now checks for. (#49)
- The README is brought up to date: process mode, the change registry, `/pr-review` and
  what CI actually checks. Three of its images are redrawn to match, and all of them now
  live in `.github/assets/` rather than GitHub attachment URLs, so they are versioned with
  the text. (#57, #58)

### Fixed

- `spec-lint` no longer accepts a blank or dash-only `Spec Reference` table cell, in a
  backlog task or the PR body. Its pattern captured the cell's closing pipe, so a blank cell
  read as `|` and passed the presence check. (#52)
- The `spec-lint` workflow no longer passes an empty `PR_BODY` on pushes to `main`, which a
  filled-in project would read as a PR with no Spec Reference. (#46)

## [0.1.1] - 2026-08-07

### Fixed

- Synced the optional forge-md interop contract (`docs/ecosystem/forge-md.md`) with
  forge-md `ADR-0025`: added the reserved `BEHAVIOR` kind (`docs/spec/behavior/*.feature`,
  multi) and the `@AC-`/C10 behaviour axis, and marked the sdd-starter side of the contract
  `accepted` at `1.0` (dated 2026-08-07) — closing the drift between the two mirrors. The
  contract version stays `1.0` (the kind was already part of the ratified definition). (#44)

## [0.1.0] - 2026-08-04

First public release of the SDD Starter scaffold — a plain-Markdown, zero-lock-in
foundation for Spec-Driven Development. Everything below ships in 0.1.0; later changes are
tracked against it.

This release is intentionally pre-1.0: the scaffold is complete and usable, but several
constitution clauses (C3, C6, C7) are honestly marked `unenforced`, and the constitution
itself remains `1.0 (unreleased)` pending owner sign-off. See `constitution.md`.

### Added

- **Spec-Driven Development lifecycle** — a two-mode workflow driven by `/`-commands whose
  tool-agnostic bodies live in `prompts/` and are wrapped by `.claude/commands/`. Greenfield
  bootstrap runs six phases (`/brief` → `/prd` → `/spec` + `/design` → `/adr` → `/plan` →
  `/implement`); post-MVP work runs change-based sustain (`/change`, `/amend`).
- **Behaviour-driven layer** (`docs/spec/behavior/`) — Example Mapping discovery
  (`/discover`), `@AC-`tagged Gherkin scenarios authored before code (`/acceptance`), and
  product-level `@journey` scenarios. Scenarios precede implementation, so tests derive from
  accepted behaviour rather than from the code (constitution C5/C10).
- **Project constitution** (`constitution.md`) — ten binding principles (C1–C10), each
  naming its enforcement mechanism and an honest `Status` (`automated` / `partial` /
  `review` / `unenforced`) that states how much is actually enforced today rather than
  overclaiming.
- **`spec-lint`** (`scripts/spec-lint.mjs`) — the enforcement backbone: runs on stock Node
  with zero dependencies and blocks on Spec-Reference, acceptance-criteria, ADR-index, and
  behaviour-trace violations, tagging each finding with the clause it enforces.
- **ADR framework** (`docs/adr/`) — immutable-once-accepted decision records, with the
  `adr-status` workflow managing status transitions on the PR branch.
- **Change-based sustain mode** (`docs/changes/`) — post-MVP deltas that fold into the
  living spec and archive, instead of editing accepted specs in place.
- **Multi-tool agent instructions** — a single operational source (`AGENTS.md`) imported or
  natively loaded by `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/sdd.mdc`, and
  `.github/copilot-instructions.md`, so the constitution is always in an agent's context.
- **Per-project configuration** (`sdd.config.yml`) — resolves which documents a given
  project is required to have.
- **CI workflows** — `spec-lint`, `adr-status`, and `create-followup`, plus opt-in `a11y`
  and `acceptance-tests` templates to activate against a built application.
- **Repository setup guide** (`docs/repo-setup.md`) — the GitHub settings the constitution
  assumes (branch protection, required checks, CODEOWNERS, secret scanning) written down so
  they are auditable rather than tribal.
- **Community health & templates** — `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`,
  bug-report and feature-request issue forms, a PR template, `CODEOWNERS` (shipped commented
  for adopters to fill), and this changelog.

[Unreleased]: https://github.com/Vedoma/sdd-starter/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/Vedoma/sdd-starter/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/Vedoma/sdd-starter/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/Vedoma/sdd-starter/releases/tag/v0.1.0
