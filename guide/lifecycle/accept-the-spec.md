# Accept the spec

> Applies to **sdd-starter v0.2.0**. Between Lifecycle steps 4 and 5 · No command

Accepting the spec is the moment a draft becomes a commitment. Before it, you edit the
technical spec freely. After it, every change is recorded. It takes one small pull request
that sets a status and a version in two files. The scaffold has no command for it, because
the decision is yours.

## Goal

`docs/spec/technical-spec.md` says `Accepted`, and `SPEC_VERSION.md` records the same version.

## When

After the [Specification](./specification.md) is merged and its [Decisions](./decisions.md)
are settled, and before [Planning](./planning.md): `/plan` requires an accepted spec.

`[INFERRED - CONFIRM]`: the scaffold does not say whether to accept before or after the ADRs.
Accepting after them is simpler, because each ADR adds a link to the spec, and after
acceptance every one of those edits would be an amendment.

You are ready when:

- [ ] no `[ADR CANDIDATE]` is left, or each one left is a decision you have chosen to postpone;
- [ ] no `[INFERRED - CONFIRM]` or `[OPEN - REQUIRES INPUT]` is left in `docs/spec/`;
- [ ] every question in section 9, Open Technical Questions, has an answer, or an owner and a
      date you can live with;
- [ ] everyone who has to agree has read it, scenarios included.

This finds the markers:

```bash
grep -rnE "ADR CANDIDATE|INFERRED - CONFIRM|OPEN - REQUIRES INPUT" docs/spec docs/design
```

`spec-lint` does not look for them. An accepted spec full of guesses passes.

## Inputs

- The merged draft of the technical spec, and the documents next to it.
- `SPEC_VERSION.md`. Its section "Two version records" is the rule this page follows.

## Run it

The spec's version is written in two places, which do different jobs:

| Record | What it is | When it moves |
| --- | --- | --- |
| **Revision History**, at the end of the technical spec | The document's own edit log | With every substantive edit, drafts included |
| **`SPEC_VERSION.md`** | The accepted version, and the list of amendments | On acceptance, and with every amendment after that |

While the spec was a draft they were allowed to differ: Pantry's Revision History had reached
`0.2`, while `SPEC_VERSION.md` still said `0.1`. Acceptance brings them together.

```bash
git switch -c docs/accept-spec
```

**In `docs/spec/technical-spec.md`,** change the header and add a Revision History row:

```markdown
**Version:** 1.0 | **Status:** Accepted | **Last Updated:** 2026-12-11
```

```markdown
| 1.0 | 2026-12-11 | Sam Rivera | Accepted |
```

**In `SPEC_VERSION.md`,** update the Current Version table and add a Changelog row:

```markdown
| **Spec Version** | 1.0 |
| **Status** | Accepted |
| **Last Updated** | 2026-12-11 |
```

```markdown
| 1.0 | — | 2026-12-11 | Sam Rivera | Spec accepted | — |
```

Set the same status in the other documents of the spec: `data-model.md`, `api-contracts.md`
and `design.md`, whichever you have. An agent can make these edits, but tell it to. It must
not accept a spec on its own.

The version number is your choice. `1.0` for the first accepted spec is a convention, not a
rule. Write it as dotted numbers so that `spec-lint` can compare it.

## What you get

A spec that tasks and pull requests can rely on. From now on:

- **In `greenfield` mode,** you change it through an [amendment](./amendments.md).
- **In `sustain` mode,** you change it by delivering a [change](./changes.md).

## Your review

This pull request is the last cheap moment to disagree, so review the **whole spec**, not
only the few lines that changed:

- Could someone who was not in the conversation build this?
- Does every PRD requirement have a home in the spec, or a scenario?
- Do the scenarios, the data model and the technical spec say the same thing?

At least one approval should come from someone other than the author, if there is anyone.

## Open the pull request

Use `§1-10` as the Spec Reference, and say in **What This PR Implements** that it accepts
version 1.0.

**What `spec-lint` checks at this step (C3):** in `greenfield` mode, once the spec says
`Accepted`, it **warns** when the two records disagree:

```text
warning [C3] docs/spec/technical-spec.md Revision History is at 1.0, but SPEC_VERSION.md Current Version is 0.1 - the spec is Accepted, so acceptance should have set both to the accepted version (see SPEC_VERSION.md, "Two version records")
```

It does not block the merge now, but the same mismatch is an error in `sustain` mode. Fix it
here.

**What it does not check:** the `**Version:**` in the spec's header, the Status in
`SPEC_VERSION.md`, and whether anyone actually agreed.

## Common problems

**`spec-lint` cannot compare the versions.** Write `1.0` or `v1.0`. `1.0-final` cannot be
compared.

**You found a mistake right after accepting.** Record an [amendment](./amendments.md), even
for a small one. The value of an accepted spec is that nobody has to wonder whether it moved.

## Next

[Planning](./planning.md): break the accepted spec into tasks.
