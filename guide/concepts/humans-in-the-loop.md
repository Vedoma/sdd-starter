# Humans in the loop

> Applies to **sdd-starter v0.2.0**.

Agents write most of the text and the code. People decide. The scaffold marks the points where an
agent has to stop and wait for you, and makes it write down what it does not know.

## Why it works this way

An agent is quick and sounds sure of itself, whether it is right or not. The expensive mistakes are
rarely typos. They are decisions that nobody noticed: a rule that was assumed, a requirement that
was made up, a choice of technology buried in the middle of a paragraph.

You cannot check every line, and you should not have to. You can check every decision, if they are
easy to find.

## Drafts are proposals

Everything an agent writes is a proposal until a person accepts it. Two markers show where it was
not sure:

| Marker | Meaning | What you do |
| --- | --- | --- |
| `[INFERRED - CONFIRM]` | "You did not say this. I concluded it." | Confirm it, or correct it |
| `[OPEN - REQUIRES INPUT]` | "I do not know, and I did not guess." | Answer it, or give it an owner |

A draft with markers is a good draft. Be more suspicious of one that has none and answers questions
you never asked.

`spec-lint` does not look for the markers. An accepted spec that is full of them passes, so search
for them before you accept anything. [Accept the spec](../lifecycle/accept-the-spec.md#when) has a
command for it.

## Where an agent must stop

`AGENTS.md` names four points at which an agent needs your explicit approval. It is worth knowing
what stands behind each one, because an instruction is not a lock:

| The agent stops before… | What enforces it | What gets through |
| --- | --- | --- |
| accepting an ADR | `spec-lint` fails a pull request with a `proposed` ADR | A status changed to `accepted` by hand |
| amending an accepted spec | In `sustain`, `spec-lint` fails an edit that delivers no change | In `greenfield`, any edit. In `sustain`, any edit in a pull request that delivers a change, even an unrelated one |
| anything destructive, such as deleting files or rewriting history | Branch protection, for `main`. `spec-lint` fails a pull request that deletes a change. | Everything on other branches and on your machine |
| opening or merging a pull request | Branch protection can require an approval before a merge | Opening one |

The middle column depends on you: it works once `main` is
[protected](../lifecycle/set-up.md#5-protect-main). For the right column, use the permission
settings of your agent, and keep an eye on it.

## Spend your attention early

An hour of review saves more at the start than at the end:

| Stage | The question only you can answer |
| --- | --- |
| Brief | Is this the right problem? |
| Discovery and scenarios | Is this what should happen? |
| Spec and ADRs | Can I live with these choices for years? |
| Tasks | Is each one small enough for me to check? |
| Code | Does it do what we agreed, and nothing else? |

A wrong sentence in the brief turns into a wrong requirement, a wrong section, several wrong tasks
and a lot of code. If your time is short, give more of it to the top of this table.

Accepting a scenario means accepting the behaviour. After that, the agent works towards the
scenario, and not towards what you had in mind.

## Agents can review, people approve

A second agent in a fresh session is a good reviewer. It finds things you would miss, and it does
not get tired. Use [`/pr-review`](../lifecycle/reviewing-pull-requests.md).

Its approval does not count, though. An agent that wrote a mistake and an agent that reviews it may
share the same blind spot. Somebody has to have read the change and be willing to answer for it.

## What is checked, and what is not

GitHub can require an approval. Nothing can check that the person who gave it read the text. If you
approve without reading, the other rules cannot help you.

## See also

- [`AGENTS.md`](../../AGENTS.md): the exact wording that agents follow
- [The constitution](./constitution.md): which rules have a lock
- [Review a pull request](../lifecycle/reviewing-pull-requests.md): what to look for
