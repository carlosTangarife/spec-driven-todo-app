# Testing standards

This document defines testing expectations for the repository. Tests should add value and stay maintainable.

---

## Tests must add value

- **Every test should justify its existence**: it either guards against a regression, documents behavior, or enables safe refactoring. Avoid tests that only repeat the implementation or assert trivial truths.
- **Prefer testing behavior and outcomes**, not implementation details. When implementation changes, tests should only change when the observable behavior changes.

---

## Arrange / Act / Assert

- **Structure tests clearly**:
  - **Arrange**: Set up data, mocks, and preconditions.
  - **Act**: Execute the behavior under test (one logical action).
  - **Assert**: Check the outcome (return value, state, or side effects).
- Keep each phase obvious. Split into multiple tests rather than one long test with many acts and asserts.

---

## What to test

- **Business rules and domain logic**: Unit tests are the first choice. These should be fast, focused, and easy to read.
- **Integration points** (e.g. API handlers, repositories): Prefer integration tests that hit real or test doubles in a controlled way. Avoid testing framework internals.
- **UI behavior**: Prefer testing user-visible behavior (e.g. with React Testing Library). Avoid testing internal state or DOM structure unless necessary.
- **Avoid trivial tests**: No tests that only assert “it doesn’t throw” or “it returns the same constant” without a clear reason. Prefer tests that would fail if the behavior regressed.

---

## When behavior changes

- **Update tests when behavior changes.** Do not leave outdated tests that no longer match the intended behavior. Fix or remove them in the same change that updates the code.
- **Do not merge** changes that weaken or remove test coverage without an explicit agreement and a follow-up to restore or replace coverage where it matters.

---

## Future features

- **New features** should include meaningful tests where applicable: business logic and critical paths first, then integration and UI as needed.
- **Test scope** should match risk: more tests for complex or critical behavior; fewer for simple, low-risk code. Prefer a small set of strong tests over a large set of weak ones.

---

## Tooling

- **Frontend**: Vitest and React Testing Library for unit and component tests. Playwright for E2E when added.
- **Backend**: Jest for unit and integration tests.
- Run tests via Nx: `pnpm nx test web`, `pnpm nx test api` (when test targets exist). CI should run the same commands.

---

## Summary

- Tests must add value; avoid trivial or redundant tests.
- Use Arrange / Act / Assert; keep tests readable.
- Prefer unit tests for business rules; integration for boundaries.
- Update tests when behavior changes; do not merge coverage-weakening changes without a plan.
- Future features should include meaningful tests; scope by risk and complexity.

For workflow expectations (e.g. tests in PRs), see `docs/development-workflow.md`. For quality gates, see `AGENTS.md`.
