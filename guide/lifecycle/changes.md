# Changes

> Applies to **sdd-starter v0.2.0**. Lifecycle step 8 of 8 · Sustain mode · Command: `/change`

In `sustain` mode the spec describes the product **as it is today**. A change describes how it
will be different: why, which sections, and which tasks get you there. You agree on the change,
build it, and only then fold it into the spec. The change is then archived as the record of why
the spec looks the way it does.

## Goal

Something new or different is live, the spec describes it, and `docs/changes/archive/` says why.

## When

The project is in [sustain mode](./sustain.md), and you want to change what the product does or
how it is built. A bug fix that makes the code match the spec needs no change: the spec was right
all along.

A change goes through three stages, usually in three or more pull requests:

| Stage | What happens | The change's status |
| --- | --- | --- |
| **1. Propose** | Write down why, what and which tasks | `Proposed`, then `Accepted` |
| **2. Build** | Implement the tasks, one pull request each | `Accepted` |
| **3. Deliver** | Fold the change into the spec, bump the version, archive | `Archived` |

`Delivered` exists as a status between the last two. Because delivering and archiving happen in the
same pull request, you will normally go straight to `Archived`.

## Inputs

- What you want to change, and why. Evidence helps.
- The current spec under `docs/spec/`.
- The template, `docs/changes/CHANGE-0000-template/`.

## Run it

### 1. Propose

```bash
git switch -c change/0001-reminder-lead-time
```

```text
/change Let the household choose to be reminded 1, 2 or 3 days ahead. In January, 7 of the
11 items we threw away had been in a reminder the day before.
```

Any other agent: *"Follow prompts/change.md for this change: …"*

The agent creates `docs/changes/CHANGE-0001/` and adds a row to the **Change Registry** in
`docs/changes/README.md`. The number is the next free one across active and archived changes. It is
never the number of an issue or pull request.

If behaviour changes, the new scenarios go into a **new** file, such as
`docs/spec/behavior/reminder-lead-time.feature`, in this same pull request. Existing scenarios stay
untouched until delivery. If the behaviour is unclear, run `/discover` first and keep its map in the
change's folder, as `docs/changes/CHANGE-0001/discovery.md`.

When the proposal is agreed, set its status to `Accepted` in **both** `proposal.md` and the
registry, and merge.

### 2. Build

Work through the change's `tasks.md` as you would the backlog; see
[Implementation](./implementation.md). `/implement` looks for tasks in `docs/plan/backlog.md`, so
tell it where to find this one:

```text
/implement TASK-005, which is in docs/changes/CHANGE-0001/tasks.md
```

Do not touch the existing spec yet. Until the change is delivered, it still describes the product
as it was.

### 3. Deliver

When the change has shipped, **one** pull request does all of this:

- [ ] Apply `spec-delta.md` to `docs/spec/`, and to `docs/design/` if the change has a `design.md`.
- [ ] Mark each changed section with `<!-- AMENDED: AMEND-2027-02-10-1 -->`.
- [ ] Add a Revision History row to the technical spec, and update its header.
- [ ] In `SPEC_VERSION.md`, update the Current Version and add a Changelog row that names
      `CHANGE-0001`, both at the new version.
- [ ] Update or remove any existing scenario that the change makes untrue.
- [ ] Move the directory: `git mv docs/changes/CHANGE-0001 docs/changes/archive/CHANGE-0001`.
- [ ] Set the status to `Archived` in `proposal.md` and in the registry, and fill in the registry's
      **Delivered In**.

There is no separate command. [`/amend`](./amendments.md) covers the version records; ask your agent
for the rest:

```text
Deliver CHANGE-0001: follow "Deliver" in docs/changes/README.md and the Amendment Process in
SPEC_VERSION.md. Bump the spec to 1.2.
```

## What you get

**After proposing,** a directory with three files, or four if the change touches the UI:

| File | What it holds |
| --- | --- |
| `proposal.md` | Why, the scope (and what is **not** included), the affected sections, the risks |
| `spec-delta.md` | The sections to change, marked `ADDED`, `MODIFIED` or `REMOVED` |
| `tasks.md` | The tasks, with the same rules as the backlog; ids continue its sequence |
| `design.md` | The same kind of delta for the design spec; delete it if you do not need it |

From Pantry's `spec-delta.md`:

```markdown
## ADDED - §2.4 Household settings

- **Responsibility:** Stores how many days ahead the household is reminded: 1, 2 or 3 (`@AC-lead-time-1`)

## MODIFIED - §2.3 Reminder job

**Before:** emails both members the active items that expire tomorrow
**After:** emails both members the active items that expire in exactly the number of days set in §2.4
```

**After delivering,** a spec that describes the product again, and one line in each log:

```markdown
| 1.2 | AMEND-2027-02-10-1 | 2027-02-10 | Sam Rivera | CHANGE-0001: choose how early to be reminded | TASK-004, TASK-005 |
```

```markdown
| CHANGE-0001 | Choose how early to be reminded | Archived | 1.2 |
```

## Your review

**The proposal:**

- **Is the reason evidence, or only a wish?** Pantry's says 7 of 11 wasted items had been in a
  reminder.
- **Does the scope say what is left out?** That sentence saves you from a second change hiding inside
  the first.
- **Is each "Before" quoted exactly** from today's spec? If it is not, the change was written against
  something else.
- **Can it be undone** if it turns out to be a mistake?

**The delivery:**

- **Does the spec now say what the delta said?** Compare them side by side. `spec-lint` cannot tell,
  and this is the most important check on this page.
- **Did the build drift from the proposal?** If so, fold in what was really built, and say so in the
  pull request.

## Open the pull request

| Pull request | Spec Reference |
| --- | --- |
| Proposal | `CHANGE-0001 §2.3, §2.4` |
| Each task | `CHANGE-0001 §2.3, §2.4`, or the sections it implements |
| Delivery | `CHANGE-0001 §2.3, §2.4` |

A section that the delta adds, like §2.4 here, resolves even before it is in the spec, as long as the
reference names the change.

**What `spec-lint` checks at this step (C3, C8):**

- the directory is named `CHANGE-NNNN` and has exactly one registry row, with the same status;
- the change's documents have no scaffold placeholder left, and its tasks have a Spec Reference and
  at least two acceptance criteria;
- the existing spec is edited only in a pull request that delivers a change;
- that pull request archives the change, edits `docs/spec/` or `docs/design/`, and changes
  `SPEC_VERSION.md` with a row for the change at the Current Version;
- a change is never deleted.

**What it does not check:** whether the spec edit matches the delta, whether a change that shipped was
ever delivered, and whether the `@AC-` ids in `tasks.md` exist. It checks those citations only in the
backlog.

## Common problems

**The delivery fails with several errors at once.** They usually point at one forgotten step. This is
Pantry's result with the spec edited and the directory moved, but nothing else done:

```text
error   [C3] docs/spec/technical-spec.md Revision History is at 1.2, but SPEC_VERSION.md Current Version is 1.1 - in sustain mode every amendment bumps both in the same PR (see SPEC_VERSION.md, "Two version records")
error   [C8] docs/changes/archive/CHANGE-0001 is archived, but its proposal.md says "Accepted" - only a Delivered change is archived
error   [C3] docs/changes/archive/CHANGE-0001 is archived, but SPEC_VERSION.md has no Changelog row referencing CHANGE-0001 - delivering a change records its amendment and version bump there (SPEC_VERSION.md, "Amendment Process")
error   [C3] this PR archives CHANGE-0001 without changing SPEC_VERSION.md - delivery adds its Changelog row and version bump in the same PR
```

Work through the checklist in [Deliver](#3-deliver).

**A warning says every task is ticked.** The change is built but not delivered:

```text
warning [C3] docs/changes/CHANGE-0001: every task box in tasks.md is ticked, but the change is still Accepted - if it has shipped, deliver it (fold the delta, bump SPEC_VERSION.md, archive); if not, untick what is not done
```

Take it seriously. An undelivered change means that the spec is out of date, and nothing but this
warning will tell you.

**The registry and the proposal disagree.** The status is written in two places, `proposal.md` and the
registry. Change both.

**You decided not to do the change.** If its proposal is not merged yet, close the pull request.
Nothing is left behind. If it is merged, withdraw the change:

1. Set the status to `Withdrawn` in `proposal.md` and in the registry.
2. Under the status, add a line that says why: `**Withdrawn:** the reminder moves to CHANGE-0004.`
3. Leave the folder in `docs/changes/`. `spec-lint` v0.2.0 fails an archived change that was never
   delivered, and deleting a change fails too.
4. If the proposal already added a `.feature` file, delete that file in the next pull request that
   delivers a change. Until then `spec-lint` rejects the deletion, because it edits `docs/spec/`.

> **To update at the next release:** step 3 describes v0.2.0. After it, a withdrawn change moves to
> `docs/changes/archive/` instead, and `spec-lint` accepts it there. The C8 error quoted above then
> ends "only a Delivered or Withdrawn change is archived".

Leave the unfinished tasks unticked. If every box is ticked, `spec-lint` warns that the change looks
delivered.

**`spec-lint` warns that no backlog task cites an `@AC-` id.** This appears once you have moved every
finished task out of the backlog. It is harmless here: the scenarios are built already.

## Next

- Another change? Start again at [Propose](#1-propose).
- Something in the scaffold itself is unclear?
  [Open an issue](https://github.com/Vedoma/sdd-starter/issues).
