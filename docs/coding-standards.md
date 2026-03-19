# Coding standards

This document defines coding and quality expectations for the repository. All new code should align with these standards.

---

## Strong typing

- **TypeScript strict mode** is enabled at the workspace level. Do not disable strict options in app or lib configs without explicit justification documented in code or in a change record.
- **No `any`** unless explicitly justified (e.g. interop with an untyped library). Use `unknown` and narrow, or define proper types. The linter reports `@typescript-eslint/no-explicit-any` as an error.
- **Explicit types** for public APIs: function parameters and return types, component props, and module boundaries. Let TypeScript infer only inside small, obvious blocks.
- **Shared types** for data crossing boundaries (API contracts, DTOs, shared domain). Prefer a single source of truth (e.g. OpenAPI → generated or hand-maintained types).

---

## Small functions and small components

- **Functions**: Prefer under ~15–20 lines. Extract logic into well-named helpers or hooks. One clear responsibility per function.
- **Components**: Keep React components small and focused. Split large UIs into smaller components or extract logic into hooks.
- **Avoid giant files**. If a file grows beyond ~200–250 lines, consider splitting by responsibility or feature. No hard limit, but use it as a trigger to refactor.

---

## Separation of logic from presentation

- **Business logic** lives in hooks, services, or application-layer handlers—not inside UI components or controllers.
- **Presentation**: Components and controllers should mainly orchestrate and render; they call into hooks or services for behavior and state.
- **Domain** does not depend on frameworks or infrastructure. Adapters (UI, HTTP, DB) depend on ports defined by the application/domain layer.

---

## Feature-oriented organization

- **Structure by domain/feature**, not by technical type. Prefer `libs/todo/`, `libs/auth/` over a single `libs/components/` or `libs/services/`.
- **Public API of each lib** should expose use cases and domain concepts (e.g. `useTodoList`, `TodoFilters`), not generic or framework-centric names.
- **Naming** should be meaningful and consistent: avoid abbreviations and cryptic names. Names should describe intent and domain.

---

## Reuse and abstraction

- **Reuse when it adds value**: shared types, validation, and small utilities are good candidates. Duplicate when the cost of abstraction is higher than the cost of a little duplication.
- **No premature abstractions**: Extract shared code when you have at least two real use cases, not in advance. Prefer clarity and simplicity over DRY when the abstraction would be speculative.

---

## Naming and style

- **PascalCase** for components, types, interfaces, and classes. **camelCase** for variables, functions, and properties.
- **Consistent naming** across the repo: same concept should use the same term (e.g. “todo” vs “task” should be decided and used consistently).
- **Files**: Match the primary export (e.g. `UserCard.tsx` for a component named `UserCard`). Prefer named exports; use default export only when required by the framework or convention (e.g. Next.js pages).

---

## Linting and formatting

- **ESLint** and **TypeScript** are the source of truth for style and type safety. Fix lint errors; do not disable rules without a short comment or change record explaining why.
- **Unused parameters**: Prefix with `_` when intentionally unused (e.g. `_req` in a handler). The linter allows `_`-prefixed names.
- **Formatting**: Use the workspace formatter (e.g. Prettier) and run it before committing. CI may run format checks in the future.

---

## Summary

- Strict typing, no `any` unless justified.
- Small functions and components; avoid giant files.
- Logic separate from presentation; domain-oriented structure.
- Feature-oriented organization and meaningful naming.
- Practical reuse; no premature abstractions.
- Lint and format; keep the codebase consistent.

For architecture and stack details, see `docs/architecture.md` and `docs/stack-baseline.md`.
