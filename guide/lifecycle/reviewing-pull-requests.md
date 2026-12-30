# Review a pull request

> Applies to **sdd-starter v0.2.0**. Used at every step · Command: `/pr-review`

Review is not a phase. It applies to **every** pull request, from the brief to the last delivered
change, and it carries more weight here than in most projects: `spec-lint` checks the form, and
review checks whether any of it is true. An agent can do much of the work, but a person decides.

## Goal

A verdict you can act on: what blocks the merge, what does not, and what nobody checked.

## When

- Someone, or some agent, opened a pull request that you did not write.
- You want a second look at your own agent's work. Use a **fresh session**, so that the reviewer does
  not share the author's assumptions.

## Inputs

- The diff and its commits.
- The pull request's Spec Reference, and the section or change it points to.
- The issue it closes, if there is one.
- `constitution.md`, in particular the **Status** column. It says which part of each rule no check
  enforces. That part is the reviewer's.

## Run it

```text
/pr-review 12
```

Any other agent: *"Follow prompts/pr-review.md to review pull request 12."*

In Claude Code, use `/pr-review`, not `/review`. The second is a built-in command that does something
else.

The prompt asks for more than an opinion:

1. **Run it.** Suspicious behaviour is tried out, and the real output goes into the review.
2. **Follow the consequences.** When an interface or a rule changes, check everything that relies on
   it, including data that is already stored.
3. **Test the tests.** Undo the fix in a scratch copy, never on the author's branch, and check that the
   test fails.
4. **Check what CI cannot.** See the table below.
5. **Say what was not checked.** Silence must not look like approval.

The agent gives you a **draft** and stops. Posting it, approving and merging are up to you.

## What you get

A review in this shape:

```markdown
**Verdict:** Lists the right items, except in the two hours after midnight. Blocks on the finding below.

## Blocking

- `src/lib/expiry.ts:14` compares against the UTC date, but §7 defines "today" in
  `HOUSEHOLD_TIMEZONE`. In Warsaw in July, "today" is still yesterday until 02:00, so an item
  that expires in three days is missing from the list until then.

## Not blocking

- The empty state repeats the page title.

## Not checked

- Contrast of the "Expired" label.
```

The excerpt is an illustration, not real output. Three things about it matter: the verdict comes first,
blocking findings are separate from the rest, and each finding points at a line and says what goes
wrong for the user.

## Your review

This is the part that `spec-lint` leaves to people:

| Question | Rule |
| --- | --- |
| Does the cited section really cover this work? | C1 |
| Is there anything the spec does not ask for, and is it missing from Spec Deviations? | C2 |
| Did the accepted spec change without an amendment, or differently from the change's delta? | C3 |
| Was an accepted ADR edited, or a status changed by hand instead of with `/adr accept`? | C4 |
| Do the tests come from the acceptance criteria, or do they repeat the code? | C5 |
| Can everyone use it: keyboard, contrast, screen reader? | C6 |
| Is there a password, key or token in the diff? | C7 |
| Is it one change, and can it be undone? | C8 |
| Did a scenario change to suit the code? | C10 |

**What should block a merge:** a defect that reaches users, something that already works and now does
not, or a broken rule of the constitution. An undocumented deviation (C2) and an edited accepted ADR
(C4) block even when no user would notice.

**What should not:** taste, naming, and improvements the task did not ask for. Say it, mark it as not
blocking, and approve.

Check the reviewer as well. An agent can be right about the defect and wrong about the reason, so walk
through the evidence before you post it under your name.

## Open the pull request

Nothing to open: this page is about someone else's. To keep a finding for later instead of growing the
pull request, a maintainer can reply `/create-followup` under a review comment. The
[`create-followup`](../../.github/workflows/create-followup.yml) workflow turns the comment into an issue
labelled `follow-up`, and links the two.

**What `spec-lint` checks at this step:** nothing about the review itself. The approval is enforced by
GitHub, and only if you turned that on in
[Set up your project](./set-up.md#5-protect-main).

## Common problems

**The review is a list of twenty small things.** Ask for the verdict and the blocking findings only.
A long list hides the one item that matters.

**An agent reviewed and approved an agent's work.** An agent's approval does not replace the human one
that C8 relies on. Someone has to have read it.

**The diff is too big to review.** That is a finding. Ask the author to split it by task.

## Next

Back to the step you came from. The [Lifecycle](../README.md#lifecycle) lists them all.
