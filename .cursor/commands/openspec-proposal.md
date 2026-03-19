# OpenSpec: New change proposal

You are helping create a new OpenSpec change. Use the **existing** layout under `openspec/` (see `openspec/README.md`).

## What to do

1. **Get the change id** from the user (e.g. `add-remember-me`, `list-todos`). If not provided, ask or infer a short kebab-case id from their message.
2. **Create the change folder**: `openspec/changes/<change-id>/`
3. **Add these files** (minimal and clear):
   - **`proposal.md`** — Business intent, why this change, what is in scope, what is explicitly out of scope, why scope is limited. Concise.
   - **`tasks.md`** — Implementation checklist: contracts, backend, frontend, persistence, tests, docs. One line per task; checkboxes `- [ ]`.
   - **`specs/<capability>/spec.md`** — Spec delta for the capability (e.g. `specs/add-todo/spec.md`). Requirements (SHALL), scenarios (GIVEN/WHEN/THEN) only for this change. No speculative future features.
4. **Optional**: Add `design.md` only if the change needs non-obvious technical decisions (APIs, data model, integrations). If the change is simple, skip it.
5. **Do not** create code or infrastructure in this step. Only OpenSpec artifacts.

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

After creating the files, list what was added and the change id so the user can run `/openspec-apply` next.
