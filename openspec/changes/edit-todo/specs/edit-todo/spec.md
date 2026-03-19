# Spec delta: edit-todo

**Change:** edit-todo. **Parent:** `openspec/specs/todo-platform-business/spec.md`. Builds on `openspec/specs/add-todo/spec.md` and `openspec/specs/list-todos/spec.md`.

Behavior for **updating** an existing todo by id (title only). Delete, complete, and other fields are out of scope.

---

## Requirements

### R-ET-1 Update by id

The system SHALL allow a client to **update an existing todo** by supplying its **id** and a new **title** (non-empty string after trim, max 500 characters). Same validation rules as create (R-AT-2).

### R-ET-2 Not found

When the supplied **id** does not match any persisted todo, the system SHALL respond with **404** and a clear indication that the resource was not found.

### R-ET-3 Validation

- Title SHALL NOT be accepted if **missing**, **empty**, or **whitespace-only** after trim, or if it exceeds **500** characters. Invalid title SHALL result in **4xx** with a machine-parsable error for `title` (same as create).

### R-ET-4 Success response

On valid input and existing id, the system SHALL:

- Update the persisted todo with the new title.
- Return **200** with a body that includes at least `id` and `title` (the updated todo). Same shape as create/list.

### R-ET-5 Consistency

- After a successful update, a subsequent list or get of that todo SHALL return the updated title.

---

## Scenarios

### S-ET-1 Happy path

**GIVEN** a todo exists with id `id1` and title `"Old title"`  
**WHEN** the client sends a valid update (e.g. PATCH `/todos/id1` with `{ "title": "New title" }`)  
**THEN** the response is 200  
**AND** the body includes `id` and `title` with the new title  
**AND** the stored todo is updated

### S-ET-2 Not found

**GIVEN** no todo exists with the supplied id  
**WHEN** the client sends an update request for that id  
**THEN** the response is 404  
**AND** the client can identify that the todo was not found

### S-ET-3 Reject invalid title

**GIVEN** a todo exists with the supplied id  
**WHEN** the client sends an update with title empty, whitespace-only, or longer than 500 characters  
**THEN** the response is 4xx with validation context for `title`  
**AND** the stored todo is not changed
