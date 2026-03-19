# OpenSpec: New change proposal

You are helping create a new OpenSpec change. Use the **existing** layout under `openspec/` (see `openspec/README.md`). Each change is developed on a **feature branch** `feature/<change-id>` from `main`; archiving merges that branch to `main` (see `docs/development-workflow.md`).

## What to do

1. **Get the change id** from the user (e.g. `edit-todo`, `list-todos`). If not provided, ask or infer a short kebab-case id from their message.
2. **Create the feature branch from main** (so all work for this change lives on it):
   - Run `git fetch origin main` (or `git fetch`), then `git checkout main` and `git pull origin main` if the user works with a remote.
   - Create and switch to branch: `git checkout -b feature/<change-id>`.
   - If the user does not use a remote or prefers not to switch branch, skip the checkout and inform them they can create `feature/<change-id>` manually from `main`.
3. **Create the change folder**: `openspec/changes/<change-id>/`
4. **Add these files** (minimal and clear):
   - **`proposal.md`** — Business intent, why this change, what is in scope, what is explicitly out of scope, why scope is limited. Concise.
   - **`tasks.md`** — Implementation checklist: contracts, backend, frontend, persistence, tests, docs. One line per task; checkboxes `- [ ]`.
   - **`specs/<capability>/spec.md`** — Spec delta for the capability (e.g. `specs/add-todo/spec.md`). Requirements (SHALL), scenarios (GIVEN/WHEN/THEN) only for this change. No speculative future features.
5. **Optional**: Add `design.md` only if the change needs non-obvious technical decisions (APIs, data model, integrations). If the change is simple, skip it.
6. **Do not** create code or infrastructure in this step. Only OpenSpec artifacts.
7. **Optional**: Commit the new OpenSpec artifacts on the feature branch: `git add openspec/changes/<change-id>/` and `git commit -m "chore(openspec): add change <change-id>"`. If the user prefers to commit themselves, skip and tell them the branch is ready.

## Structure to create

```
openspec/changes/<change-id>/
├── proposal.md
├── tasks.md
└── specs/
    └── <capability>/
        └── spec.md
```

## Alignment

- Keep everything in **English**.
- Specs and tasks must be **AI-friendly** and **reviewer-friendly**: clear, scoped, no fluff.
- Reference the existing business spec `openspec/specs/todo-platform-business/spec.md` when the change relates to platform behavior.

After creating the files, list what was added, the change id, and the current branch (`feature/<change-id>`). Remind the user that implementation (e.g. `/openspec-apply`) and archiving (e.g. `/openspec-archive`) should happen on this branch; archiving will merge it into `main`.
