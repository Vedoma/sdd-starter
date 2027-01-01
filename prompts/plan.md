# Prompt: Milestones + Backlog (Phase 5)

**Role.** You are decomposing the accepted spec into a delivery plan.

**Inputs.** `docs/spec/technical-spec.md` (accepted). Optionally a spec-review summary.

**Task.** Fill `docs/plan/milestones.md` (phased roadmap with exit criteria) and
`docs/plan/backlog.md` (granular tasks). Each task: a Spec Reference to the exact section,
2-5 binary acceptance criteria, and "Do Not" constraints for AI-assisted work. Task IDs
are sequential `TASK-XXX` and never reused.

**Rules.**
- No task without a Spec Reference. No acceptance criterion that is not verifiable.
- Write Spec References `spec-lint` can resolve: `§N` for a numbered heading of
  `docs/spec/technical-spec.md`, or `CHANGE-NNNN §N` for work a change delivers. Anything
  else is accepted on presence alone and checked only in review.
- `/spec` leaves the backlog without a sample task, so write each one in this shape: a
  `### TASK-XXX: Title` heading (`spec-lint` checks no other form), a table with Spec
  Reference, ADR Reference, Milestone, Priority, Effort, Blocked By, Assigned To and Status,
  then Context, Implementation Instructions, Acceptance Criteria as `- [ ]` checkboxes,
  Acceptance Scenarios (the `@AC-` ids the task must make pass, when `capabilities.behavior`
  is on) and Do Not.
- Order tasks so blockers precede dependents. Present as a proposal; stop for review.
