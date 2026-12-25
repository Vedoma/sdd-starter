# Implementation

> Applies to **sdd-starter v0.2.0**. Lifecycle step 6 of 8 · Phase 6: Implementation · Command: `/implement TASK-XXX`

Now you write code, one task at a time. By this point the hard thinking is done and agreed, so
the question for every pull request is a simple one: **does this do what the task says, and
nothing else?**

## Goal

One merged pull request per task: the code, tests that come from the task's acceptance criteria,
and a description that lets a reviewer check both.

## When

After [Planning](./planning.md), once for each task, in the order the backlog gives. The tasks
listed under **Blocked By** come first.

## Inputs

The agent reads these on its own; your job is to make sure they are right:

- the task in `docs/plan/backlog.md`;
- the section of the spec it cites;
- the `@AC-` scenarios it cites;
- `constitution.md`.

For anything with a user interface, point it at `docs/design/design.md` too. The task's "Do Not"
list is a good place for that.

## Run it

### 1. Build the task

```bash
git switch -c feat/task-003-expiring-soon
```

```text
/implement TASK-003
```

Any other agent: *"Follow prompts/implement.md for TASK-003."*

The prompt holds the agent to four rules:

1. **Only this task.** Doing more than it asks is a defect, just like doing less (C2). If
   something is missing, the agent stops and proposes an amendment or a new task.
2. **Tests come from the acceptance criteria,** not from the code it just wrote (C5).
3. **The scenarios are the judge.** If one fails, the code is wrong. The agent may not weaken,
   delete or rewrite a scenario to get a pass. If the scenario itself is wrong, it stops and
   tells you.
4. **It checks itself** against each acceptance criterion before it says it is finished.

### 2. Choose how scenarios run

The `.feature` files are plain text until something runs them. The runner is your choice, since
it depends on your language. When the first task that cites a scenario comes up:

1. Pick a runner, such as Cucumber, Behave, pytest-bdd or Playwright with Cucumber, and record
   the choice in an [ADR](./decisions.md).
2. Put the step definitions in `tests/acceptance/`.
3. Rename `.github/workflows/acceptance-tests.yml.example` to `acceptance-tests.yml`, fill in
   the steps for your stack, and make it a required check.

Automate the scenarios that tasks cite. You do not have to automate every scenario you write.

### 3. Review it, then merge it

Read the diff yourself, or have it reviewed first; see
[Review a pull request](./reviewing-pull-requests.md). Merge when a person has approved it.

### 4. Close the task

Set its Status to `Done`, update the Backlog Status Summary, and tick its criteria. You can do
this in the same pull request. When a milestone is finished, move its tasks to a file in
`docs/plan/archive/`.

## What you get

- Code in `src/`, and tests in `tests/unit/`, `tests/integration/` and `tests/acceptance/`.
- A pull request that says what it implements, criterion by criterion.

## Your review

You cannot read every line an agent writes as closely as you would read your own. Spend your
attention where it counts:

- **Start with the tests.** Does each acceptance criterion have one? Would it fail if the
  feature were broken?
- **Look for extras.** A helper nobody asked for, a new option, a "while I was here" fix. Take it
  out, or make it a task.
- **Look at the scenarios.** In an implementation pull request, a changed `.feature` file is a
  warning sign.
- **Read the Spec Deviations table.** Empty is fine if it is true. A difference from the spec
  that is not listed there is a defect, and it blocks the merge.
- **Then the code,** starting with whatever would hurt most if it were wrong: data, security,
  money.

## Open the pull request

Fill in every part of `.github/PULL_REQUEST_TEMPLATE.md`. From Pantry's TASK-003:

```markdown
### References

| Field | Value |
|-------|-------|
| **Spec Reference** | §2.2 |
| **Task Reference** | TASK-003 |
| **ADR Reference** | N/A |
| **Milestone** | M1 |

---

### What This PR Implements

The expiring-soon list (§2.2): active items that expire today or within three days, and
active items already past their date, soonest first.

---

### Acceptance Criteria — Verified by This PR

- [x] Items expiring today through three days from now are listed, soonest first
- [x] Active items past their date are listed first and marked "Expired"
- [x] With nothing to list, the page says nothing needs using yet
```

Tick a box only for something you verified. `spec-lint` does not require ticks, precisely so
that nobody ticks a box to please it.

**If the code differs from the spec,** add a row to the Spec Deviations table and say whether the
spec has to change. If it does, that is an [amendment](./amendments.md) or, in `sustain` mode, a
[change](./changes.md).

**What `spec-lint` checks at this step:**

- the body has every heading of the template, and none of its placeholders (C1);
- the Spec Reference points at a real section or change (C1);
- with `capabilities.ui` on, a colour such as `#B3261E` written directly in `src/` gets a warning
  (C2).

**What it does not check:** whether your code works. `spec-lint` never runs your tests or compares
the code with the spec. That takes your own test workflow, made a required check, and a reviewer.
See the checklist in [`docs/repo-setup.md`](../../docs/repo-setup.md).

## Common problems

**The pull request body was written from memory.** This is the most common failure when an agent
opens the pull request, because `gh pr create --body` skips GitHub's template:

```text
error   [C1] the PR body is missing 9 sections of .github/PULL_REQUEST_TEMPLATE.md: "## Spec Compliance Checklist", "### References", ...
```

Copy the template, fill it in, and edit the description. The check runs again by itself when you
save.

**Placeholders are left in the body.** Replace them, or delete the example rows that do not apply:

```text
error   [C1] the PR body still carries .github/PULL_REQUEST_TEMPLATE.md placeholders "TASK-[XXX]", "ADR-[XXXX]", "M[X]", ...
```

`` `[your test command]` `` counts as well, once you tick that line.

**You need to revert a pull request.** A pure revert may skip the template with a visible line in
its body, `spec-lint: skip-pr-template - reverts #123`. It still needs a Spec Reference.

**A hardcoded colour is only a warning.** It covers six-digit hex colours in style and script files
under `src/`. Named colours, `rgb()` and font names are not detected, although `design.md` suggests
that fonts are. Review catches the rest.

**The task turns out to be too big.** Stop, split it in the backlog, and build the first part. Half
a task in one pull request and half in another leaves neither of them reviewable.

## Next

- More tasks in the backlog? Repeat this step.
- Milestone finished? Plan the next one with [Planning](./planning.md).
- First version shipped? [Switch to sustain mode](./sustain.md).
