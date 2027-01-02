# What's mandatory

> Applies to **sdd-starter v0.2.0**.

Three documents are always required. The rest depend on what your project is, and you say what it is
in one small file, `sdd.config.yml`. The size of your team plays no part in it.

## Why it works this way

A method that asks everyone for everything ends in one of two ways: people drop it, or they fill in
documents that nobody reads. A method that asks for nothing gives you nothing to check against.

Many methods solve this with levels such as "solo", "team" and "enterprise". That is a poor guess.
One person building an app with a user interface needs a design spec, because they are the design
team. Fifty people building a command-line tool that stores nothing do not need a data model.

So the scaffold asks two better questions: **what is this project made of, and how much planning do
you want?**

## Three groups

| Group | Documents | Why |
| --- | --- | --- |
| **Core**, always | `brief.md`, `technical-spec.md`, `backlog.md` | Why you are building, what you are building, and what comes next. Take one away and the other two lose their meaning. |
| **Shape**, set by `capabilities` | Design spec, API contracts, data model, scenarios | Each belongs to something the project has: a user interface, an API, stored data, behaviour worth agreeing on. |
| **Planning**, set by `process` | PRD, milestones | A choice. A PRD helps when the product has users who are not you, and milestones when the work needs a roadmap. |

The flags are listed in [Set up your
project](../lifecycle/set-up.md#3-declare-the-project-in-sddconfigyml), with starting points for
common kinds of project.

## What "required" means

A required document has to be **adopted**, not only present. `spec-lint` fails when:

- the file is missing;
- it still has one of the placeholders on `spec-lint`'s fixed list, such as `[Product Name]` or a
  `YYYY-MM-DD` date in a table;
- one of the template's fixed section headings is gone, renamed or translated. You may replace the
  headings of its samples, such as `[Component Name]`.

Behaviour is the exception, because it is a folder and not a document: with `capabilities.behavior`
on, you need at least one `.feature` file of your own.

If a section does not apply to you, keep the heading and write "Not applicable". The next reader
then knows that you thought about it.

**Not required does not mean not allowed.** You can write a data model with the flag off.
`spec-lint` just will not check what is in it, even when it is half finished.

## What you cannot turn off

The flags decide which documents you write. They do not change the rules. In every project, large or
small:

- the constitution applies;
- tasks and pull requests carry a Spec Reference;
- ADRs are accepted by a person, and then stay as they are;
- an accepted spec does not change without a record.

## Choosing your flags

- **Start with few.** Everything is off by default. Turn a flag on when the project grows that part.
- **Later, turn it on with its document.** Before your technical spec is filled in, set the flags
  whenever you like. After that, `spec-lint` fails from the moment a flag is `true` until its
  document is filled in, so put both in one pull request.
- **In `sustain` mode, plan for it.** The data model and the API contracts live in `docs/spec/`,
  where documents change only when you deliver a [change](./changes.md). Turn the flag on in the
  pull request that delivers it.
- **Turning one off is a decision too.** If a document has become a burden, first ask whether it is
  the document or its size.

`overrides` in the same file can require a document or release you from it, whatever the flags say.
That works on the three core documents as well, which is a good reason to look twice at a pull
request that edits this file. An override does not affect the check for scenarios.

## What is checked, and what is not

`spec-lint` enforces the set you declared. It cannot tell whether you declared the right one: an app
with a user interface and `ui: false` passes. Nothing at all is required while the technical spec is
still the template, so that a fresh copy of the scaffold is not covered in errors.

## See also

- [`docs/profiles.md`](../../docs/profiles.md): the reasoning, and more starting points
- [Working without a PRD](../lifecycle/set-up.md#working-without-a-prd)
- [Process modes](./process-modes.md): the setting in the same file that is not about documents
