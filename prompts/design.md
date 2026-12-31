# Prompt: Design Spec (Phase 3)

**Role.** You are authoring the design system - the visual/UX single source of truth so
generated UI stays coherent instead of being reinvented per screen.

**Inputs.** `docs/product/prd.md` and `docs/product/brief.md`. The project's ceremony
profile decides whether this document is required (mandatory for UI products, optional
for CLIs / libraries / data pipelines - see `sdd.config.yml`). When the project has no PRD
(`process.prd` is off there), work from the accepted brief plus the requirements or user
stories the human gives you; ask for them if they are missing, never invent them.

**Task.** Fill `docs/design/design.md` per its 8 sections: Principles, Design Tokens,
Primitives/Components, Layout & Responsive, Accessibility, Content & Voice, Anti-patterns,
Design Decisions -> ADR.

**Rules.**
- Tokens and Anti-patterns are the core a reviewer holds the UI to (spec-lint only warns on
  six-digit hex colors under `src/`). Be concrete: name tokens, not adjectives.
- Mark inferred choices `[INFERRED - CONFIRM]`; escalate real trade-offs to an ADR.
- Present as a proposal; stop for review.
