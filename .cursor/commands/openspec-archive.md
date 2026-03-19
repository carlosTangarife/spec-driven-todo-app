# OpenSpec: Archive change

You are archiving an OpenSpec change after it has been implemented. This promotes the spec, marks the change as archived, and **merges the feature branch into `main`** (see `docs/development-workflow.md`). The repo flow is: work on `feature/<change-id>` → **commit (via `/openspec-commit` logic)** → archive = merge to `main`.

## What to do

0. **Commit all work before archiving** — Run the same logic as **`/openspec-commit`**: `git diff main` (or `master`), read `openspec/changes/<change-id>/proposal.md`, and infer a conventional commit message. If there are **uncommitted changes**, run `git add` for the changed paths and `git commit -m "<message>"` with that message so the branch is fully committed before archive and merge. If there is nothing to commit, continue to step 1.
1. **Identify the change id** — User may specify it (e.g. `add-todo`). If not, list folders under `openspec/changes/` or infer from the current branch `feature/<change-id>`.
2. **Promote the spec delta** (optional but recommended):
   - The change has spec(s) under `openspec/changes/<change-id>/specs/<capability>/spec.md`.
   - If the capability is now part of the product, copy or merge the content into the main spec tree, e.g. `openspec/specs/<capability>/spec.md` (create the folder if needed).
   - If a spec already exists at `openspec/specs/<capability>/spec.md`, merge the delta (new requirements and scenarios) into it. Do not duplicate; consolidate.
3. **Archive the change** — Move the whole change folder to an archive location, or leave it in place and add a short **`status.md`** in the change folder stating:
   - Status: **Archived**
   - Date archived
   - One line: "Implemented in &lt;branch/PR or commit range&gt;. Spec promoted to openspec/specs/&lt;capability&gt;/."
4. **Update `openspec/README.md`** if you documented a "current changes" list or index; remove or update the archived change.
5. **Merge the feature branch into `main`** (so the change is integrated):
   - All changes should already be committed (step 0). If anything is still uncommitted, go back to step 0.
   - Run: `git checkout main`, then `git merge feature/<change-id>` (e.g. `git merge --no-ff feature/<change-id>` for a merge commit, or `git merge feature/<change-id>` as the user prefers).
   - If the user uses a remote: suggest `git push origin main` and optionally `git branch -d feature/<change-id>` (and push branch deletion if it was pushed).
   - If merge has conflicts, stop and report them; do not resolve automatically. Ask the user to resolve and run `/openspec-archive` again or merge manually.
   - If the user is not on a feature branch or prefers not to merge (e.g. they will merge via PR), skip the merge step and note in the summary that they should merge `feature/<change-id>` into `main` when ready.

## If you do not archive to a separate folder

- At minimum, add `openspec/changes/<change-id>/status.md` with status **Archived** and the date, so agents and humans know the change is done and where the canonical spec lives.

## Constraints

- Do not delete the change folder unless the user explicitly asks; archiving means "done and documented", not "removed".
- Keep all docs in English.

Summarize what was archived, where the spec now lives (e.g. `openspec/specs/add-todo/spec.md`), and whether the feature branch was merged into `main` (or what the user should do next).
