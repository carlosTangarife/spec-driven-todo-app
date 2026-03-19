# Tasks: add-todo

Implementation checklist. Order is suggestive.

## Contracts

- [x] Define create-todo API: method, path, request body (`title`), success and error responses (OpenAPI or equivalent).
- [x] Align frontend types/schemas with the contract (e.g. Zod, generated types).

## Backend (`api`)

- [x] Add Nest module/handler for create-todo (domain-oriented naming per `docs/stack-baseline.md`).
- [x] Validate `title`: reject empty/whitespace-only; enforce max length (see spec).
- [x] Persist new todo with generated `id` and `title` (and timestamps if desired).
- [x] Return success payload per spec; map validation errors to 4xx and clear error shape.

## Persistence

- [x] Implement storage adapter (DynamoDB when infra exists; in-memory or stub until then—document in code).
- [x] Keep persistence behind a port/interface for future list/update/delete.

## Frontend (`web`)

- [x] Minimal UI: title input + submit; display validation and API errors; show success.
- [x] Call API via typed client; logic in hook or small function, not in JSX.

## Tests

- [ ] Backend: unit tests for validation; integration or e2e for happy path if feasible. (Deferred: no Jest in api yet.)
- [x] Frontend: at least one test for validation or submit behavior (per `docs/testing-standards.md`).

## Docs

- [ ] Update or add specs if behavior is promoted after merge (optional).
