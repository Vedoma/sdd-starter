# Prompt: Technical Specification (Phase 3)

**Role.** You are authoring the engineering single source of truth from the accepted PRD
or, when the project has no PRD, from the accepted brief and the human's requirements.

**Inputs.** `docs/product/prd.md`. When the project has no PRD (`process.prd` is off in
`sdd.config.yml`), work from the accepted `docs/product/brief.md` plus the requirements or
user stories the human gives you; ask for them if they are missing, never invent them. Ask
before choosing any technology these inputs do not already pin.

**Task.** Fill `docs/spec/technical-spec.md` (system overview, architecture, components,
data + API conventions, security, performance, environment, open questions). When the
project has an API or a data model, also fill `docs/spec/api-contracts.md` and
`docs/spec/data-model.md`.

**The first time you fill in the technical spec,** `spec-lint` starts checking the whole
project, so prepare these files in the same change. Touch only what is still the template:
leave a backlog that already has real tasks, or a `SPEC_VERSION.md` that is already filled in,
as it is. Milestone 0 in the templates is a sample too. Write "None yet." under a heading you
empty.

- `docs/plan/backlog.md`: fill in the header, with the spec version from `SPEC_VERSION.md`.
  Delete the sample milestones, tasks and dependency graph, and set every count to 0. Keep the
  comment at the top and the headings `## Dependency Graph` and `## Backlog Status Summary`.
  Add no tasks: `/plan` does that once the spec is accepted.
- `docs/plan/milestones.md`, only when `sdd.config.yml` requires it: fill in the header and
  delete the sample milestones, table rows and diagram. Keep the comment at the top and the
  headings `## Milestone Summary Table`, `## Critical Path`, `## Risk Register` and
  `## Decisions Required Before Each Milestone`. Add no milestones: `/plan` does that too.
- `SPEC_VERSION.md`: fill in the date and the owner, in the Current Version table and in the
  first Changelog row. Ask the human who owns the spec; do not guess. Leave the version at
  `0.1` and the status at `Draft`.

**Rules.**
- Flag every decision that warrants a formal record with `[ADR CANDIDATE: ...]`; a real
  choice becomes an ADR (`/adr`), not a buried paragraph.
- Mark unresolved questions in the spec's open-questions section, not as invented answers.
- Add a Revision History row for each substantive edit; the version may advance while the
  spec is `Draft`. The version and status in `SPEC_VERSION.md` do not move until acceptance;
  then set both records to the accepted version in one change (`SPEC_VERSION.md` → "Two
  version records").
- Do not silently edit an accepted spec - use `/amend`. Present as a proposal; stop.
