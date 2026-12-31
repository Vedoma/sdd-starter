# Decisions (ADRs)

> Applies to **sdd-starter v0.2.0**.

The spec says what the system is. An Architecture Decision Record (ADR) says why it is that way, and
what you turned down. Once accepted, an ADR never changes. A new one replaces it.

## Why it works this way

A year from now somebody will look at Pantry and ask why it uses SQLite. If the answer is lost, two
things can happen. They may change it, and only then discover the problem it was meant to avoid. Or
they may leave it alone out of fear, although the reason went away long ago. Both are worse than a
page of text.

ADRs matter even more with agents. An agent has no memory of the discussion, and a different choice
may look like an improvement to it. A record that says "we considered PostgreSQL, and this is why
not" settles the matter.

**Why never edit one?** Because an edited record tells you what people think today, not what they
knew when they decided. If the reasons have changed, that is news, and it deserves a new record.

## What deserves an ADR

Both of these should be true:

- there were at least two options that a sensible person might choose;
- changing your mind later would be expensive.

A database, a sign-in method or a framework usually qualifies. A folder name does not. While the
spec is being written, the agent marks such choices with `[ADR CANDIDATE: …]` instead of settling
them in passing.

## Which record is for what

The scaffold has several kinds of record, and each answers its own question:

| Question | Record |
| --- | --- |
| What is the system? | The technical spec |
| Why this way and not another? | An ADR |
| What did the accepted spec say before, and why did it change? | An amendment in `SPEC_VERSION.md` |
| Why did we change the product, and what came with it? | A [change](./changes.md) in `docs/changes/` |
| What may no decision ever break? | The [constitution](./constitution.md) |

One event can need more than one. Replacing SQLite with PostgreSQL takes a new ADR for the reason,
and an amendment or a change for the spec, because the spec now describes a different system.

## The life of an ADR

```text
proposed → accepted → superseded by ADR-NNNN
        ↘ rejected
```

| Status | Meaning | Can it be merged? |
| --- | --- | --- |
| `proposed` | Under discussion on its pull request | No |
| `accepted` | In force | Yes |
| `rejected` | Considered and turned down, with the reason | Yes, so that the same debate does not start again |
| `superseded by ADR-NNNN` | Replaced by a newer decision | It stays in place |
| `deprecated` | No longer applies, and nothing replaces it | It stays in place |

This guide recommends a new ADR over `deprecated`: "we no longer export to CSV" is a decision as
well, and it has reasons. [Decisions](../lifecycle/decisions.md#common-problems) explains why.

A person accepts an ADR, on the open pull request, with the comment `/adr accept`. The agent that
wrote it never does.

## Compliance: the part people skip

Every ADR has a **Compliance** section that names what will keep the decision in place: a lint rule,
a CI job, or a line on the review checklist. If you can think of nothing else, add a line to the
review checklist. The section must name a mechanism, and "we agreed" is not one.

## What is checked, and what is not

`spec-lint` checks that:

- every ADR has a row in the registry, and every row has its file;
- the two statuses agree, and the status is one from the list above;
- a pull request does not merge an ADR that is still `proposed`.

It does **not** check who accepted an ADR, whether somebody edited it afterwards, whether its
sections are filled in, or whether the spec links to it. It also does not notice an ADR that is
deleted together with its row. "Accepted ADRs never change" is a promise that your reviewers keep. A
required code-owner review of `docs/adr/` makes sure that somebody looks.

## See also

- [Decisions](../lifecycle/decisions.md): write, accept and merge one
- [`docs/adr/README.md`](../../docs/adr/README.md): the full rules, and your registry
