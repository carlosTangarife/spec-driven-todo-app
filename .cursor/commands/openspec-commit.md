# OpenSpec: Intelligent commit

You are generating a **conventional commit message** for the current OpenSpec feature branch. Use the repo standard (see `docs/development-workflow.md`, "Commit message standard") and infer the message from the **diff vs main** and the **proposal** (and archive context if applicable).

## What to do

1. **Current branch** — Run `git branch --show-current`. If the branch is not `feature/<something>`, you can still suggest a message from the diff; mention the branch.
2. **Change id** — If the branch is `feature/<change-id>`, use `<change-id>` (e.g. `edit-todo`). Otherwise infer from folder names under `openspec/changes/` or ask.
3. **Diff** — Run `git diff main` (or `git diff master` if the default branch is `master`) to see uncommitted and staged changes. If the user wants to commit only staged files, use `git diff --cached main`. Summarize what changed (areas: api, web, openspec, docs).
4. **Proposal** — Read `openspec/changes/<change-id>/proposal.md` if it exists. Use the business intent and scope to phrase the commit.
5. **Archive context** — If `openspec/changes/<change-id>/status.md` exists and says "Archived", the change is already archived; the commit is likely a small fix or follow-up. Otherwise the change is in progress (proposal + implementation).
6. **Build the message** — Follow the **Commit message standard** below. One line summary (max ~72 chars); optionally a body that references the OpenSpec change id.
7. **Suggest or run** — Propose the message to the user. If they asked to commit, run `git add` for relevant paths (or `git add -A` if appropriate) and `git commit -m "<message>"`. If there are multiple logical changes, suggest one commit per concern or a single commit with a summary that covers the scope.

## Commit message standard

Use **Conventional Commits** (lowercase, present tense):

- **feat(scope):** user-facing or API capability (e.g. `feat(todo): add edit-todo endpoint and UI`).
- **fix(scope):** bug fix (e.g. `fix(web): correct list refetch after create`).
- **chore(scope):** tooling, config, or OpenSpec-only changes (e.g. `chore(openspec): add change edit-todo`).
- **docs(scope):** documentation only (e.g. `docs(openspec): archive change edit-todo, promote spec`).
- **test(scope):** tests only (e.g. `test(todo): add TodoList and create-todo tests`).

**Scope** can be: the change id (`edit-todo`), area (`todo`, `web`, `api`), or `openspec`. Prefer short scope. **Description**: start with a verb (add, fix, update, refactor); reference the OpenSpec change id in the body if helpful.

**Format:** `type(scope): short description`  
**Optional body:**  
`OpenSpec change: <change-id>`

## Examples (inferred from diff + proposal)

- Only OpenSpec artifacts added (proposal, tasks, spec delta) → `chore(openspec): add change edit-todo`
- Implementation (api + web + tests) for change edit-todo → `feat(todo): implement edit-todo (OpenSpec edit-todo)`
- Archive: spec promoted + status.md → `docs(openspec): archive change edit-todo, promote spec to specs/edit-todo`

## Constraints

- Do not commit if the user did not ask to; by default only **suggest** the message and the exact `git commit` command.
- If the diff is empty or only whitespace, say so and do not suggest a commit.
- Keep the summary line in English and under ~72 characters.

Summarize: current branch, change id, what the diff contains, and the suggested commit message (and run it only if the user requested the commit).
