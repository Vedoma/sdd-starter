# Planning

> Applies to **sdd-starter v0.2.0**. Lifecycle step 5 of 8 · Phase 5: Planning · Command: `/plan`

Planning cuts the accepted spec into tasks small enough to build and review one at a time. A
good task is a complete instruction: which part of the spec it implements, how you will know it
is done, and what it must leave alone.

## Goal

`docs/plan/backlog.md` lists the work in an order you can follow, and every task cites the
spec. If you want a phased roadmap, `docs/plan/milestones.md` describes it.

## When

After you [accept the spec](./accept-the-spec.md); `/plan` requires that. Then again whenever
the backlog runs out while you are still building the first version. Once the project is in
`sustain` mode, tasks live with their [change](./changes.md) instead.

| Document | Required |
| --- | --- |
| `docs/plan/backlog.md` | Always |
| `docs/plan/milestones.md` | When `process.milestones` is on |

## Inputs

- `docs/spec/technical-spec.md`, accepted.
- The scenarios in `docs/spec/behavior/`, for the `@AC-` ids that tasks cite.
- Your priorities. The spec says what to build; you decide what comes first.

## Run it

```bash
git switch -c docs/plan
```

```text
/plan First milestone only: add an item, see what expires, get the reminder.
```

Any other agent: *"Follow prompts/plan.md to plan the first milestone from
docs/spec/technical-spec.md."*

The prompt always mentions `milestones.md`. If `process.milestones` is off and you do not want
the document, say so.

Plan one milestone at a time. Tasks written for work that is months away will be wrong by the
time you reach them.

## What you get

Tasks in `docs/plan/backlog.md`, grouped by milestone. One of Pantry's:

```markdown
### TASK-003: List what expires in the next three days

| Field | Value |
|-------|-------|
| **Spec Reference** | §2.2 |
| **ADR Reference** | — |
| **Milestone** | 1 |
| **Priority** | P0 |
| **Effort** | M |
| **Blocked By** | TASK-002 |
| **Assigned To** | AI, reviewed by Sam |
| **Status** | To Do |

**Context:**
The first page answers one question: what should we use first?

**Acceptance Criteria:**
- [ ] Items expiring today through three days from now are listed, soonest first
- [ ] Active items past their date are listed first and marked "Expired"
- [ ] With nothing to list, the page says nothing needs using yet

**Acceptance Scenarios:**
- `@AC-expiry-1`, `@AC-expiry-2`, `@AC-expiry-3`

**Do Not:**
- Add filters, sorting options or a full item list
- Hardcode colours; use the tokens in `docs/design/design.md` §2
```

What each part is for:

| Part | Why it is there |
| --- | --- |
| **Spec Reference** | Says which section of the spec the task implements. No reference, no task. |
| **Acceptance Criteria** | Two to five statements that are plainly true or false. The tests come from these. |
| **Acceptance Scenarios** | The `@AC-` scenarios that must pass. The task cites them; it never invents them. |
| **Do Not** | The fence. An agent builds what seems useful unless you tell it where to stop. |
| **Blocked By** | Keeps the order honest. |

Task ids are sequential across the whole project and never reused. Changes made later continue
the same sequence.

### Writing a Spec Reference

`spec-lint` checks that the reference points at something real, if you write it in a form it
can resolve:

| Form | Example | Resolved? |
| --- | --- | --- |
| A numbered section of the technical spec | `§2.2` | Yes |
| Several sections, or a range | `§2.3, §8` or `§3-5` | Yes; for a range, both ends |
| A change (in `sustain` mode) | `CHANGE-0001 §2.3` | Yes |
| A section of another document | `data-model.md §2` | No, accepted as written |
| Anything else | `N/A - housekeeping` | No, accepted as written |

For the last two, `spec-lint` prints a note that the reference is "presence-only". Prefer the
forms it can check.

## Your review

- **Each task fits in one sitting.** The template says one to four hours. If you cannot review
  the resulting pull request in one go, split the task.
- **Each criterion can be checked by someone else.** "Works well on mobile" cannot. "Usable one-
  handed at 375 px wide" can.
- **Every scenario is claimed by a task.** `spec-lint` finds a task that cites a scenario that
  does not exist. It does not find a scenario that no task cites, unless none are cited at all.
- **The "Do Not" list names the likely temptation.** What would a keen developer add here?
- **The order works.** Start with a milestone 0 that gives you an app that runs, a test command
  and CI. Until a workflow runs your tests, no check does: the scaffold's CI runs only
  `spec-lint`.
- **Nothing in the plan is new.** A task that needs something the spec does not say is a gap in
  the spec. Close it with an [amendment](./amendments.md) first.

## Open the pull request

Use the sections the plan covers as the Spec Reference, or `§1-10`.

**What `spec-lint` checks at this step:**

- every task has a Spec Reference, and it resolves where it can (C1);
- every task has at least two acceptance criteria, written as checkboxes (C5);
- every `@AC-` id cited in the backlog belongs to a real scenario (C10);
- no scaffold placeholder is left, and the two headings **Dependency Graph** and **Backlog
  Status Summary** are still there (C1).

A backlog with one of each mistake gets:

```text
error   [C5] docs/plan/backlog.md: TASK-002 has 1 acceptance criteria (need >=2)
error   [C1] docs/plan/backlog.md: TASK-003 Spec Reference §2.7 is not a section of docs/spec/technical-spec.md
error   [C1] docs/plan/backlog.md: TASK-004 has no filled Spec Reference
error   [C10] docs/plan/backlog.md cites @AC-expiry-9, but no scenario under docs/spec/behavior/ defines it (dangling trace - fix the id, or add/restore the scenario)
```

**What it does not check:** the upper limit of five criteria, whether a "Do Not" list exists,
whether the cited section covers the task, and whether the order makes sense.

## Common problems

**Tasks with missing criteria pass.** While `[Task Title]` or `[Product Name]` appears anywhere
in the backlog, `spec-lint` reports that placeholder and skips the checks on **every** task in
the file. Delete the template block, then run it again.

**The plan has one task per file or per function.** Tasks follow the spec, not the code. Ask the
agent to cut the work so that each task delivers something you can check.

**The template says closed tasks stay in the backlog.** Its opening comment does, but
`docs/changes/README.md` says delivered tasks move to `docs/plan/archive/`, and constitution C8
refers to the same move. Follow the second: the active backlog should show only open work.
`spec-lint` checks neither.

## Next

[Implementation](./implementation.md): build the first task with `/implement TASK-001`.
