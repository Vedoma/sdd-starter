# Behaviour

> Applies to **sdd-starter v0.2.0**.

Before you build something people will use, you agree on how it behaves, with concrete examples. The
scaffold splits that into three practices: talk about the examples, write them down as scenarios,
and let a machine check some of them.

## Why it works this way

"Show what expires soon" sounds clear. Is today soon? Does food that expired yesterday disappear
from the list? If nobody asks, the agent picks an answer, and it will not tell you that it did.

An example brings the question to the surface: *"It is Thursday the 10th. The cream expired on
Wednesday. Is it on the list?"* Everyone in the room has an opinion about that, and often not the
same one.

The examples come **before** the code for another reason. A test written afterwards tends to
describe what the code does, mistakes included. An example that existed first cannot have been
copied from the code.

## One rule, three practices

This is how one of Pantry's rules travels through all three:

| Practice | Phase | What happens | Result |
| --- | --- | --- | --- |
| **Discovery** | 2 | Sam and Alex ask whether expired food should disappear from the list, and agree that it should not | A rule: food past its date stays visible until someone deals with it |
| **Formulation** | 3 | The agreed example becomes a scenario | `@AC-expiry-2` in `expiry.feature` |
| **Automation** | 6 | The scenario runs against the app | A test that fails if expired food ever disappears |

The value is highest at the top of the table. The conversation finds the misunderstanding while it
is still a sentence. The scenario keeps the agreement precise. The automation keeps it true. You can
stop after the second row and still have most of the benefit, but automation without the
conversation only proves that the code does what the code does.

## What belongs in a scenario

A scenario describes what a user can see. Other rules have better homes:

| Rule | Home | Why |
| --- | --- | --- |
| Expired food is listed first | A scenario | A user notices, and people have to agree on it |
| A failed reminder is retried every 10 minutes | The technical spec | How the system works inside |
| 30 December plus three days is 2 January | A unit test | True without any discussion |

Write the **defining** examples: the normal case, and the rules that would hurt if they were wrong.
A list of every edge case is long, changes often, and hides the few that matter.

## Two levels of detail

Most scenarios describe one capability in detail. A **journey** describes a path through several of
them, such as signing up, ordering and paying. Journeys are few, short and optional. They name the
steps and cite the detailed scenarios instead of repeating them, so that a rule is written down in
one place only.

## Ids are addresses

Each scenario has an id such as `@AC-expiry-2`. The spec and the tasks cite it, and never the other
way round: the scenario was there first. Once a task cites an id, do not rename it and do not use it
again for something else.

When a scenario fails, the code is wrong. An agent may not change a scenario to make it pass. If the
scenario itself is wrong, that is a conversation again, and a person decides.

## What you can leave out

- **All of it,** with `capabilities.behavior: false`. A script or a library may not need it.
- **Discovery,** when a capability is simple and nobody disagrees.
- **Automation,** for a scenario that a cheaper test already covers. The scenarios your tasks cite
  are the ones to automate.
- **Gherkin,** the format of the `.feature` files. The scaffold treats it as a default that you can
  replace, but `spec-lint` looks for `.feature` files, so another format means changing that check
  as well.

## What is checked, and what is not

With the capability on, `spec-lint` checks that:

- at least one `.feature` file of your own is in `docs/spec/behavior/`;
- every `@AC-` id cited in the backlog belongs to a scenario, as soon as one scenario has an id;
- a `.feature` file contains a scenario and at least one `@AC-` id. If not, you get a warning.

It never runs a scenario and does not check the grammar. It also does not notice an id that is used
twice, a scenario without an id next to one that has it, or one scenario that no task cites; it
warns only when none of them are cited. Whether the scenarios came before the code, and whether a
person agreed to them, is for review.

## See also

- [Requirements](../lifecycle/requirements.md#discovery-one-capability-at-a-time): run a Discovery
  conversation
- [Specification](../lifecycle/specification.md#1-acceptance-scenarios): write the scenarios
- [Implementation](../lifecycle/implementation.md#2-choose-how-scenarios-run): choose what runs them
- [`docs/spec/behavior/README.md`](../../docs/spec/behavior/README.md): the full rules
