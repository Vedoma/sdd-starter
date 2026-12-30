# Switch to sustain mode

> Applies to **sdd-starter v0.2.0**. Lifecycle step 7 of 8 · No command

A project is always in exactly one of two modes. `greenfield` is for building the first
specification. `sustain` is for changing it safely afterwards: every change to the accepted spec
starts as a proposal and reaches the spec only when it ships. Switching is one line in
`sdd.config.yml`, and there is no way back.

## Goal

`process.mode` is `sustain`, and from now on the spec changes only by delivering a
[change](./changes.md).

## When

The hard requirement is that the technical spec is **accepted and merged**. `sustain` is meant
for a project whose first version has shipped, or for an
[existing codebase](./set-up.md#existing-codebase) whose spec you have just written.

| | `greenfield` | `sustain` |
| --- | --- | --- |
| How the spec changes | You edit it; once accepted, with an [amendment](./amendments.md) | Only by delivering a [change](./changes.md) |
| What stops a silent edit | Review only | `spec-lint` fails the pull request |
| Where tasks live | `docs/plan/backlog.md` | The change's own `tasks.md` |
| Directories in `docs/changes/` | An error | One per change |

If you are still building the first version from the backlog, stay in `greenfield`. The extra
steps of a change pay off once there is something in use that a careless edit could break.

## Inputs

- `docs/spec/technical-spec.md` with `**Status:** Accepted` on `main`.
- `SPEC_VERSION.md` at the same version as the spec's newest Revision History row.

## Run it

First, finish what is open. After the switch, a pull request that edits `docs/spec/` without
delivering a change fails, including one you opened before it. Merge or close those.

Then change one line, on its own branch:

```bash
git switch -c chore/sustain
```

```yaml
process:
  mode: sustain
```

Run `node scripts/spec-lint.mjs`. What was only a warning in `greenfield`, such as two version
records that disagree, is now an error. Better to see it here than in your first change.

## What you get

A project in which `spec-lint` guards the accepted spec. In practice:

- **Everything under `docs/spec/` is protected:** the technical spec, the data model, the API
  contracts and the scenarios. The one exception is a **new** `.feature` file, which may land
  early, because behaviour is agreed before it is built. Its pull request must also touch an
  active change. `spec-lint` accepts any active change, so review has to check that it is the
  right one.
- **`docs/design/` is not protected by `spec-lint`.** Send design changes through a change
  anyway; only review will notice if you do not.
- **ADRs still work,** but the link from the spec has to wait for a delivery. See
  [Decisions](./decisions.md#common-problems).

## Your review

- Is the spec's status `Accepted`, and was it accepted in an **earlier** pull request?
- Does this pull request change only the mode?
- Does everyone who works on the project know that spec edits now start with `/change`?

## Open the pull request

The Spec Reference is, for example, `N/A - process mode switch`.

**What `spec-lint` checks at this step (C3):** the spec is `Accepted`, both version records agree,
and the pull request does not touch `docs/spec/`.

## Common problems

**The switch and a spec edit are in the same pull request.** It fails, even if the edit is the
acceptance itself:

```text
error   [C3] this PR edits the living spec (docs/spec/technical-spec.md) without delivering a change - in sustain mode docs/spec/** changes only in the PR that folds a change's delta in and moves it to docs/changes/archive/ (docs/changes/README.md, "Deliver"); ...
```

Accept the spec in one pull request, and switch in the next.

**You want to go back to `greenfield`.** Once a change has been archived you cannot: `spec-lint`
fails on archived changes in that mode. For a large new area, open a change, or several.

**`spec-lint` rejects a Discovery map.** `/discover` saves its map, the notes from the
conversation, under `docs/spec/behavior/discovery/`. In `sustain` mode a pull request may add only
new `.feature` files to `docs/spec/`, so the map fails. Keep it in the change's folder instead:

```text
/discover reminder-lead-time, and save the map as docs/changes/CHANGE-0001/discovery.md
```

Point `/acceptance` at that file too, because it looks for the map in the usual place. The scenarios
still go to `docs/spec/behavior/`.

## Next

[Changes](./changes.md): propose, build and deliver your first change.
