# Tasks: rich-ui

## Contracts / decisions

- [x] Document styling choice: Tailwind (recommended per stack) or Chakra UI; single approach for the app.
- [x] Define design tokens: colors, spacing, typography, border-radius (CSS variables and/or Tailwind theme).

## Frontend (`web`)

- [x] Add and configure Tailwind CSS (or Chakra) in the web app (PostCSS, config, purge/content paths). If Chakra: add provider and base theme.
- [x] Apply tokens and utilities to layout: container, spacing, typography for headings and body.
- [x] Polish existing components: `AddTodoForm`, `TodoList`, list items, Edit/Delete/Submit buttons — consistent look and feedback states (hover, focus, disabled, loading).
- [x] Improve loading, empty, and error states with clear visual treatment (no behavior change).
- [x] Ensure accessibility: focus visible, ARIA where needed, contrast; run a quick pass with axe or similar.
- [ ] Optional: add minimal `React.memo` or tune re-renders only if needed (measure first).

## Performance

- [x] Confirm build output size and runtime CSS are acceptable (Tailwind purge or Chakra tree-shake).
- [x] No regression in LCP/INP for the main todo list and form.

## Tests

- [x] Existing tests still pass; no snapshot-only UI tests unless necessary. Prefer behavior over look.
- [x] If new shared UI primitives, add minimal unit tests for behavior (e.g. button disabled state) — none added; existing coverage sufficient.

## Docs

- [x] Update `docs/stack-baseline.md` or add `docs/ui-styling.md` with: chosen stack (Tailwind/Chakra), token usage, and conventions for new components.
- [ ] Promote spec to `openspec/specs/rich-ui/spec.md` when done (via `/openspec-archive`).
