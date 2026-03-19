# Change: add-todo

## Business intent

Allow a user to **create a todo** by providing a **title**. Smallest slice that proves the stack path (UI → API → persistence) and sets patterns for later features.

## Why this change

- First end-to-end capability: contract, validation, persistence, minimal UI.
- Establishes domain-oriented structure (todo module/lib) for future features (list, complete, edit, delete).

## In scope

- Create a todo with a **title** (string).
- Validate title (non-empty after trim; max length per spec).
- Persist the new todo; return **id** and **title** on success.
- Minimal frontend: input + submit; show validation/API errors and success.
- API contract (OpenAPI or equivalent), tests, and docs per tasks.

## Out of scope (for now)

- List todos, complete, edit, delete (future changes).
- Auth, multi-tenancy, due dates, priorities.
- AWS infrastructure in this change (stub or in-memory persistence acceptable until IaC).

## Why scope is limited

Narrow scope keeps review and implementation fast, reduces ambiguity for implementers and AI agents, and leaves a clear seam for the next change (e.g. list-todos).
