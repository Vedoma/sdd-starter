# Agents and tools

> Applies to **sdd-starter v0.2.0**.

sdd-starter is a set of text files, not a program. Any agent that can read files can work with it,
and you can change agents without changing your project.

## Why it works this way

Tools for writing code with AI change every few months. Your specification should outlive them. So
the scaffold keeps everything that matters in plain Markdown, in your repository, and keeps the part
that belongs to one tool as thin as possible.

There is no server to run and no package to install; the checks need only Node. If you stopped using
the scaffold tomorrow, you would still have a brief, a spec, your decisions and their reasons.

## Four layers

| Layer | Files | What it holds |
| --- | --- | --- |
| **Rules** | `constitution.md`, `AGENTS.md` | What must be true, and how to work here |
| **Pointers** | `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/sdd.mdc`, `.github/copilot-instructions.md` | Nothing of their own. Each one leads its tool to the rules. |
| **Prompts** | `prompts/*.md` | The instructions for each step of the lifecycle |
| **Checks** | `scripts/spec-lint.mjs`, `.githooks/`, `.github/workflows/` | What is verified, whichever agent did the work |

The `/`-commands in `.claude/commands/` belong to the pointers too. Each one loads the constitution
and hands over to the prompt of the same name. That is why `/spec` in Claude Code and *"Follow
prompts/spec.md"* in any other tool start the same work.

[Set up your project](../lifecycle/set-up.md#4-choose-your-agent) shows how each tool finds the
rules.

## Rules, prompts and checks

These three are easy to mix up, and they differ in strength:

- **A rule** is in front of the agent in every session. It shapes the work, but the agent can still
  get it wrong.
- **A prompt** applies while you run that step.
- **A check** does not care what the agent read or intended. It looks at the result.

An agent that forgets a rule is ordinary. That is why anything that has to hold every time needs a
check, or a person who looks. See [the Status column](./constitution.md#the-four-statuses).

## Where to put your own instructions

| You want to add… | Put it in |
| --- | --- |
| a principle nothing may break | `constitution.md`, with its enforcement and status |
| a way of working, such as "run the tests with `make test`" | `AGENTS.md` |
| a change to how one step works | That step's file in `prompts/` |
| a fact about your product | The spec |
| a setting that only one tool understands | That tool's own file |

Do not write a rule into `CLAUDE.md` or another pointer. It would reach one tool, and the others
would work without it. When everyone on the team uses the same tool, you will not notice, until
somebody starts to use another one.

## Nothing important lives in the chat

A session ends, or its memory fills up, and what was said in it is gone. The scaffold assumes this
will happen. What was decided is in the spec and the ADRs, what is left to do is in the backlog, and
what was unclear is marked in the draft.

You can use this:

- **Start a new session for each step or task.** It reads the files and has what it needs.
- **Review in a fresh session,** so that the reviewer does not share the author's assumptions.
- **Mix tools.** One person can write the spec with one agent while another builds from it with a
  different one.

If a new session does not understand something, the answer was only in the chat. Write it down where
it belongs.

## What is checked, and what is not

`spec-lint` runs on plain Node, with nothing to install, and treats every author the same. A pull
request opened by a coding agent has to meet the same template as one of yours. Only the dependency
bots listed in the workflow are excused from the checks on the pull request's description.

The workflows in `.github/` are written for GitHub. On another host you can still run `spec-lint`,
but you have to connect it to your pull requests yourself.

Nothing checks that an agent loaded the rules. If one ignores them, ask it which files it has read,
and look at whether your tool supports the pointer you expect.

## See also

- [`AGENTS.md`](../../AGENTS.md): the operating manual
- [Humans in the loop](./humans-in-the-loop.md): what stays with you
- [`prompts/`](../../prompts/): every prompt, in plain text
