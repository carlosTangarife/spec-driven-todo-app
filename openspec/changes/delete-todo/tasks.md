# Tasks: delete-todo

## Contracts

- [x] Define delete-todo API: method (DELETE), path (`/todos/:id`), success (204 No Content or 200), 404 (not found).
- [x] Align frontend types/calls with the contract (no response body on success, or minimal).

## Backend (`api`)

- [x] Add `delete(id)` (or `remove(id)`) to TodoRepository port and InMemoryTodoRepository; return void or boolean (existed).
- [x] Add DeleteTodoHandler; return 404 if id not found, otherwise perform delete and return success.
- [x] Expose endpoint (e.g. `DELETE /todos/:id`) in TodoController; return 204 on success, 404 if not found.

## Frontend (`web`)

- [x] Add delete action per todo (e.g. Delete button); call delete API; refresh list or update local state on success.
- [x] Show 404 or network errors if delete fails.

## Tests

- [ ] Backend: unit test for 404 and success; optional integration (deferred: api has no test target yet).
- [x] Frontend: at least one test for delete flow or delete API call.

## Docs

- [ ] Promote spec to `openspec/specs/delete-todo/spec.md` when done (via `/openspec-archive`).
