# Spec delta: delete-todo

**Change:** delete-todo. **Parent:** `openspec/specs/todo-platform-business/spec.md`. Builds on `add-todo`, `list-todos`, and `edit-todo`.

Behavior for **deleting** an existing todo by id. Bulk delete, soft delete, and undo are out of scope.

---

## Requirements

### R-DT-1 Delete by id

The system SHALL allow a client to **delete an existing todo** by supplying its **id** (e.g. `DELETE /todos/:id`).

### R-DT-2 Not found

When the supplied **id** does not match any persisted todo, the system SHALL respond with **404** and a clear indication that the resource was not found.

### R-DT-3 Success response

On valid id and existing todo, the system SHALL:

- Remove the todo from persistence.
- Return **204 No Content** (preferred) or **200** with no body or minimal confirmation. No response body required.

### R-DT-4 Consistency

After a successful delete, a subsequent list SHALL NOT include the deleted todo.

---

## Scenarios

### S-DT-1 Happy path

**GIVEN** a todo exists with id `id1`  
**WHEN** the client sends a delete request for that id (e.g. `DELETE /todos/id1`)  
**THEN** the response is 204 (or 200)  
**AND** the todo is removed from storage  
**AND** a subsequent list does not include that todo

### S-DT-2 Not found

**GIVEN** no todo exists with the supplied id  
**WHEN** the client sends a delete request for that id  
**THEN** the response is 404  
**AND** the client can identify that the todo was not found  
**AND** no todo is removed
