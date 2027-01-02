# The constitution

> Applies to **sdd-starter v0.2.0**.

`constitution.md` holds the ten principles that everything else in the project must follow. Many
projects have a page like that. What makes this one useful is its **Status** column, which says how
much of each principle is really enforced.

## Why it works this way

A list of principles has a weakness: it reads the same whether anyone follows it or not. A sentence
like "tests come from the acceptance criteria" sounds like a guarantee. If nothing checks it, it is
a hope.

The constitution therefore names, for each principle, what enforces it, and admits it when the
answer is "only part of it" or "nothing yet". You always know which rules you can lean on and which
ones you have to carry yourself.

## The four statuses

| Status | What it means | What you do |
| --- | --- | --- |
| `automated` | A check fails when the rule is broken | Rely on it |
| `partial` | A check covers some of it; the row says which part | Review the rest |
| `review` | Only a person can judge it | Look for it in every review |
| `unenforced` | The check it needs does not exist yet | Look for it yourself, and plan to add the check |

An `unenforced` rule still binds you. It is a rule without a lock, not a suggestion.

This is where the ten principles stand in v0.2.0:

| Status | Principles |
| --- | --- |
| `automated` | None |
| `partial` | C1 the spec is the source of truth · C3 no silent edits · C4 accepted ADRs do not change · C5 tests come from acceptance criteria · C8 every change can be reviewed and undone · C10 behaviour is specified before it is built |
| `review` | C2 nothing beyond the spec · C9 plain Markdown, no lock-in |
| `unenforced` | C6 accessibility · C7 no secrets in the repository |

## How to read a row

Take C4, "ADRs are immutable once accepted". Its status is `partial`, and the row explains what that
means:

- **Checked:** every ADR is in the registry with the right status, and a pull request cannot merge
  an ADR that is still `proposed`.
- **Not checked:** who accepted it, and whether somebody edited it afterwards.

So a green check next to a pull request that rewrites an accepted ADR tells you nothing. The
reviewer has to notice. That is the general lesson: **a passing `spec-lint` means the documents are
in order, not that they are true.**

One thing is easy to miss. Even the checked parts only block a merge once `main` is protected, and
that is a GitHub setting, not a file. Until you have done [that
step](../lifecycle/set-up.md#5-protect-main), every status is advice.

## Where it stands among the documents

The constitution comes first. A spec, an ADR or a task may not contradict it, and an ADR may refer
to it but never overrule it. If a decision really needs to break a principle, change the principle
first, openly.

It is also in front of the agent all the time. `CLAUDE.md`, `GEMINI.md` and the other tool files
load it or point to it, so it applies to an ordinary question or a quick fix as much as to a
`/`-command. Being loaded is not the same as being enforced, though. An agent can read a rule and
still break it, which is why the Status column exists.

## Making it yours

Once you adopt the scaffold, it is **your** constitution. You can change it, but slowly and in the
open:

1. Open a pull request that edits `constitution.md`, and get the owner's explicit agreement.
2. Raise its version: a minor step for a clarification, a major one if a principle changes or goes
   away.
3. Add a row to its changelog that says why.
4. Look for ADRs and specs that the change now contradicts, and plan the work to fix them.

You can add principles of your own, such as "personal data stays in the EU". Give each one an
enforcement and an honest status in the same pull request. `review` is a perfectly good answer. The
wrong answer is `automated` for something that no check blocks, because then people stop looking.

The same applies when you close a gap. If you activate the accessibility workflow or add a secret
scanner, update the status of C6 or C7 in that pull request.

## What is checked, and what is not

Nothing checks the constitution itself. `spec-lint` implements some of its rules but never reads the
file, so a change to a principle does not change a check, and a deleted constitution does not fail
one. Name an owner for it in `.github/CODEOWNERS`.

## See also

- [`constitution.md`](../../constitution.md): the principles in full, with the exact limits of each
  check
- [Review a pull request](../lifecycle/reviewing-pull-requests.md#your-review): the unchecked parts,
  as questions
