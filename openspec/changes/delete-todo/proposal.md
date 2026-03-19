# Change: delete-todo

## Business intent

Allow the user to **delete a todo item** by id. With add, list, and edit in place, users need to remove todos they no longer need.

## Why this change

- Core CRUD: delete is the natural complement to create, list, and edit.
- Keeps scope to a single capability (delete by id) without bulk delete, soft delete, or undo.

## In scope

- **Delete** an existing todo by **id** (path parameter).
- API: one endpoint (e.g. `DELETE /todos/:id`). Success: **204 No Content** or **200** with no body / minimal confirmation. **404** when the todo id does not exist.
- Frontend: user can trigger delete for a todo from the list (e.g. Delete button per item); list refreshes after successful delete.

## Out of scope (for now)

- Bulk delete, soft delete, undo/restore.
- Confirmation dialog (optional later); minimal flow first.

## Why scope is limited

Single-item delete by id keeps the contract clear and matches existing patterns (edit by id); extensions can follow in later changes.
