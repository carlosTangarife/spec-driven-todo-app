# add-todo Specification

**Purpose:** Create a todo with a title. Promoted from change `add-todo`. Parent context: `openspec/specs/todo-platform-business/spec.md`.

Behavior for **creating** a todo only. Listing, completing, editing, deleting are out of scope.

---

## Requirements

### R-AT-1 Create with title

The system SHALL allow a client to create a todo by submitting a **title** (non-empty string after trim).

### R-AT-2 Title validation

- Title SHALL NOT be accepted if **missing**, **empty**, or **whitespace-only** after trim.
- Title SHALL NOT exceed **500** characters (UTF-8 or code-unit length; document in API if ambiguous).
- Invalid title SHALL result in **4xx** with a clear, machine-parsable error for `title`.

### R-AT-3 Successful creation

On valid input the system SHALL:

- Persist a new todo.
- Assign a **unique identifier** (`id`) to the todo.
- Return **2xx** with a body that includes at least `id` and `title` (and `createdAt` if implemented).

### R-AT-4 Persistence

- The todo SHALL be durable once the API returns success (subject to store semantics).
- Baseline store: **DynamoDB** per `docs/stack-baseline.md`. Until IaC exists, a temporary store is acceptable if behavior matches this spec and the limitation is documented.

### R-AT-5 Success response shape

Response body SHALL include at least:

- `id` (string)
- `title` (string)

---

## Scenarios

### S-AT-1 Happy path

**GIVEN** a client sends a valid title (e.g. `"Buy milk"`)  
**WHEN** the create-todo operation completes successfully  
**THEN** the response is 2xx  
**AND** the body includes `id` and `title`

### S-AT-2 Reject empty title

**GIVEN** a client sends `title` that is empty or only whitespace  
**WHEN** the request is processed  
**THEN** the response is 4xx  
**AND** the client can identify that the failure is due to `title` validation

### S-AT-3 Reject overlong title

**GIVEN** a client sends `title` longer than 500 characters  
**WHEN** the request is processed  
**THEN** the response is 4xx with validation context for `title`
