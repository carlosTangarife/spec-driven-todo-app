# list-todos Specification

**Purpose:** List all todos. Promoted from change `list-todos`. Parent context: `openspec/specs/todo-platform-business/spec.md`.

Behavior for **listing** all todos. Filtering, pagination, complete/edit/delete are out of scope.

---

## Requirements

### R-LT-1 List all todos

The system SHALL allow a client to **list all todos** via a GET request.

### R-LT-2 Response shape

- Response SHALL be **200** with a JSON **array** of todo items.
- Each item SHALL include at least `id` (string) and `title` (string), matching the create response shape.
- When there are no todos, the response SHALL be **200** with an empty array `[]`.

### R-LT-3 Consistency

- Listed todos SHALL be those persisted by the create-todo capability (same store).

---

## Scenarios

### S-LT-1 Empty list

**GIVEN** no todos exist  
**WHEN** the client GETs the list  
**THEN** the response is 200  
**AND** the body is `[]`

### S-LT-2 List with items

**GIVEN** one or more todos exist  
**WHEN** the client GETs the list  
**THEN** the response is 200  
**AND** the body is an array of objects with `id` and `title`  
**AND** each item corresponds to a persisted todo
