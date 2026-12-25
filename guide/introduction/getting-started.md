# Getting Started

> Applies to **sdd-starter v0.2.0**.

This page takes you from nothing to a new repository with a drafted product brief. It is the
fast path: each step links to the [Lifecycle](../README.md#lifecycle) page that explains it in
full.

You will build the guide's example project, **Pantry**, a small web app that tracks the
food in your kitchen. Swap in your own idea as you go.

## Before you start

You need:

- **git**, and a **GitHub** account to host the repository. The examples use the
  [GitHub CLI](https://cli.github.com/) (`gh`); plain `git` works too.
- **Node.js**, to run `spec-lint` locally. CI runs it on Node 20. It has no dependencies:
  there is no `package.json` and nothing to install.
- **An AI coding agent.** Claude Code runs the scaffold's `/`-commands directly. Gemini
  CLI, Cursor, GitHub Copilot, Codex and others load the same rules through their own files
  and can follow the prompt files in `prompts/`. See [Run it](#4-draft-your-brief) below.

## 1. Create your repository

Clone the scaffold into a folder named after your project, then give it a history of its
own:

```bash
gh repo clone Vedoma/sdd-starter pantry
cd pantry
rm -rf .git
git init -b main
```

Removing `.git` matters: without it your project would carry sdd-starter's history, and
its `origin` would still point at `Vedoma/sdd-starter`. (sdd-starter is not marked as a
GitHub template repository, so the "Use this template" button is not available.)

> Do not copy the scaffold into an existing repository with `cp -r sdd-starter/. .`. The
> `/.` includes sdd-starter's `.git` folder and overwrites your repository's. For an
> existing codebase, see [Set up your project](../lifecycle/set-up.md#existing-codebase).

## 2. Declare what you are building

Open `sdd.config.yml`. Its flags decide which documents your project must have, and
`spec-lint` enforces exactly that set. Pantry has a user interface, stores data, and has
user-facing behaviour worth agreeing on before it is built. It also turns on the PRD,
because the next prompts read one: `/discover` works from the PRD's user stories, and
`/spec` from the PRD as a whole.

```yaml
capabilities:
  ui: true
  api: false
  data: true
  behavior: true

process:
  mode: greenfield
  prd: true
  milestones: false
```

Keep `mode: greenfield`: you are building the spec from scratch. Every flag, and starting
points for other kinds of project, are explained in
[Set up your project](../lifecycle/set-up.md#3-declare-the-project-in-sddconfigyml).

## 3. Commit, publish, and run the check

```bash
git add -A
git commit -m "chore: start from sdd-starter v0.2.0"
gh repo create pantry --private --source . --push
git config core.hooksPath .githooks
```

The last line turns on the pre-commit hook, which runs `spec-lint` before every commit.
Run it once by hand:

```bash
node scripts/spec-lint.mjs
```

On a fresh project it prints:

```text
note    scaffold mode: docs/spec/technical-spec.md is still the template, so project-level checks (mandatory docs, process mode, placeholders, canonical headings, PR body) are skipped until it is filled in.
spec-lint: passed (0 warning(s))
```

That note is worth understanding now. **`spec-lint` stays in scaffold mode until
`docs/spec/technical-spec.md` stops being the template**, which happens in the
Specification step. Until then a passing run tells you very little. From then on it checks
every required document, so plan for it. See
[Brief: Common problems](../lifecycle/brief.md#common-problems).

**Before anyone else commits,** protect `main`: require a pull request with one approval
and make `spec-lint` a required check. Until you do, the check runs but nothing blocks a
merge. The steps are in
[Set up your project](../lifecycle/set-up.md#5-protect-main).

## 4. Draft your brief

The brief is the first and shortest document: the problem, who has it, and what success
looks like. Work on a branch:

```bash
git switch -c docs/brief
```

Then ask your agent for it.

**Claude Code.** Run the command with your idea:

```text
/brief Pantry: a web app for one household. We add food with an expiry date. It shows
what expires in the next three days and reminds us the day before. Just the two of us
use it. No shopping lists for now.
```

**Any other agent.** Give it the prompt file and your idea:

```text
Follow prompts/brief.md to draft docs/product/brief.md. My idea: Pantry, a web app for
one household...
```

The agent asks clarifying questions first if the problem, user or value is unclear. Answer
them. It then presents a draft and **stops for your review**; it does not save or commit
on its own.

## 5. Review it and open the pull request

Read the draft before you accept it:

- Every `[INFERRED - CONFIRM]` is a guess the agent made. Confirm it or correct it.
- Every `[OPEN - REQUIRES INPUT]` is a gap. Answer it, or move it to **Open Questions**
  with an owner.
- Replace the header placeholders: `**Date:** YYYY-MM-DD` and `**Author:** [Name]`.
  `spec-lint` fails on both once it leaves scaffold mode.

Commit, push and open a pull request. Fill in the PR template
(`.github/PULL_REQUEST_TEMPLATE.md`); there is no spec yet, so the Spec Reference is
`N/A - Phase 1 brief, no spec yet`. If you create the pull request with
`gh pr create --body`, copy the template into the body yourself: that flag skips GitHub's
template.

Merge it once it is reviewed. You now have a repository that is governed by the
constitution, a configuration that says which documents it needs, and an agreed brief.

## Next

- [Set up your project](../lifecycle/set-up.md) covers what this page skipped: removing the
  scaffold's own files, the full GitHub settings, and choosing your agent.
- [Brief](../lifecycle/brief.md) explains the brief in depth: what good looks like, and
  how it is reviewed.
- Then continue with [Requirements](../lifecycle/requirements.md): `/prd`, then `/discover`
  for each capability whose behaviour is unclear.
