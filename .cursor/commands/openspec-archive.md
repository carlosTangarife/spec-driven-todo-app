# OpenSpec: Archive change

You are archiving an OpenSpec change after it has been implemented and merged. This keeps the spec library up to date and avoids clutter.

## What to do

1. **Identify the change id** — User may specify it (e.g. `add-todo`). If not, list folders under `openspec/changes/` and ask.
2. **Promote the spec delta** (optional but recommended):
   - The change has spec(s) under `openspec/changes/<change-id>/specs/<capability>/spec.md`.
   - If the capability is now part of the product, copy or merge the content into the main spec tree, e.g. `openspec/specs/<capability>/spec.md` (create the folder if needed).
   - If a spec already exists at `openspec/specs/<capability>/spec.md`, merge the delta (new requirements and scenarios) into it. Do not duplicate; consolidate.
3. **Archive the change** — Move the whole change folder to an archive location, or leave it in place and add a short **`status.md`** in the change folder stating:
   - Status: **Archived**
   - Date archived
   - One line: "Implemented in &lt;branch/PR or commit range&gt;. Spec promoted to openspec/specs/&lt;capability&gt;/."
4. **Update `openspec/README.md`** if you documented a "current changes" list or index; remove or update the archived change.

## If you do not archive to a separate folder

- At minimum, add `openspec/changes/<change-id>/status.md` with status **Archived** and the date, so agents and humans know the change is done and where the canonical spec lives.

## Constraints

- Do not delete the change folder unless the user explicitly asks; archiving means "done and documented", not "removed".
- Keep all docs in English.

Summarize what was archived and where the spec now lives (e.g. `openspec/specs/add-todo/spec.md`).
