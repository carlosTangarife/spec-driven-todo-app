# OpenSpec: Archive change

You are archiving an OpenSpec change after it has been implemented. This promotes the spec, marks the change as archived, then **one single commit per feature** (implementation + archive), **merges the feature branch into `main`**, and **switches back to `main`** (see `docs/development-workflow.md`). Flow: work on `feature/<change-id>` → run archive (no commit yet) → **one commit** with everything → merge to `main` → **checkout `main`**.

## What to do

1. **Identify the change id** — User may specify it (e.g. `add-todo`). If not, list folders under `openspec/changes/` or infer from the current branch `feature/<change-id>`.
2. **Promote the spec delta** (optional but recommended):
   - The change has spec(s) under `openspec/changes/<change-id>/specs/<capability>/spec.md`.
   - If the capability is now part of the product, copy or merge the content into the main spec tree, e.g. `openspec/specs/<capability>/spec.md` (create the folder if needed).
   - If a spec already exists at `openspec/specs/<capability>/spec.md`, merge the delta (new requirements and scenarios) into it. Do not duplicate; consolidate.
3. **Archive the change** — Leave the change folder in place and add **`status.md`** in the change folder stating:
   - Status: **Archived**
   - Date archived
   - One line: "Implemented on branch feature/&lt;change-id&gt;. Spec promoted to openspec/specs/&lt;capability&gt;/."
4. **Update `openspec/README.md`** if you documented a "current changes" list or index; remove or update the archived change.
5. **Single commit (after archive)** — Now do **one commit** on the current branch with **all** changes (implementation + promoted spec + status.md + README). Use the same logic as `/openspec-commit`: read `openspec/changes/<change-id>/proposal.md`, infer a conventional message from the full diff vs `main` (e.g. `feat(todo): add edit-todo endpoint and inline edit UI` for implementation + archive). Run `git add` for all relevant paths, then `git commit -m "<message>"`. **One commit per feature** — no separate "docs: archive" commit; the single commit includes code and archive artifacts.
6. **Merge the feature branch into `main`** — Run `git checkout main`, then `git merge --no-ff feature/<change-id>` (or `git merge feature/<change-id>`). If there are conflicts, stop and report; do not resolve automatically.
7. **Switch back to `main`** — After the merge, you are already on `main`. Confirm the branch is `main` (or `master`). If the user's default branch is `master`, use that. The session must end with the working branch set to `main` (or `master`).
   - If the user uses a remote: suggest `git push origin main` and optionally `git branch -d feature/<change-id>` (and push branch deletion if it was pushed).

## If you do not archive to a separate folder

- At minimum, add `openspec/changes/<change-id>/status.md` with status **Archived** and the date, so agents and humans know the change is done and where the canonical spec lives.

## Constraints

- Do not delete the change folder unless the user explicitly asks; archiving means "done and documented", not "removed".
- Keep all docs in English.

Summarize: what was archived, where the spec lives (e.g. `openspec/specs/add-todo/spec.md`), that a single commit was made (implementation + archive), that the feature branch was merged into `main`, and that the working branch is now `main`.
