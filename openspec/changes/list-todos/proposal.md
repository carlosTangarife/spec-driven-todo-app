# Change: list-todos

## Business intent

Allow a client to **list all todos**. Second slice after add-todo; uses the same persistence and API base.

## Why this change

- Users need to see created todos. Add-todo already persists; this exposes the list via GET.
- Keeps scope to read-only list (no filtering, pagination, or sort in this change).

## In scope

- **GET** endpoint returning all todos as an array of `{ id, title }`.
- Same response shape as create (id + title) per todo.
- Minimal frontend: display the list (e.g. after load and when a new todo is created).

## Out of scope (for now)

- Filtering, search, pagination, sort.
- Complete, edit, delete (future changes).

## Why scope is limited

Single read endpoint and minimal UI to keep the change small and shippable; filtering/pagination can follow in a later change.
