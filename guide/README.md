# sdd-starter Guide

> Applies to **sdd-starter v0.2.0**.

The [README](../README.md) is the summary. This guide is the manual: how to adopt the
scaffold, and how to work through every step of the lifecycle, one at a time, with what to
run, what you get, what you review, and what CI checks at that point.

**New here?** Start with [Getting Started](./introduction/getting-started.md). It takes you
from nothing to a drafted brief, then sends you into the [Lifecycle](#lifecycle) pages for the
detail.

**Want to know why it works this way?** Read the [Concepts](#concepts).

> **This folder documents the scaffold, not your project.** `spec-lint` never reads it,
> and nothing in the lifecycle depends on it. When you adopt sdd-starter you can keep it as
> a reference or delete it. See [Set up your project](./lifecycle/set-up.md).

## Contents

The order below is the reading order and the sidebar order of the rendered site. Pages
without a link are planned and not written yet.

### Introduction

- Introduction: what sdd-starter is and isn't, who it is for, when not to use it
- [Getting Started](./introduction/getting-started.md): the fast path, from clone to a drafted brief
- Thinking in SDD: control the ideas, not the code

### Lifecycle

One page per step. Every page has the same sections: **Goal**, **When**, **Inputs**,
**Run it**, **What you get**, **Your review**, **Open the pull request**,
**Common problems**, **Next**.

| Step | Page | Commands |
| --- | --- | --- |
| 0 | [Set up your project](./lifecycle/set-up.md): create the repo, remove scaffold-only files, configure, protect `main` | |
| 1 | [Brief](./lifecycle/brief.md): agree on the problem | `/brief` |
| 2 | [Requirements](./lifecycle/requirements.md): what the product must do | `/prd`, `/discover` |
| 3 | [Specification](./lifecycle/specification.md): how it behaves, looks and is built | `/acceptance`, `/design`, `/spec` |
| 4 | [Decisions](./lifecycle/decisions.md): record why | `/adr` |
| | [Accept the spec](./lifecycle/accept-the-spec.md): turn the draft into a commitment | |
| 5 | [Planning](./lifecycle/planning.md): cut the spec into tasks | `/plan` |
| 6 | [Implementation](./lifecycle/implementation.md): build one task at a time | `/implement TASK-XXX` |
| 7 | [Switch to sustain mode](./lifecycle/sustain.md): protect the accepted spec | |
| 8 | [Changes](./lifecycle/changes.md): propose, build, deliver, archive | `/change` |

Two pages apply whenever you need them:

- [Amendments](./lifecycle/amendments.md): change an accepted spec without losing track (`/amend`)
- [Review a pull request](./lifecycle/reviewing-pull-requests.md): at every step (`/pr-review`)

### Concepts

One page per idea. Each says what the idea is, why the scaffold works that way, what is checked, and
what is left to you.

- [The specification](./concepts/specification.md): the spec, not the code, is the truth
- [The constitution](./concepts/constitution.md): which rules are enforced, and which are up to you
- [Process modes](./concepts/process-modes.md): one for building the first version, one for the product in use
- [What's mandatory](./concepts/required-documents.md): the documents your project needs, and why
- [Behaviour](./concepts/behaviour.md): Discovery, Formulation and Automation
- [Decisions (ADRs)](./concepts/decisions.md): why ADRs exist and never change
- [Changes and the archive](./concepts/changes.md): how the spec stays true while you build something new
- [Humans in the loop](./concepts/humans-in-the-loop.md): where an agent has to stop, and what stops it
- [Agents and tools](./concepts/agents-and-tools.md): one set of rules for every agent

### Reference

- Commands
- `sdd.config.yml`
- `spec-lint`
- Constitution at a glance
- Repository map
- Document templates and canonical headings
- Spec Reference syntax
- Status lifecycles
- CI workflows
- GitHub settings
- Glossary
- FAQ

### Cookbook

- Minimal project
- Existing codebase
- Web app with behaviour
- Team setup
- From a forge-md bundle
- Without Claude Code
- Upgrading sdd-starter
- Turning on the a11y and acceptance-test gates

## The example project

The Lifecycle pages follow one project from start to finish, so each step builds on the
last: **Pantry**, a small web app that tracks the food in your kitchen and warns you before
something expires. It is a user-interface app with persistent data and user-facing
behaviour, so its `sdd.config.yml` turns on `ui`, `data`, `behavior` and `prd`. That makes
the PRD, the design spec, the data model and the acceptance scenarios required. Steps that
Pantry skips, such as API contracts and milestones, still get a section saying when you
would need them.

## Maintaining this guide

These rules hold the guide to the same standard as the scaffold it describes.

- **Every claim traces to a file.** If a sentence says what a command does, what
  `spec-lint` checks or what a template contains, the file it comes from must say so at the
  version in the banner. Quote real `spec-lint` output; do not paraphrase it from memory.
- **Never claim more enforcement than the constitution's Status column.** If a rule is
  review-only, say so on the page.
- **Change the guide in the same pull request as the behaviour it describes.** A prompt,
  template, workflow or `spec-lint` change that makes a page wrong updates that page.
- **On release,** update the version banner on this page and on every page that carries
  one, in the release pull request.
- **Keep the README a summary.** It links here; it does not copy guide text.
- **Plain Markdown only (C9).** No front matter: a page's first `#` heading is its title
  and its first paragraph is its description, so the files read cleanly on GitHub. The
  [Contents](#contents) list above is the navigation the rendered site follows.
- **Open decisions stay visible.** Where the scaffold has not decided something, a page
  says so with `[OPEN - REQUIRES INPUT]` rather than inventing an answer, and
  `[INFERRED - CONFIRM]` marks a recommendation the maintainers have not confirmed yet.
  Both markers are removed when the decision is made.
