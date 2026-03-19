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

- `feature/<short-description>` — New capability or user-facing change (e.g. `feature/todo-list-api`).
- `fix/<short-description>` — Bug fix (e.g. `fix/login-validation`).
- `chore/<short-description>` — Tooling, docs, refactors (e.g. `chore/upgrade-nx`).

Keep descriptions short and recognizable.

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
