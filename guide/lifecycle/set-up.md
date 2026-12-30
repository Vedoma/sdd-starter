# Set up your project

> Applies to **sdd-starter v0.2.0**. Lifecycle step 0 of 8.

Turn a copy of the scaffold into your project's repository: its own history, without the
scaffold's own files, declaring what you are building, and with `main` protected so the
checks actually block a merge.

## Goal

A repository where the constitution and `AGENTS.md` load into every agent session,
`sdd.config.yml` says which documents the project needs, and `main` only accepts reviewed
pull requests that pass `spec-lint`.

## When

Once per project, before the [Brief](./brief.md). If you followed
[Getting Started](../introduction/getting-started.md), steps 1, 3 and 6 are done. Come
back for steps 2, 4 and 5.

## Inputs

- A clone of [Vedoma/sdd-starter](https://github.com/Vedoma/sdd-starter) at the release
  you want to adopt.
- Admin access to the GitHub repository you will host the project in.
- A rough idea of what the project is: a UI? an API? persistent data? Step 3 depends on it.

## Run it

### 1. Create the repository

**New project.** Clone the scaffold and start a fresh history:

```bash
gh repo clone Vedoma/sdd-starter pantry
cd pantry
rm -rf .git
git init -b main
```

This drops sdd-starter's history and its `origin` remote, so your first commit is your
own. Publish once you have committed:

```bash
git add -A
git commit -m "chore: start from sdd-starter v0.2.0"
gh repo create pantry --private --source . --push
```

#### Existing codebase

Copy the scaffold **into** your repository without touching your history or your files.
Clone it next to your project, then copy everything except its `.git` folder and this guide,
skipping any file you already have:

```bash
git clone --depth 1 https://github.com/Vedoma/sdd-starter.git ../sdd-starter-src
rsync -a --exclude .git --exclude guide --exclude /LICENSE --ignore-existing ../sdd-starter-src/ ./
cp ../sdd-starter-src/LICENSE ./LICENSE-sdd-starter
```

`--ignore-existing` keeps your own `README.md` and any other file whose path already exists.
The last command adds the scaffold's license notice next to your own `LICENSE`, if you have
one. Two kept files need a look afterwards:

- **An existing `.github/PULL_REQUEST_TEMPLATE.md`** stays yours, and `spec-lint` holds
  every pull request to *its* headings and placeholders. It also needs a **Spec Reference**
  row, which the scaffold's template has. Merge the two.
- **An existing `.github/CODEOWNERS`** stays yours. Step 5 relies on it naming reviewers
  for `docs/`.

Brownfield projects do not run the whole greenfield lifecycle. You write a minimal
technical spec of what is **already true**, accept it in one pull request, then switch
`process.mode` to `sustain` in a second pull request and make every later change through
`docs/changes/`. The two pull requests cannot be combined: under `sustain` a spec edit must
deliver a change, and the first spec is not a change. See
[Accept the spec](./accept-the-spec.md), then [Switch to sustain mode](./sustain.md). The rule
itself is in [`docs/changes/README.md`](../../docs/changes/README.md) → "Relationship to
greenfield".

### 2. Remove or replace the scaffold's own files

Some files describe **sdd-starter itself**, not your project. Left in place, they tell
readers and agents the wrong things: whose security address to write to, whose changelog
this is.

| File or folder | What it is | Do |
| --- | --- | --- |
| `README.md` | the scaffold's README | **Replace** with your project's |
| `CHANGELOG.md` | the scaffold's release history | **Delete**, or start your own |
| `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md` | sdd-starter's community files, with `vedoma.tech` contact addresses | **Replace** with your own, or delete |
| `.github/ISSUE_TEMPLATE/` | issue forms; `config.yml` links to sdd-starter's Discussions and landing page | **Edit** the links, or delete the folder |
| `.github/assets/` | images used by the scaffold's README | **Delete** |
| `LICENSE` | the scaffold's MIT license, `Copyright (c) 2026 Vedoma` | **Rename** to `LICENSE-sdd-starter` and keep it: MIT asks you to keep the notice for the files that came from the scaffold. Then add a `LICENSE` of your own, if your project needs one. |
| `docs/ecosystem/forge-md.md` | the optional forge-md handoff contract | **Delete** unless you import forge-md bundles |
| `guide/` | this guide | **Keep** as a reference, or delete |

Keep everything else. In particular:

- `constitution.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/`,
  `.github/copilot-instructions.md`: the rules, and how each agent loads them. Deleting the
  file for a tool you do not use is harmless.
- `prompts/` and `.claude/commands/`: the lifecycle's prompts.
- `docs/`: the templates you will fill in, phase by phase.
- `SPEC_VERSION.md`: the accepted spec version and amendment log.
- `scripts/spec-lint.mjs`, `.githooks/`, `.github/workflows/`, `.github/scripts/`: the
  enforcement.
- `tests/integration/spec-lint-*.test.mjs` and their `fixtures/`: `spec-lint`'s own tests.
  The workflow runs them before linting. They are safe to delete (the workflow skips them
  when they are missing), but keep them if you might change `spec-lint`.
- The example files under `docs/spec/behavior/`: you replace them in the Specification step.

The constitution is now **your** constitution. It ships as version `1.0 (unreleased)`. Its
principles bind your project from now on, and changing one follows its own amendment
process (owner sign-off, a version bump, a changelog row).

### 3. Declare the project in `sdd.config.yml`

`spec-lint` reads this file to decide which documents are **mandatory**. Three documents are
always required: `docs/product/brief.md`, `docs/spec/technical-spec.md` and
`docs/plan/backlog.md`. The flags add the rest:

| Flag | Set it when the project has | Then also required |
| --- | --- | --- |
| `capabilities.ui` | a user interface | `docs/design/design.md` |
| `capabilities.api` | a network or public API | `docs/spec/api-contracts.md` |
| `capabilities.data` | persistent data | `docs/spec/data-model.md` |
| `capabilities.behavior` | user-facing behaviour worth agreeing on as acceptance scenarios | at least one real scenario in `docs/spec/behavior/*.feature` |
| `process.prd` | a need for a formal PRD before the spec | `docs/product/prd.md` |
| `process.milestones` | a phased roadmap | `docs/plan/milestones.md` |

`process.mode` is not a document flag. It says which flow the project is in:
`greenfield` while you build the spec, `sustain` once it is accepted. A new project starts
at `greenfield`.

There are no team-size tiers. Pick from what the project **is**. Starting points from
[`docs/profiles.md`](../../docs/profiles.md):

| Project | Turn on |
| --- | --- |
| Quick tool or script | nothing: brief, spec and backlog only |
| Solo web app | `ui` (add `data` or `api` when it grows them) |
| API service | `api`, `data` |
| Team SaaS | `ui`, `api`, `data`, `prd`, `milestones` |
| Library | nothing (`api` if you want the public API contracted) |

Pantry turns on `ui`, `data`, `behavior` and `prd`.

To force a single document either way, use `overrides`:

```yaml
overrides:
  docs/product/prd.md: required
```

Keep the file in **block style**, one `key: value` per line. `spec-lint` reads it without a
YAML library and does not understand `capabilities: { ui: true }`.

#### Working without a PRD

`prd` is off by default. That suits a script, a library or a small internal tool. **If the
product has users who are not you, turn it on:** the PRD is where their stories and your
requirements get agreed and numbered.

The flag only decides whether `spec-lint` requires `docs/product/prd.md`. The prompts after the
brief still ask for the PRD, so without one you skip `/prd` and tell them what to use instead:

```text
/spec There is no PRD. Work from docs/product/brief.md and these requirements: ...
```

- **`/spec`, `/design` and `/acceptance`:** give them the brief and your requirements.
- **`/discover`:** give it the user story you want to explore. It stops when it finds none.

### 4. Choose your agent

The rules are written once, in `constitution.md` and `AGENTS.md`. Each tool loads them its
own way:

| Tool | Loads the rules through | Runs the lifecycle with |
| --- | --- | --- |
| Claude Code | `CLAUDE.md` (imports both files) | the `/`-commands in `.claude/commands/` |
| Gemini CLI | `GEMINI.md` (imports both files) | the prompt files in `prompts/` |
| Cursor | `AGENTS.md` natively, plus `.cursor/rules/sdd.mdc` | the prompt files in `prompts/` |
| GitHub Copilot | `AGENTS.md`, plus `.github/copilot-instructions.md` | the prompt files in `prompts/` |
| Codex and other `AGENTS.md`-aware tools | `AGENTS.md` natively | the prompt files in `prompts/` |

The `/`-commands are thin wrappers: each one loads the constitution and then follows the
matching file in `prompts/`. With any other tool, ask it to follow that file, for example
*"Follow prompts/brief.md to draft docs/product/brief.md"*.

### 5. Protect `main`

Until this step is done, `spec-lint` runs on every pull request but nothing **blocks** a
merge. The full checklist, with the reason for each setting, is
[`docs/repo-setup.md`](../../docs/repo-setup.md). In short, on the default branch:

1. **Make `spec-lint` a required status check.** It is the only merge-blocking check the
   scaffold ships.
2. **Require a pull request with at least one approval**, and dismiss stale approvals when
   new commits are pushed.
3. **Require branches to be up to date** before merging, and **require conversation
   resolution**.
4. **Block force pushes and deletions**, and do not allow administrators to bypass any of it.
5. **Fill in `.github/CODEOWNERS`**, then turn on **Require review from Code Owners**. Every
   rule ships commented out. Read the warning in the file first: GitHub ignores a rule naming
   someone who cannot review the repository, so a placeholder handle gives you a gate that
   looks enabled and enforces nothing.
6. **Turn on secret scanning and push protection** in the repository's security settings.
   The constitution's "no secrets" principle (C7) has no CI check yet, so this is the only
   protection.

> On GitHub Free, protected branches and rulesets apply to **public** repositories only. A
> private repository needs a paid plan for steps 1 to 5 to block anything. See GitHub's
> [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

**Verify it.** Open a throwaway pull request that should fail and confirm that the merge
button is **blocked**, not just annotated. `docs/repo-setup.md` → "Verifying the setup"
describes one, and a trap to avoid while you do it.

### 6. Turn on the local hook

Each contributor runs this once per clone:

```bash
git config core.hooksPath .githooks
```

The hook runs `node scripts/spec-lint.mjs` before each commit, so problems show up locally
instead of in review. It skips silently when Node is not installed; CI still checks.

## What you get

- A repository with its own history, on `main`, published to GitHub.
- `sdd.config.yml` declaring the project's shape and `process.mode: greenfield`.
- `main` protected: pull requests only, one approval, `spec-lint` required.
- Agents that load the constitution and `AGENTS.md` in every session.

## Your review

- `sdd.config.yml`: does every `true` flag match what the project is? A flag you turn on
  makes a document mandatory, and `spec-lint` fails until that document exists.
- No file still describes sdd-starter instead of your project: search for `vedoma` and
  `sdd-starter`.
- The protection is real: you watched a pull request get blocked.

## Open the pull request

The first commit, made before `main` was protected, is the only one that goes straight
to `main`. Make every later change, including the rest of this setup if you protected
`main` first, through a pull request with the template filled in. While the spec is still
the template, `spec-lint` is in scaffold mode and skips the pull request body checks, but
fill the template anyway; it is required later. Use a Spec Reference such as
`N/A - project setup, no spec yet`.

## Common problems

**`spec-lint` passes no matter what I change.** It is in scaffold mode until
`docs/spec/technical-spec.md` is filled in; it says so in a `note` line. That is expected
before the [Specification](./specification.md) step.

**The merge button is not blocked by a failing check.** `spec-lint` is not a required
status check yet, or your plan does not support branch protection on a private repository.
See step 5.

**`spec-lint` ignores a flag I set in `sdd.config.yml`.** The file must be in block style,
with the flag indented under its section. Inline maps are not read.

## Next

[Brief](./brief.md): draft the first document of the lifecycle with `/brief`.
