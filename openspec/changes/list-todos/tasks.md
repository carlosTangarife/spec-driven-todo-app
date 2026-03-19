# Tasks: list-todos

## Contracts

- [x] Define list-todos API: GET, path, success response (array of { id, title }).
- [x] Align frontend types with the contract.

## Backend (`api`)

- [x] Add `findAll()` to TodoRepository port and InMemoryTodoRepository.
- [x] Add ListTodosHandler; GET /todos in TodoController returning array.

## Frontend (`web`)

- [x] Fetch list (e.g. on load); display todos; refresh list after creating a todo if desired.
- [x] Logic in hook or small function; minimal UI.

## Tests

- [x] Frontend: at least one test for list display or load behavior.
- [ ] Backend: optional unit test for handler (deferred if no Jest).

## Docs

- [ ] Promote spec to openspec/specs/list-todos/spec.md when done (optional).
