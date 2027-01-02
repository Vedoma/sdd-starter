# Process modes

> Applies to **sdd-starter v0.2.0**.

A project is always in one of two modes. In `greenfield` you are building the first version and its
specification. In `sustain` people already use the product, and every change to the spec is
proposed, built and delivered as a unit.

## Why there are two

The two situations need opposite things.

While you are **building the first version**, the spec moves a lot. You learn something, you correct
a section, you go on. Wrapping each correction in a proposal would be paperwork about a product that
does not exist yet.

Once the product is **in use**, a careless edit is expensive. The question is no longer "what should
this be?" but "what exactly will be different, and can we undo it?". A proposal that shows the text
before and after answers that.

A project runs one mode at a time because the mixture is the dangerous case. If some edits go
through a proposal and others go straight into the spec, nobody can say which text was agreed.

## Mode and status are two switches

`process.mode` lives in `sdd.config.yml`. The spec's status lives in its own header. Together they
give you four combinations, and one of them is an error:

| | Spec is `Draft` | Spec is `Accepted` |
| --- | --- | --- |
| **`greenfield`** | Writing the first spec. Edit it freely. | Building the first version. Record each edit as an [amendment](../lifecycle/amendments.md). |
| **`sustain`** | An error: there is nothing agreed to protect. | The product is in use. The spec changes only when a [change](./changes.md) is delivered. |

Most projects walk through the three valid cells in order. An existing codebase takes a shortcut:
write down what is already true, accept it, and switch.

The top right cell deserves the most care. The spec is accepted, so an edit should leave a trace,
but `spec-lint` does not insist on one yet. It passes a pull request that rewrites an accepted
section without a word. Until you switch, review is the only thing between you and a silent edit.

## What changes when you switch

| You want to… | In `greenfield` | In `sustain` |
| --- | --- | --- |
| correct the accepted spec | Amend it directly | Open a change |
| add a feature | Amend the spec, then plan tasks | Open a change; its tasks live with it |
| agree on new behaviour | Write the scenarios in `docs/spec/behavior/` | The same, together with the change, before it is built |
| fix code that does not match the spec | Fix it | Fix it. The spec was right. |
| record a decision | An ADR, linked from the spec in the same pull request. Once the spec is accepted, the link is an amendment. | An ADR now; the link when a change is delivered |

The stricter mode has a gap that is worth knowing. The protection covers `docs/spec/`. The design
spec is in `docs/design/`, so changing it without a change passes the check. Keep to the rule there
anyway.

## Choosing the moment

The spec has to be accepted and merged first. After that, the moment is your choice. A good sign is
that you have started to ask "will this break something for someone?" before you edit the spec.

There is no way back. Once a change has been archived, `greenfield` is an error. If you plan
something large and new in a `sustain` project, open a change for it, or several.

## What is checked, and what is not

`spec-lint` fails a project that:

- does not declare a mode;
- has a change directory while in `greenfield`;
- is in `sustain` without an accepted spec, or with version records that disagree;
- edits `docs/spec/` in a `sustain` pull request that delivers no change. New `.feature` files that
  arrive with an active change are the exception.

The last check compares the pull request with `main`, so it does not run on your machine. Nothing
checks whether you switched too early or too late.

## See also

- [Switch to sustain mode](../lifecycle/sustain.md): the one-line change, and what to finish before
  it
- [Existing codebase](../lifecycle/set-up.md#existing-codebase): the short way in
