# Amendments

> Applies to **sdd-starter v0.2.0**. Used after the spec is accepted · Command: `/amend`

An amendment is the record of one change to an accepted spec: what it said, what it says now, and
why. It exists so that nobody has to ask "did this always say that?".

## Goal

The spec is corrected, both version records have moved on together, and the previous wording is
quoted in `SPEC_VERSION.md`.

## When

Any time you need to change the spec after [accepting it](./accept-the-spec.md). How you do it depends
on the mode:

| Mode | What to do |
| --- | --- |
| `greenfield` | Amend the spec directly, as this page describes. Typical while you build the first version and find out what the spec got wrong. |
| `sustain` | Open a [change](./changes.md). The amendment is part of delivering it, never a step of its own. |

There is no size limit. A one-word correction to an accepted spec is still an amendment.

## Inputs

- The sections to change, and the reason.
- `SPEC_VERSION.md`: the Changelog, and the Amendment Template at the end of the file.
- The backlog, to find the tasks it affects.

## Run it

```bash
git switch -c docs/amend-retry-window
```

```text
/amend §2.3: retry a failed reminder until 20:00 instead of 12:00. A reminder at 15:00
still changes what we cook that evening.
```

Any other agent: *"Follow prompts/amend.md to record this amendment: …"*

The agent changes five things, all in one pull request:

1. **The section itself,** with `<!-- AMENDED: AMEND-2026-12-18-1 -->` next to it. The id is the date
   and a sequence number.
2. **The spec's Revision History:** a new row, with the header's version to match.
3. **`SPEC_VERSION.md`, Current Version:** the same version.
4. **`SPEC_VERSION.md`, Changelog:** a new row, and the filled-in Amendment Template **below** the
   table.
5. **The affected tasks** in the backlog, if their wording depends on the old text.

The version goes up by a minor step for an addition or a clarification (`1.0` → `1.1`), and by a major
one for a breaking change (`1.4` → `2.0`).

## What you get

From Pantry's `SPEC_VERSION.md`:

```markdown
| 1.1 | AMEND-2026-12-18-1 | 2026-12-18 | Sam Rivera | Retry a failed reminder until 20:00, not 12:00 | TASK-004 |

### AMEND-2026-12-18-1
- **Version bump:** 1.0 → 1.1
- **Changed sections:** §2.3, §8
- **Reason:** A reminder at 15:00 still changes what we cook that evening
- **Previous text:** "retries every 10 minutes until 12:00, then logs an error"
- **New text:** "retries every 10 minutes until 20:00, then logs an error"
- **Affected backlog tasks:** TASK-004 (its third acceptance criterion)
- **ADR impact:** None
- **Risk:** LOW — TASK-004 is not built yet
```

## Your review

- **Did you approve this?** Amending an accepted spec needs explicit human approval. An agent may
  propose an amendment, but not decide on one.
- **Is the old text quoted exactly?** It is the only place where it survives in plain sight.
- **Is everything consistent?** Pantry's amendment changed §2.3 and also the fallback in §8, which
  repeated the old time. Search for the old wording.
- **What about work that is already done?** If a finished task was built on the old text, the code is
  now wrong. Add a task to fix it.
- **Is it really the spec that is wrong?** If only the code differs, fix the code.

## Open the pull request

Use the amended sections as the Spec Reference, such as `§2.3, §8`. Under **Spec Amendment Required?**,
tick **Yes** and replace the placeholder with the amendment's id.

**What `spec-lint` checks at this step:** in `greenfield` mode, very little. It warns when the two
version records disagree, but an edit that touches neither record passes without a word. Nothing except
review stops a silent edit in this mode (C3).

In `sustain` mode the same edit fails unless the pull request delivers a change.

## Common problems

**An implementation pull request also changes the spec.** Split it when you can: first the amendment,
then the code that relies on it. A reviewer should see the decision before its result.

**The spec was edited without an amendment.** Record one now. Find the old text with
`git log -p docs/spec/technical-spec.md`, and add the entry with today's date.

**You are amending every day.** The spec was probably accepted too early. Finish the current task, go
through the rest of the spec properly, and record the outcome as one amendment.

## Next

Return to the task that brought you here, in [Implementation](./implementation.md).
