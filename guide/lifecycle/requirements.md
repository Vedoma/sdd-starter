# Requirements

> Applies to **sdd-starter v0.2.0**. Lifecycle step 2 of 8 · Phase 2: Requirements · Commands: `/prd`, `/discover`

The brief says why. This step says **what the product must do**, precisely enough to test.
It has one main document, the PRD, and two optional tools for behaviour: Discovery maps and
product journeys.

## Goal

An accepted `docs/product/prd.md` in which every requirement can be tested. For each
capability whose behaviour is unclear, contested or risky, you also have an agreed set of
rules and examples.

## When

After the [Brief](./brief.md) is merged.

| Part | Do it when |
| --- | --- |
| PRD | `process.prd` is `true`. `spec-lint` then requires the document. |
| Discovery (`/discover`) | A capability is unclear, contested or high-risk. Never required, and best skipped for a trivial capability. |
| Journeys | The product has flows that cross several capabilities, such as a checkout or an onboarding. Never required. |

**If `process.prd` is off,** the later prompts still expect a PRD: `/spec` works "from the
accepted PRD", and `/discover` stops when it finds no user stories for the capability. See
the note in
[Set up your project](./set-up.md#3-declare-the-project-in-sddconfigyml).

## Inputs

- `docs/product/brief.md`, accepted. `/prd` stops if the brief is missing or still full of
  open questions.
- The template, `docs/product/prd.md`. The agent fills it in place.
- For `/discover`: the brief, and the PRD's user stories for that capability.

## Run it

### The PRD

```bash
git switch -c docs/prd
```

**Claude Code:**

```text
/prd
```

**Any other agent:**

```text
Follow prompts/prd.md to turn docs/product/brief.md into docs/product/prd.md.
```

The prompt sets two rules worth knowing before you review: a requirement that cannot be
tested becomes `[OPEN - REQUIRES INPUT]`, and a feature that is not in the brief must be
flagged for you to confirm.

### Discovery, one capability at a time

`/discover` is a **conversation**, not a form to fill. The agent proposes rules and
concrete examples; you confirm, correct or disagree. It uses
[Example Mapping](https://cucumber.io/blog/bdd/example-mapping-introduction/), which sorts
the talk into four kinds of card:

| Card | What it holds |
| --- | --- |
| **Story** | The user story, in one line |
| **Rule** | A business rule that constrains the story |
| **Example** | A concrete case that shows the rule, with real names, amounts and dates |
| **Question** | Something nobody knows yet. **This is the most valuable output.** |

Merge the PRD first, because `/discover` reads its user stories. Then:

```text
/discover expiry
```

Any other agent: *"Follow prompts/discover.md for the capability `expiry`."*

The argument is a short name for the capability. Reuse it later: `/acceptance expiry` looks
for the map under the same name, and it becomes part of the scenario ids (`@AC-expiry-1`).

### Journeys

There is no command for journeys. Copy
[`docs/spec/behavior/journeys/example.feature`](../../docs/spec/behavior/journeys/example.feature),
tag the feature `@journey`, and describe the flow and its outcome in a few steps. Cite the
detailed scenarios by their `@AC-` ids instead of repeating them; those ids exist once you
have done the [Specification](./specification.md) step. Pantry is small enough not to need
a journey.

## What you get

**`docs/product/prd.md`**, with eight numbered sections: objectives, personas, functional
requirements, non-functional requirements, constraints and assumptions, dependencies, out of
scope, and revision history. The parts other documents will point to have ids:

| Id | What it is | Used by |
| --- | --- | --- |
| `FR-001` | A functional requirement | The spec's endpoint index and API contracts |
| `US-001` | A user story with Given / When / Then criteria | `/discover` and `/acceptance` |
| `NFR-001` | A non-functional requirement with a threshold | The spec's security and performance tables |

From Pantry's PRD:

```markdown
**FR-003:** The system shall list the items that expire within the next three days, soonest first. *(Brief Outcome #3)*

| ID | Story | Priority |
|----|-------|----------|
| US-003 | As Sam, I want to see what expires in the next three days so that I cook it first | Must Have |

#### Acceptance Criteria — US-003

- **Given** items that expire tomorrow, in three days and in four days
- **When** Sam looks at what expires soon
- **Then** the first two are listed, soonest first
- **And** the third is not
```

**`docs/spec/behavior/discovery/<capability>.md`**, one per capability you discussed. From
Pantry's `expiry.md`:

```markdown
### Rule 1 — "The next three days" is today plus three days
- **Example:** It is Thursday 10 December. Spinach expires on Sunday the 13th → listed.
- **Example:** Yogurt expires on Monday the 14th → not listed.

### Rule 3 — Food already past its date stays visible until someone deals with it
- **Example:** Cream expired on Wednesday the 9th and nobody marked it → listed first, shown as expired.

## Questions

- [x] Does "three days" include today? Yes: today plus three days. (Sam, 2 December)
- [x] Does expired food disappear from the list? No. Hiding it is how it gets forgotten. (Sam and Alex, 2 December)
```

Neither question was visible in the PRD, and both would have become a guess in the code.
That is what Discovery is for.

## Your review

**The PRD:**

- **Every requirement is testable.** Replace "fast" or "secure" with a number or a named
  standard. The template asks for an acceptance threshold on every non-functional
  requirement.
- **Nothing is new without your say-so.** Each functional requirement names the brief
  outcome it serves. One that serves none is either out of scope or a gap in the brief.
- **The sample rows are gone.** The non-functional table ships with seven examples (OAuth,
  99.9% uptime, AES-256 and so on). `spec-lint` does not recognise them as placeholders, so
  an example you leave in becomes a requirement.
- **The markers are resolved,** and the header's date and author are filled in.
- **Mark it accepted.** `[INFERRED - CONFIRM]`: as with the brief, the template defines only
  `Draft`, while `/spec` needs an accepted PRD. Set `**Status:** Accepted` in the pull
  request that merges it.

**A Discovery map:**

- Every example is **one you agree with**. Proposing them is the agent's job; confirming them
  is yours.
- Every question is answered or has an owner. Do not formulate a rule whose question is still
  open.
- If one story has many rules or a pile of open questions, it is too big. Split it.

## Open the pull request

Use one pull request for the PRD, and one per Discovery map. There is no technical spec yet,
so the Spec Reference is, for example, `N/A - Phase 2 PRD, no spec yet`. Fill in the rest of
the template as you did for the [Brief](./brief.md#open-the-pull-request).

Delete the example files (`discovery/example.md`, `journeys/example.feature`) when you add
your first real one, or when you decide not to use that layer.

**What `spec-lint` checks at this step:** the same as for the brief. The project is still in
scaffold mode, so the PRD's placeholders and headings are not checked until the technical
spec is filled in. A Discovery map is never checked for content.

## Common problems

**The agent will not start.** `/prd` stops when the brief is missing or unresolved, and
`/discover` stops when the PRD has no story for the capability. Fix the input; do not tell
the agent to go ahead anyway.

**The template's comments mention "Master Prompt MP-03".** That is out of date. The next step
is `/acceptance`, `/design` and `/spec`.

**`spec-lint` reports an unlisted heading in `prd.md` "(still the template)".** You added a
heading while the title still said `[Product Name]`, so `spec-lint` takes the file for the
starter's own template. Replace `[Product Name]` in the title first.

**The Discovery map keeps growing.** The prompt says a short, sharp map beats an exhaustive
one. Write down the rules that matter, and leave the edge cases to unit tests.

## Next

[Specification](./specification.md): write the scenarios, the design spec and the technical
spec.
