# Brief

> Applies to **sdd-starter v0.2.0**. Lifecycle step 1 of 8 · Phase 1: Idea · Command: `/brief`

The brief is the first and shortest document in the lifecycle. It frames the **problem**:
who has it, why it matters, what success looks like, and what you will not do. Everything
after it, from the PRD to the code, is measured against it.

## Goal

An agreed `docs/product/brief.md`: one page that you and your agent can both point to when
someone asks "why are we building this?".

## When

Right after [Set up your project](./set-up.md). The brief is part of the core, so every
project needs one, whatever `sdd.config.yml` says.

## Inputs

- **Your idea, in your own words.** A sentence is enough to start; a paragraph is better.
  Say who has the problem and what is wrong today.
- **Anything you already know:** notes, user interviews, numbers, constraints.
- The template, `docs/product/brief.md`. The agent fills it in place.

## Run it

Work on a branch:

```bash
git switch -c docs/brief
```

**Claude Code:**

```text
/brief Pantry: a web app for one household. We add food with an expiry date. It shows
what expires in the next three days and reminds us the day before. Just the two of us
use it. No shopping lists for now.
```

**Any other agent:**

```text
Follow prompts/brief.md to draft docs/product/brief.md. My idea: Pantry, a web app for
one household...
```

What the agent does, according to [`prompts/brief.md`](../../prompts/brief.md):

1. **Asks before it drafts** when the problem, the user or the value is unclear. It does
   not guess.
2. **Fills the template in place**, in its exact section order.
3. **Keeps what you said**, marks what it inferred `[INFERRED - CONFIRM]`, and marks what it
   could not fill `[OPEN - REQUIRES INPUT]`. Every unanswered question goes to **Open
   Questions**.
4. **Describes the problem, not the solution**, in prose and short lists.
5. **Presents the draft and stops.** It does not save or commit until you have reviewed it.

## What you get

`docs/product/brief.md`, with six sections. Their headings must stay exactly as they are,
in English, even if you write the content in another language: `spec-lint` checks them once
the project leaves scaffold mode.

| Section | What goes in it |
| --- | --- |
| **Problem Statement** | One paragraph on the pain, with evidence where you have it. No solution. |
| **Target User** | The primary persona, a secondary one if any, and the context in which they meet the problem. |
| **Value Proposition** | One sentence in a fixed form: *For [persona] who [need], [product] is a [category] that [benefit], unlike [alternative] which [shortfall].* |
| **Success Outcomes** | Three to five things the **user achieves**, not features, each with a measurable signal. |
| **Explicit Out-of-Scope** | What version 1 will not do. Be specific: this is what stops scope creep. |
| **Open Questions** | Questions whose answers would change the brief, each with an owner and a due date. |

An excerpt from Pantry's first draft, with the agent's markers still in it:

```markdown
# Product Brief: Pantry

**Version:** 0.1 | **Date:** 2026-12-01 | **Author:** Sam Rivera
**Status:** Draft

## Problem Statement

Food in our kitchen expires before we use it. We buy something, forget we have it, and
find it a week past its date. [INFERRED - CONFIRM] This happens most weeks, and nothing we
use today tells us what is about to expire.

## Value Proposition

> For **a household that shares one kitchen** who **loses food to forgotten expiry
> dates**, **Pantry** is a **small web app** that **shows what expires next and reminds
> you the day before**, unlike **a shared notes list** which **never warns anyone**.

## Success Outcomes

| # | Outcome | Measurable Signal |
|---|---------|------------------|
| 1 | We use food before it expires | Items thrown away per month, down from a baseline [OPEN - REQUIRES INPUT] |
| 2 | Adding food is effortless | An item is added in under 15 seconds |

## Explicit Out-of-Scope

- Shopping lists
- Barcode scanning
- More than one household
```

## Your review

The brief is short, so review it line by line. You are the one who knows the problem; the
agent only organised what you told it.

- **Resolve every marker.** Confirm or correct each `[INFERRED - CONFIRM]`. Answer each
  `[OPEN - REQUIRES INPUT]`, or move it to Open Questions with an owner and a date.
- **Problem, not solution.** If the Problem Statement mentions a screen, a technology or a
  feature, it is describing the answer. Move it out.
- **Outcomes, not features.** "Sends a reminder" is a feature. "We use food before it
  expires" is an outcome. Every outcome needs a signal you could actually measure.
- **Out-of-scope is concrete.** "Advanced features" stops nothing. "Shopping lists" does.
- **The header is filled in.** Replace `**Date:** YYYY-MM-DD` and `**Author:** [Name]`.
  `spec-lint` fails on both as soon as the project leaves scaffold mode.
- **Mark it accepted.** `[INFERRED - CONFIRM]`: the template defines only `Draft`, and
  `/prd` expects an "accepted" brief without saying how acceptance is recorded. Until the
  scaffold defines it, set `**Status:** Accepted` in the pull request that merges the
  reviewed brief.

## Open the pull request

```bash
git add docs/product/brief.md
git commit -m "docs: add the product brief"
git push -u origin docs/brief
```

Open the pull request and fill in the template from `.github/PULL_REQUEST_TEMPLATE.md`.
For a brief there is no spec, task, ADR or milestone yet:

| Field | Value |
| --- | --- |
| **Spec Reference** | `N/A - Phase 1 brief, no spec yet` |
| **Task Reference** | `N/A` |
| **ADR Reference** | `N/A` |
| **Milestone** | `N/A` |

Say in **What This PR Implements** that it adds the product brief. Checkboxes do not have
to be ticked, but every bracketed placeholder must go: replace it with a value, or delete
the line or example row when nothing applies. A brief has no acceptance criteria, so
delete the three `- [ ] [AC from TASK-XXX]` lines and keep the heading. Keep every heading
at its level. If you open the pull request with `gh pr create --body`, paste the template
into the body yourself: that flag skips GitHub's template.

**What `spec-lint` checks at this step:** almost nothing. The technical spec is still the
template, so `spec-lint` is in scaffold mode and skips the project-level checks: mandatory
documents, placeholders, headings and the pull request body. Only structural checks run,
such as the ADR registry. A green check here does not mean the brief is complete; your
review does.

## Common problems

**`spec-lint` passes although the brief still has placeholders.** Expected: scaffold mode.
The check starts at the Specification step, and it then covers every required document at
once. Here is what a project that filled in its spec but left the other documents as
templates gets (line numbers vary):

```text
error   [C1] docs/product/brief.md: unfilled scaffold placeholders "YYYY-MM-DD" (line 11), "[Name]" (line 11) - fill them in; a governance document still carrying template markers was never adopted
error   [C1] docs/plan/backlog.md: unfilled scaffold placeholders "[Product Name]" (line 1), "[x.x]" (lines 16, 153), "YYYY-MM-DD" (line 16), "[Name]" (lines 67, 104, 129), "[Task Title]" (line 138) - fill them in; a governance document still carrying template markers was never adopted
error   [C1] SPEC_VERSION.md: unfilled scaffold placeholders "YYYY-MM-DD" (lines 15, 66), "[Name]" (lines 16, 66) - fill them in; a governance document still carrying template markers was never adopted
```

Fill the brief's header now and that first line never appears. The backlog and
`SPEC_VERSION.md` belong to later steps, but the same check covers them from the
Specification step on. [Specification](./specification.md#3-technical-spec) shows how to
prepare them.

**The agent proposed features or a tech stack.** The prompt tells it to describe the
problem, not the solution. Ask it to move solution ideas out of the brief. If they matter,
they belong in the PRD or the spec.

**The agent saved or committed the brief without stopping.** The prompt and `AGENTS.md`
both say a drafted document is a proposal for your review. Check that your tool loads
`AGENTS.md` (see [Set up your project](./set-up.md#4-choose-your-agent)), and review the
diff before you push.

**The template's comments mention `[OPEN QUESTION: …]` and "Master Prompt MP-02".** These
comments are out of date. Use the `[OPEN - REQUIRES INPUT]` marker that `AGENTS.md` and
the prompts use. The next step is `/prd`.

**You would rather write the brief yourself.** That is fine. The template is the contract:
keep its headings, fill every section, and review it the same way.

## Next

- **`process.prd` on** (Pantry): go to [Requirements](./requirements.md). `/prd` turns the
  accepted brief into a PRD, and `/discover` then explores the behaviour that is unclear.
- **`process.prd` off:** go to [Specification](./specification.md). `/spec` is written to work
  from the PRD, so give it the brief and your requirements yourself.
