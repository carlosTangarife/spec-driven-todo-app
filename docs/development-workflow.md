# Development workflow

This document defines how we work in the repository: branching, feature lifecycle, and documentation expectations.

---

## Trunk-based development

We use **trunk-based development** as the mandatory branching model.

- **Main branch**: `main`. It is always releasable (after CI passes).
- **Short-lived branches**: All work is done in branches off `main`. Branches are merged back quickly (typically within a few days), not held for long-running features.
- **Integration**: Merge to `main` only after review (and CI). No long-lived feature branches; integrate frequently to avoid big, risky merges.

---

## Branch naming

Use lowercase, hyphen-separated names:

- `feature/<short-description>` — New capability or user-facing change (e.g. `feature/todo-list-api`, `feature/edit-todo`).
- `fix/<short-description>` — Bug fix (e.g. `fix/login-validation`).
- `chore/<short-description>` — Tooling, docs, refactors (e.g. `chore/upgrade-nx`).

Keep descriptions short and recognizable.

---

## Commit message standard

Use **Conventional Commits** (lowercase, present tense) so history and automation stay consistent:

- **feat(scope):** new user-facing or API capability (e.g. `feat(todo): add edit-todo endpoint and UI`).
- **fix(scope):** bug fix (e.g. `fix(web): correct list refetch after create`).
- **chore(scope):** tooling, config, or OpenSpec-only changes (e.g. `chore(openspec): add change edit-todo`).
- **docs(scope):** documentation only (e.g. `docs(openspec): archive change edit-todo, promote spec`).
- **test(scope):** tests only (e.g. `test(todo): add TodoList tests`).

**Scope** can be the change id, area (`todo`, `web`, `api`), or `openspec`. **Description:** start with a verb (add, fix, update); keep the first line under ~72 characters. Optionally add a body line: `OpenSpec change: <change-id>`.

Use the **`/openspec-commit`** Cursor command to generate a message from `git diff main` and the OpenSpec proposal (and archive context).

---

## OpenSpec and feature branches

OpenSpec changes are developed on **feature branches** and merged to `main` when archived.

1. **New change** — When you create a new OpenSpec change (e.g. via `/openspec-proposal` for `edit-todo`):
   - Create branch **`feature/<change-id>`** from **`main`** (e.g. `feature/edit-todo`).
   - All work for that change (proposal, implementation with `/openspec-apply`) happens on this branch.
2. **Commit** — Before archiving, commit all work with an intelligent message: run **`/openspec-commit`** (or let **`/openspec-archive`** do it, since archive runs the same commit logic first).
3. **Archive** — When you run **`/openspec-archive`** for that change:
   - It first ensures everything is committed (using the same logic as `/openspec-commit`).
   - Then it promotes the spec to `openspec/specs/<capability>/spec.md`, adds `status.md` in the change folder.
   - **Merge** the feature branch into **`main`** (e.g. `git checkout main && git merge feature/edit-todo`).
   - Optionally delete the feature branch after merge.

So: one feature branch per OpenSpec change; before archive, all work is committed (via `/openspec-commit` or the same logic inside `/openspec-archive`); archiving = spec promotion + merge to `main`. If you use a PR workflow, open a PR from `feature/<change-id>` to `main` and merge the PR instead of merging locally; then run `/openspec-archive` to update docs and mark the change archived.

---

## Feature lifecycle

1. **Scope** — Ensure the change is aligned with OpenSpec and architecture. Update a spec or add a change record if the scope is new or non-obvious.
2. **Branch** — Create a branch from `main` with the naming convention above.
3. **Implement** — Code, tests, and any doc updates. Logic separated from presentation; domain-oriented structure (see `docs/architecture.md` and `docs/stack-baseline.md`).
4. **Review** — Open a PR targeting `main`. Every feature or behavior change is expected to have tests reviewed as part of the PR.
5. **Merge** — After approval and CI success, merge to `main`. Delete the branch after merge.

---

## Tests for every feature

- **Expectation**: Every feature or behavior change should include or update tests. PRs that alter behavior are expected to show test updates (unit and/or integration as appropriate).
- Tests are part of the definition of done. Do not merge work that removes or weakens coverage without explicit agreement and a follow-up to restore it.

---

## Documentation when behavior or architecture changes

- When **behavior** or **scope** changes (new capabilities, changed contracts, new workflows), update the relevant docs: `docs/`, OpenSpec specs, or `AGENTS.md` as needed.
- When **architecture** or **patterns** change, update `docs/architecture.md` and/or `docs/stack-baseline.md` so the repo stays consistent.

---

## Meaningful changes and OpenSpec

- **Meaningful changes** (new features, API changes, workflow or delivery changes) should be reflected in OpenSpec:
  - **Specs** under `openspec/specs/` describe what the system does and why (business and technical). Update the relevant spec when scope or behavior changes.
  - **Changes** under `openspec/changes/` can record one-off decisions, ADRs, or RFCs that affect specs or architecture.

Keep specs accurate so they remain the source of truth for the platform’s intended behavior and evolution.
