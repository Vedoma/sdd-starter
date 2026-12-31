# The specification

> Applies to **sdd-starter v0.2.0**.

The specification is the truth about your product, and the code is one way of making it real. When
the two disagree, something is wrong: either the code does not do what was agreed, or the agreement
has to change first.

## Why it works this way

An agent writes code faster than you can read it. If the code is the only place that says what the
product does, you are left with two bad choices: read everything, or trust everything.

So the scaffold moves your attention to something you can read. You agree on a short text first. The
agent writes the code, and both of you can check the result against that text. This has three
effects:

- **Mistakes are cheap.** Changing a sentence takes a minute. Changing the code, the tests and the
  data that grew out of that sentence does not.
- **Every session starts from the same place.** A chat ends, and the next agent knows nothing about
  it. A file in the repository stays.
- **Work is checked against something other than itself.** "It does what it does" is not a review.

## It is more than one file

People say "the spec" and mean `docs/spec/technical-spec.md`. That file is the centre, but each kind
of fact has its own home:

| Question | Document | When you need it |
| --- | --- | --- |
| How is the system built, and which rules must it keep? | `docs/spec/technical-spec.md` | Always |
| How does it behave for a user? | `docs/spec/behavior/*.feature` | `capabilities.behavior` |
| What does it store? | `docs/spec/data-model.md` | `capabilities.data` |
| What does its API promise? | `docs/spec/api-contracts.md` | `capabilities.api` |
| How does it look and read? | `docs/design/design.md` | `capabilities.ui` |

Write each fact once, in the document that owns it, and point to it from the others. A rule written
in two places will one day say two things.

Some documents are close to the spec but are not part of it. The brief and the PRD say what you want
and why. [ADRs](./decisions.md) say why you chose one way over another. The backlog says in which
order you will build. The [constitution](./constitution.md) holds the rules that all of them follow.

## One thread from idea to code

The documents point to each other, so you can follow a piece of code back to its reason:

```text
Brief outcome 3 → FR-003 and US-003 → @AC-expiry-1 → §2.2 → TASK-003 → pull request
```

Read from the left, it answers "is this idea built?". Read from the right, it answers "why does this
code exist?".

Two kinds of address hold the thread together: section numbers such as `§2.2`, and scenario ids such
as `@AC-expiry-1`. Treat both as permanent. If you insert a section and the numbers after it shift,
an old reference to `§2.2` still points at a section, only now it is the wrong one. `spec-lint`
notices a section that is gone, but not one that changed its meaning. Add a new section after the
existing ones instead.

## It has to match in both directions

The rule has two halves, and the second one is easy to forget:

- **Nothing in the spec is quietly left out** (C1). You build it, or you decide not to and say so.
- **Nothing outside the spec is quietly added** (C2). An extra option, a helper nobody asked for or
  a "while I was here" fix is a defect, even when it works. Nobody agreed to it, and nobody will
  know to maintain it.

If the extra is a good idea, put it in the spec first. That usually takes less time than the
argument about whether it belongs.

## From draft to accepted

While the spec is a `Draft`, you edit it freely. Once it is `Accepted`, other people and agents rely
on it, so every change to it is recorded. How you record it depends on the [process
mode](./process-modes.md): an [amendment](../lifecycle/amendments.md) in `greenfield`, a
[change](./changes.md) in `sustain`.

Accepted does not mean complete. A question can stay open, as long as it is written down with an
owner. What an accepted spec may not contain is a guess that looks like a decision.

## What is checked, and what is not

`spec-lint` checks the **form** of the spec:

- the documents your project needs exist, with the original section headings and no placeholder from
  its fixed list;
- a task or pull request that cites `§2.2` or `CHANGE-0001` points at something that exists.

It does not check the **content**. It cannot tell whether the spec is right, whether it is complete,
or whether the code does what it says. The only thing it looks for in your code is a hardcoded hex
colour, when `capabilities.ui` is on. Everything else about the match between spec and code comes
from your tests and from review.

## See also

- [Specification](../lifecycle/specification.md): write it, step by step
- [Accept the spec](../lifecycle/accept-the-spec.md): turn the draft into a commitment
- [Writing a Spec Reference](../lifecycle/planning.md#writing-a-spec-reference): the forms
  `spec-lint` can resolve
