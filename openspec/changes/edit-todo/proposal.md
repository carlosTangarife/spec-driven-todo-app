# Change: edit-todo

## Business intent

Allow the user to **edit a selected todo item** (e.g. change its title). The list already exists (add-todo, list-todos); this adds update-by-id so users can correct or change a todo after creation.

## Why this change

- Natural next step after add and list: users need to fix typos or update the title of an existing todo.
- Keeps scope to a single capability (update by id) without introducing delete, complete, or bulk operations.

## In scope

- **Update** an existing todo by **id** (path or body): client sends the new **title**; validation same as create (non-empty after trim, max 500 chars).
- API: one endpoint (e.g. PATCH or PUT) that accepts id and title; returns the updated todo (id + title) on success.
- **404** when the todo id does not exist; **4xx** for validation errors (same shape as create).
- Frontend: user can select a todo from the list and edit its title (minimal UI: e.g. inline edit or small form); list refreshes after save.

## Out of scope (for now)

- Delete todo, mark complete, due dates, priorities.
- Bulk edit or reorder.
- Editing fields other than title.

## Why scope is limited

Single field (title) and single-item update keep the change small and the contract clear; other fields or actions can follow in later changes.
