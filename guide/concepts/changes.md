# Changes and the archive

> Applies to **sdd-starter v0.2.0**.

In `sustain` mode the spec describes the product as it is today. A change describes one way in which
it will be different. The two stay apart until the change ships. Then the change goes into the spec,
and its folder goes into the archive.

## Why it works this way

Suppose you write a planned feature straight into the spec. From that day on, the spec is wrong: it
describes something that does not exist yet. A colleague or an agent who reads it cannot tell which
half is real. (In `greenfield` mode that is fine, because nothing is in use yet.)

Keeping the plan in a folder of its own solves this:

- **The spec stays true.** You can always read it as "this is how the product works".
- **The plan can be judged as a whole.** The reason, the exact differences and the tasks are
  reviewed together, before anyone builds.
- **A plan can be dropped** without rewriting the spec. Only a scenario file that it added early has
  to be removed again.

## What a change is made of

| Part | Question it answers |
| --- | --- |
| `proposal.md` | Why do this, and what is left out? |
| `spec-delta.md` | Which sections will read differently? Before and after, side by side. |
| `tasks.md` | What work gets us there? |
| `design.md`, if the user interface changes | What will look different? |

The **delta** is the heart of it. It lists sections as `ADDED`, `MODIFIED` or `REMOVED`. A reviewer
reads a dozen lines instead of comparing two versions of a long document.

A change is not a pull request. It usually takes three or more: one that proposes it, one for each
task, and one that delivers it.

## The life of a change

```text
Proposed → Accepted → Archived
```

- **`Proposed`:** written down, not agreed.
- **`Accepted`:** agreed, and being built. The spec still describes the old behaviour.
- **`Archived`:** delivered. One pull request changed the spec, raised its version, recorded the
  amendment and moved the folder.

There is a fourth status, `Delivered`, between the last two. Because one pull request does both
steps, you rarely see it.

New scenarios are the one thing that enters the spec early. Behaviour is agreed before it is built,
so a new `.feature` file is merged with the proposal or during the build, before delivery. That pull
request must also touch the change's folder, or `spec-lint` rejects it.

## The archive

Delivered changes move to `docs/changes/archive/`. They are never deleted, for two reasons:

- **They explain the spec.** The spec tells you that a household can choose 1, 2 or 3 days. The
  archived change tells you that in January, 7 of the 11 items thrown away had been in a reminder
  the day before.
- **They are out of the way.** An agent reads the active files, not the history. The current truth
  stays short, and the past is still there for anyone who asks.

Once a change is merged, its number is permanent, because tasks, pull requests and `SPEC_VERSION.md`
refer to it. A number is never borrowed from an issue tracker.

Finished backlog tasks follow the same idea and move to `docs/plan/archive/`.

## When a change does not happen

The normal way to say no is to close the proposal's pull request. Nothing was merged, so nothing is
left behind.

It is different if the proposal was already merged and the plan falls through afterwards. This
should be rare. This guide calls such a change **withdrawn**: its status says so, one line says why,
and the folder is kept. [Changes](../lifecycle/changes.md#common-problems) has the steps.

> **To update at the next release:** v0.2.0 has no official status for this, and a withdrawn change
> stays in `docs/changes/`. After it, `Withdrawn` is an official status, and the change moves to the
> archive like a delivered one.

## Two things to watch

**The gap between building and delivering.** Once the code is live and the change is not delivered,
the spec is out of date. `spec-lint` only warns, and only when every task is ticked. Deliver as soon
as the change has shipped.

**Two changes to the same section.** Both quote today's text as "before". When the first is
delivered, the second one quotes text that no longer exists. `spec-lint` does not compare the quotes
with the spec, so after each delivery, look at the changes that are still open.

## What is checked, and what is not

`spec-lint` checks the bookkeeping: the name, the registry row, and that its status matches
`proposal.md`. A delivery must edit `docs/spec/` or `docs/design/`, add a row for the change to
`SPEC_VERSION.md` at the Current Version, and archive the folder, all in one pull request. A pull
request that deletes a change fails.

It does not check whether the new text in the spec says what the delta promised, whether the version
really went up, or whether something that shipped was ever delivered. Those are for the reviewer.

## See also

- [Changes](../lifecycle/changes.md): propose, build and deliver one
- [Process modes](./process-modes.md): why this applies only in `sustain`
- [`docs/changes/README.md`](../../docs/changes/README.md): the full rules, and your registry
