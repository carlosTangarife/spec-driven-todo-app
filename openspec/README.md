# OpenSpec

Specifications and change records for the todo platform.

- **specs/** — Business and technical specifications. One folder per spec (e.g. `todo-platform-business`, `add-todo`, `list-todos`, `edit-todo`, `delete-todo`, `rich-ui`). Promoted from changes when a capability is done.
- **changes/** — One folder per change (e.g. `add-todo/`, `edit-todo/`, `delete-todo/`, `rich-ui/`), with `proposal.md`, `tasks.md`, and optional `specs/<capability>/spec.md`. Add `status.md` (Archived) when done and spec is promoted.

**Branches:** Each new change uses a branch `feature/<change-id>` from `main`. Archiving a change promotes the spec and merges that branch into `main`. See `docs/development-workflow.md` (OpenSpec and feature branches).

**Cursor:** Slash commands in `.cursor/commands/`: `/openspec-proposal`, `/openspec-apply`, `/openspec-archive`, `/openspec-commit` (intelligent commit message from diff + proposal).

Keep specs up to date when behavior or scope changes. See `docs/development-workflow.md`.
