# Tasks: edit-todo

## Contracts

- [x] Define update-todo API: method (PATCH or PUT), path (e.g. `/todos/:id`), request body (`title`), success (200 + body), 404 (not found), 4xx (validation).
- [x] Align frontend types with the contract.

## Backend (`api`)

- [x] Add `update(id, title)` (or `findById` + update) to TodoRepository port and InMemoryTodoRepository.
- [x] Add UpdateTodoHandler (or EditTodoHandler); validate title same as create (empty/whitespace, max 500); return 404 if id not found.
- [x] Expose endpoint (e.g. PATCH `/todos/:id`) in TodoController; return updated todo on success.

## Frontend (`web`)

- [x] Allow selecting a todo and editing its title (e.g. inline edit or edit form); call update API; refresh list or update local state on success.
- [x] Show validation and 404 errors; logic in hook or small function.

## Tests

- [ ] Backend: unit test for validation and 404; optional integration (deferred: api has no test target yet).
- [x] Frontend: at least one test for edit flow or update API call.

## Docs

- [ ] Promote spec to `openspec/specs/edit-todo/spec.md` when done (optional).
