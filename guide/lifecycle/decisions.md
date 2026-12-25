# Decisions

> Applies to **sdd-starter v0.2.0**. Lifecycle step 4 of 8 · Phase 4: Decisions · Command: `/adr`

An Architecture Decision Record (ADR) answers the question someone will ask in a year: **why
did we do it this way?** It records one decision, the options you weighed and what the choice
costs you. Once accepted it is never edited, only replaced by a newer one.

## Goal

One accepted ADR for each real choice in the spec, linked from the section it affects.

## When

After the [Specification](./specification.md) draft is merged and before you
[accept it](./accept-the-spec.md), once for each `[ADR CANDIDATE]` in the spec. Later, at any
time, whenever a decision deserves a record.

Not every choice needs one. Write an ADR when there were at least two genuine options and
changing your mind later would be expensive.

## Inputs

- An `[ADR CANDIDATE: …]` from the spec, or a decision you name.
- `constitution.md`, the technical spec and the existing ADRs. The agent reads them first,
  because a decision may not contradict the constitution.
- The template, `docs/adr/ADR-0000-template.md`.

## Run it

### 1. Draft the ADR

**One decision, one branch, one pull request.** The `/adr` automation refuses a pull request
that changes more than one ADR.

```bash
git switch -c docs/adr-0001-sqlite
```

```text
/adr SQLite or PostgreSQL for Pantry's data
```

Any other agent: *"Follow prompts/adr.md to record the decision: SQLite or PostgreSQL for
Pantry's data."*

The agent copies the template to `docs/adr/ADR-NNNN-<title>.md` with the next free number,
sets its status to `proposed`, and adds a row to the **Decision Registry** in
`docs/adr/README.md`.

### 2. Link it from the spec

Every ADR must be referenced from the section of the technical spec it affects. In the same
pull request, replace the `[ADR CANDIDATE]` marker with the outcome and a link, and add a row
to the spec's Revision History. The spec is still a draft, so its version simply moves on:

```markdown
| Database | SQLite | 3 | One file, no server to run | [ADR-0001](../adr/ADR-0001-store-data-in-sqlite.md) |
```

```markdown
| 0.2 | 2026-12-07 | Sam Rivera | §1.2: SQLite, per ADR-0001 |
```

### 3. Accept or reject it, on the open pull request

An ADR is accepted **before** it is merged, by a person and never by the agent that wrote it.
A maintainer with write access comments on the pull request:

| Comment | Effect |
| --- | --- |
| `/adr accept` | `proposed` → `accepted`; the commenter joins `decision-makers` |
| `/adr accept supersedes ADR-0001` | Accepts this ADR and marks ADR-0001 as superseded by it |
| `/adr reject "too expensive to host"` | `proposed` → `rejected`, with the reason |
| `/adr deprecate "no longer used"` | `accepted` → `deprecated`, with the reason |

This is a GitHub comment, not the Claude Code command of the same name. The
[`adr-status`](../../.github/workflows/adr-status.yml) workflow picks it up, updates the
file's status and history and the registry's Status cell, commits to the pull request's
branch, and runs `spec-lint` again. It never merges.

**Comment first, approve second.** The workflow's commit is a new commit on the branch. With
"dismiss stale approvals" on, as [Set up your project](./set-up.md#5-protect-main)
recommends, it cancels an approval given before it.

A rejected ADR is worth merging too: it stops the same debate from starting again.

## What you get

`docs/adr/ADR-0001-store-data-in-sqlite.md`. After acceptance, Pantry's begins:

```markdown
---
status: 'accepted'
date: 2026-12-08
decision-makers: [sam-rivera, alex-kim]
---

# ADR-0001: Store data in SQLite

## Status history

- 2026-12-07 - proposed by @sam-rivera
- 2026-12-08 - accepted by @alex-kim (#8)
```

and its registry row reads:

```markdown
| ADR-0001 | Store data in SQLite | accepted | 2026-12-07 | sam-rivera | |
```

The workflow keeps the row's **Status** in step, and **Superseded By** when an ADR replaces
another. The Date and Deciders cells stay as you wrote them.

The required sections are Status history, Context, Decision, Consequences, Compliance and
References. Considered Options is recommended.

## Your review

- **The options are genuine.** At least two, each with a fair reason for and against. An
  option nobody would choose is there to make the winner look good.
- **The decision comes first and does not hedge.** "Pantry stores its data in one SQLite
  file", not "we lean towards SQLite".
- **The negatives are real.** Every decision costs something. Pantry's costs a daily backup
  and the ability to run on two machines.
- **Compliance names a mechanism.** What will stop someone from quietly undoing this in six
  months? A lint rule, a CI job, or a line on the review checklist. "We agreed" is not one.
- **It covers one decision.** A choice of database and a choice of hosting are two ADRs.

## Open the pull request

| Field | Value |
| --- | --- |
| **Spec Reference** | The section the decision affects, such as `§1.2` |
| **Task Reference** | `N/A` |
| **ADR Reference** | `ADR-0001` |

**What `spec-lint` checks at this step (C4):**

- every ADR has a registry row, and every row has its file;
- the row's Status matches the file's;
- the status is one of `proposed`, `accepted`, `rejected`, `deprecated` or
  `superseded by ADR-NNNN`;
- **on a pull request only,** no ADR it changes is still `proposed`.

The last rule means the check is **red until someone accepts or rejects the ADR**. That is
intended:

```text
error   [C4] docs/adr/ADR-0001-store-data-in-sqlite.md is still status: 'proposed' - an ADR is accepted or rejected on its open PR, before merge: a maintainer comments /adr accept (or /adr reject "<reason>"); see docs/adr/README.md
```

A local run compares nothing with `main`, so it passes.

**What it does not check:** who accepted the ADR, and whether an accepted one was edited
afterwards. Both pass. Only a required review of `docs/adr/`, through CODEOWNERS, protects
them. Never change a status to `accepted` by hand, and never ask an agent to.

## Common problems

**Nothing happens after `/adr accept`.** The command must be the **first line** of the
comment, with nothing else on that line. Anything else is ignored without a reply.

**The workflow replies that it cannot help.** The commenter needs write access, and the pull
request's branch must be in the same repository, because the workflow cannot push to a fork.

**"ADR auto-status needs exactly one changed ADR file".** The pull request changes more than
one ADR, or none. Split it. You will also see this if you comment a second `/adr` command
after `/adr accept supersedes ADR-NNNN`, because the pull request then contains both files.

**Another required check is stuck on "Expected".** The workflow re-runs only `spec-lint`. For
your own required checks, push an empty commit, or close and reopen the pull request.

**The decision turned out to be wrong.** Do not edit the ADR. Write a new one that explains
what changed, and accept it with `/adr accept supersedes ADR-NNNN`.

**You want to deprecate an ADR without replacing it.** `/adr deprecate` acts on the one ADR
file that the pull request changes, so it needs a pull request that already touches that file.
`[OPEN - REQUIRES INPUT]`: the scaffold does not say what that first edit should be, given
that accepted ADRs are otherwise never edited.

**In `sustain` mode, `spec-lint` rejects the link you added to the spec.** Once the project
has [switched to sustain](./sustain.md), the spec changes only when a change is delivered.
Merge the ADR alone, and add the link in the pull request that delivers the related
[change](./changes.md).

## Next

- More `[ADR CANDIDATE]`s in the spec? Repeat this step for each one.
- All settled? [Accept the spec](./accept-the-spec.md).
