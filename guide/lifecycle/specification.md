# Specification

> Applies to **sdd-starter v0.2.0**. Lifecycle step 3 of 8 · Phase 3: Specification · Commands: `/acceptance`, `/design`, `/spec`

This step turns requirements into the documents that code is written against. It produces up
to three kinds: acceptance scenarios (how the product behaves), a design spec (how it looks),
and the technical spec (how it is built). The technical spec is the **single source of
truth**: from here on, every task and pull request cites one of its sections.

It is also where `spec-lint` starts checking your project for real, so the **order** in which
you merge these documents matters.

## Goal

A complete draft of the specification on `main`, with `spec-lint` out of scaffold mode and
passing. It stays a `Draft` until its open decisions are made; see
[Accept the spec](./accept-the-spec.md).

## When

After [Requirements](./requirements.md) is merged. What you need depends on `sdd.config.yml`:

| Document | Command | Needed when |
| --- | --- | --- |
| `docs/spec/behavior/<capability>.feature` | `/acceptance <capability>` | `capabilities.behavior` is on |
| `docs/design/design.md` | `/design` | `capabilities.ui` is on |
| `docs/spec/technical-spec.md` | `/spec` | always |
| `docs/spec/data-model.md` | `/spec` | `capabilities.data` is on |
| `docs/spec/api-contracts.md` | `/spec` | `capabilities.api` is on |

### Merge the technical spec last

`spec-lint` leaves scaffold mode the moment `docs/spec/technical-spec.md` no longer contains
`[Product Name]`. From that commit it checks **every** document your configuration requires,
all at once. If the technical spec is the first document you merge, its pull request fails for
all the others. This is Pantry's result with the spec filled in and everything else still a
template (shortened):

```text
error   [C10] capabilities.behavior is on but no behavioural scenarios exist - add docs/spec/behavior/<capability>.feature (see docs/spec/behavior/README.md)
error   [C1] docs/plan/backlog.md: unfilled scaffold placeholders "[Product Name]" (line 1), "[x.x]" (lines 16, 153), ...
error   [C1] docs/design/design.md: unfilled scaffold placeholders "[Product Name]" (line 1), "YYYY-MM-DD" (line 20) - fill them in; ...
error   [C1] docs/spec/data-model.md: unfilled scaffold placeholders "[Product Name]" (line 1), ...
error   [C1] SPEC_VERSION.md: unfilled scaffold placeholders "YYYY-MM-DD" (lines 15, 66), "[Name]" (lines 16, 66) - fill them in; ...

spec-lint: 7 error(s), 0 warning(s)
```

So work in this order, with one pull request for each line:

1. **Scenarios** (`/acceptance`), one pull request per capability.
2. **Design spec** (`/design`).
3. **Technical spec** (`/spec`), together with the data model and API contracts, an empty
   backlog, and `SPEC_VERSION.md` filled in.

The order matters for one more reason: behaviour is agreed before anyone specs how to build
it. Neither of the first two prompts needs a finished spec, and `spec-lint` passes on Pantry's
documents after every step.

## Inputs

- `docs/product/prd.md`, accepted, and `docs/product/brief.md`. Without a PRD, use the brief and
  your own requirements; see
  [Working without a PRD](./set-up.md#working-without-a-prd).
- The Discovery maps, if you made any. `/acceptance` treats them as its main source.
- [`docs/spec/behavior/gherkin-guidelines.md`](../../docs/spec/behavior/gherkin-guidelines.md):
  how to phrase a scenario. `/acceptance` loads it for you.
- Your own technical preferences. `/spec` asks before it chooses any technology that the PRD
  does not already fix.

## Run it

### 1. Acceptance scenarios

Skip this if `capabilities.behavior` is off.

```bash
git switch -c docs/acceptance-expiry
```

```text
/acceptance expiry
```

Any other agent: *"Follow prompts/acceptance.md for the capability `expiry`."*

The agent turns the examples you agreed on into scenarios in
`docs/spec/behavior/expiry.feature`. Each one is a single acceptance criterion with a
permanent id, `@AC-<capability>-<n>`. It writes no code and no test runner: this is the
agreement on behaviour, made before anyone decides how to build it.

Repeat for each capability with user-facing behaviour. Cover the happy paths and the critical
rules, not every edge case.

### 2. Design spec

Skip this if `capabilities.ui` is off.

```text
/design
```

Any other agent: *"Follow prompts/design.md to fill docs/design/design.md."*

### 3. Technical spec

```bash
git switch -c docs/spec
```

```text
/spec
```

Any other agent: *"Follow prompts/spec.md to fill docs/spec/technical-spec.md, and
docs/spec/data-model.md."* Name `api-contracts.md` too if the project has an API.

Before you open this pull request, prepare the two files that `spec-lint` will start checking
with it:

**`docs/plan/backlog.md`: empty it, but keep it.** Tasks come in
[Planning](./planning.md), after the spec is accepted. Until then, fill in the header, delete
the sample milestones and tasks, and keep the two headings `spec-lint` requires:

```markdown
# Implementation Backlog: Pantry

**Spec Version:** 0.1 | **Last Updated:** 2026-12-04

No tasks yet: `/plan` adds them once the technical spec is accepted.

---

## Dependency Graph

None yet.

---

## Backlog Status Summary

| Status | Count |
|--------|-------|
| To Do | 0 |
| In Progress | 0 |
| Done | 0 |
| Blocked | 0 |
```

**`SPEC_VERSION.md`: fill in the date and the owner,** in the Current Version table and in the
first Changelog row. Leave the version at `0.1` and the status at `Draft`. That file moves only
when the spec is accepted.

> **To update at the next release:** these two steps describe v0.2.0. After it, `/spec` prepares both
> files itself, and `docs/plan/milestones.md` too when `sdd.config.yml` requires it. It asks you who
> owns the spec. Check the result instead of editing the files by hand.

## What you get

**Scenarios** that a human can read and a machine can run. From Pantry's `expiry.feature`:

```gherkin
  Background:
    Given today is 10 December

  @AC-expiry-2
  Scenario: Expired food stays listed until someone deals with it
    Given the pantry holds "Cream" that expired on 9 December
    When Sam looks at what expires soon
    Then "Cream" is listed first
    And it is shown as expired
```

**A design spec** with eight sections. The two that later steps lean on most are **Design
Tokens** (every colour, font and spacing value, by name) and **Anti-patterns** (what
generated UI must never do).

**A technical spec** with ten numbered sections. The numbers are addresses: `§2.2` in a task
or a pull request means the heading numbered 2.2 in this file. From Pantry's:

```markdown
### 2.2 Expiring-soon list

- **Responsibility:** Lists active items that expire today or within the next three days, and
  active items already past their date, soonest first (`@AC-expiry-1`, `@AC-expiry-2`, `@AC-expiry-3`)
- **Interface:** The app's first page
- **State:** None; reads items on each request
```

Two kinds of marker point to work that is still open:

- `[ADR CANDIDATE: SQLite or PostgreSQL]` marks a real choice. It becomes a record in the
  [Decisions](./decisions.md) step.
- Section 9, **Open Technical Questions**, lists what nobody has answered yet, with an owner
  and a date.

## Your review

**Scenarios.** Accepting a scenario means accepting the behaviour, so read these most
carefully of all.

- Would you, as a user, agree that this is what should happen?
- Is each `Then` something a user can observe? Database rows and internal calls belong in the
  technical spec.
- Does every scenario have an `@AC-` id? Once tasks cite an id, do not rename it.
- Did the agent invent a rule? Anything that is in neither the PRD nor the Discovery map needs
  your confirmation.

**Design spec.**

- Tokens have real values. The template's `#[hex]` and `[family stack]` hints are not on
  `spec-lint`'s placeholder list, so it will not catch one you leave in.
- Section 5, **Accessibility**, names a target you intend to meet. No accessibility check runs
  until you activate one (constitution C6), so this section and your reviews are the gate.

**Technical spec.**

- Every real choice is flagged as an `[ADR CANDIDATE]`, not buried in a sentence.
- Sections that do not apply **say so** and stay. Pantry has no API, so its §3 reads "Not
  applicable". Deleting the heading fails the check.
- The remaining template hints are gone: `[Mechanism — e.g., JWT …]`, `[Read API]`, the sample
  `JWT_SECRET` row. `spec-lint` recognises only a fixed list of placeholders, and these are not
  on it.
- The links still make sense. Remove the pointer to `api-contracts.md` if you have no API.

## Open the pull request

| Pull request | Spec Reference |
| --- | --- |
| Scenarios | `N/A - Phase 3 scenarios, technical spec not written yet` |
| Design spec | `N/A - Phase 3 design spec, technical spec not written yet` |
| Technical spec | `§1-10` |

**What `spec-lint` checks at this step.** For the first two pull requests, very little: the
project is still in scaffold mode. From the technical spec's pull request on, everything:

- every required document exists, with no scaffold placeholder left in it (C1);
- each keeps the template's section headings: same English wording, case and level (C1). You
  may add sections and renumber them;
- at least one real scenario exists when `capabilities.behavior` is on; a file whose scenarios
  have no `@AC-` id gets a warning (C10);
- the pull request body follows the template, and its Spec Reference points at real sections
  (C1);
- `sdd.config.yml` declares `process.mode` (C3).

One warning is expected until [Planning](./planning.md) is done:

```text
warning [C10] behavioural scenarios exist but no backlog task cites an @AC- id - a specified behaviour that nothing plans to build (or planning is not done yet)
spec-lint: passed (1 warning(s))
```

**What it does not check:** whether the spec is right, complete, or consistent with the PRD.
That is your review.

## Common problems

**A heading was renamed or translated.** The error names the original and its best guess at the
new one:

```text
error   [C1] docs/spec/technical-spec.md is missing canonical section heading "## 9. Open Technical Questions" (renamed to "## 9. Open questions"? - keep the starter's wording) - keep the starter's section headings verbatim (English wording, case and level; section numbers may change) and add your own sections freely
```

Restore the heading. The text beneath it can be in any language.

**You are not ready to turn the checks on.** Keep the draft on its branch until it is. Do not
leave `[Product Name]` in the title to keep `spec-lint` quiet: it also switches off the checks
on every other document and on every pull request body.

**`no behavioural scenarios exist`, but you have some.** `spec-lint` looks for `*.feature`
files directly in `docs/spec/behavior/`. Files in `journeys/` do not count, and neither does a
file that still has the template's `# TEMPLATE - copy this` comment.

**The spec keeps growing.** The technical spec describes the system, not each screen or
function. Behaviour belongs in scenarios, visual rules in the design spec, tables in the data
model.

## Next

[Decisions](./decisions.md): settle each `[ADR CANDIDATE]` before you accept the spec.
