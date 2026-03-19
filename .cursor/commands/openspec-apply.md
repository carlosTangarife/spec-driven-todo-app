# OpenSpec: Apply change

You are implementing an OpenSpec change. The user has approved the proposal and wants you to execute the **tasks** and write code.

## What to do

1. **Identify the change** — User may specify the change id (e.g. `add-todo`). If not, infer from context or list recent changes under `openspec/changes/` and ask.
2. **Read the change**:
   - `openspec/changes/<change-id>/proposal.md` — scope and intent
   - `openspec/changes/<change-id>/tasks.md` — implementation checklist
   - `openspec/changes/<change-id>/specs/**/spec.md` — required behavior (requirements and scenarios)
3. **Implement** following `tasks.md` in order (contracts → backend → persistence → frontend → tests → docs). Tick tasks in `tasks.md` as you complete them (replace `- [ ]` with `- [x]`).
4. **Respect the spec** — Validation, API shape, success/error behavior must match the spec delta. Do not add behavior that is out of scope in the proposal.
5. **Stack and style** — Follow `docs/stack-baseline.md`, `docs/coding-standards.md`, `docs/architecture.md`, and `AGENTS.md`. Use Nx for builds and tasks; TypeScript strict; no `any` unless justified.

## Constraints

- Do not implement features that are marked "excluded" or "future" in the proposal.
- Add or update tests as required by `docs/testing-standards.md` and the change tasks.
- Keep changes minimal and aligned with the spec; avoid over-engineering.

When done, summarize what was implemented and which tasks were completed. If a task is intentionally deferred (e.g. infra), say so clearly.
