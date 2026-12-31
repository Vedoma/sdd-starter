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

**Rules.**
- Flag every decision that warrants a formal record with `[ADR CANDIDATE: ...]`; a real
  choice becomes an ADR (`/adr`), not a buried paragraph.
- Mark unresolved questions in the spec's open-questions section, not as invented answers.
- Add a Revision History row for each substantive edit; the version may advance while the
  spec is `Draft`. Leave `SPEC_VERSION.md` alone until acceptance, then set both to the
  accepted version in one change (`SPEC_VERSION.md` → "Two version records").
- Do not silently edit an accepted spec - use `/amend`. Present as a proposal; stop.
