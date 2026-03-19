# Architecture baseline

This document defines the baseline architecture for the todo platform. All new work should align with it unless explicitly changed here.

---

## High-level shape

- **Nx monorepo** — One repository. Apps in `apps/`, shared and domain code in `libs/`. Build, test, and serve via Nx; use `pnpm nx` for all tasks.
- **React frontend** — App name: `web`. React 18, TypeScript, Vite. Feature-oriented libs (e.g. `libs/todo/`) with use-case-oriented public APIs.
- **NestJS backend** — App name: `api`. NestJS 11, TypeScript. Modules by bounded context (e.g. `TodoModule`). REST API with OpenAPI contract.
- **Strong typing** — TypeScript strict mode everywhere. No `any`. Shared types and API contract (OpenAPI → frontend types/schemas) so frontend and backend stay in sync.
- **Separation of logic from presentation** — Business logic and state live in hooks, services, or application handlers; UI and controllers are thin. Domain does not depend on frameworks or infra.
- **Feature-oriented evolution** — Structure by domain/feature (todo, user, etc.), not by technical layer. New capabilities are added as new features or modules, with specs and tests.
- **Infrastructure as code** — All AWS resources are defined in IaC (e.g. CDK or Terraform). No manual production resources.
- **AWS deployment targets** — Frontend: S3 + CloudFront. Backend: App Runner. Database: DynamoDB. Secrets: Secrets Manager / SSM. See `docs/stack-baseline.md` for the full stack.

---

## Repository layout (current)

- `apps/web` — React (Vite) frontend.
- `apps/api` — NestJS backend.
- `infra/` — AWS CDK app (TodoPlatformStack: S3, CloudFront, App Runner, DynamoDB). See `docs/deployment.md`.
- `libs/` — Shared and domain libraries (to be added by feature; see stack-baseline).
- `docs/` — Project documentation (workflow, architecture, stack).
- `openspec/` — Specifications and change records.

---

## Principles

1. **Screaming architecture** — Names and folders describe the problem domain and use cases, not the tech.
2. **Use cases first** — Features and modules are named after what the system does.
3. **Dependencies inward** — Domain and application layers define ports; adapters (UI, HTTP, DB) implement them.
4. **Consistency** — Same domain-oriented patterns on frontend (Nx feature libs) and backend (Nest modules); the repo “screams” the same architecture.

Detailed stack and conventions: `docs/stack-baseline.md`. Delivery and branching: `docs/development-workflow.md` and `AGENTS.md`. Coding and testing standards: `docs/coding-standards.md` and `docs/testing-standards.md`.

---

## Quality gates (CI)

The repository is set up so CI can run:

- **Type checking**: `pnpm run typecheck` (runs `nx run-many -t typecheck -p web api`).
- **Linting**: `pnpm run lint` (runs `nx run-many -t lint -p web api`).
- **Build**: `pnpm run build` (runs `nx run-many -t build -p web api`).
- **Tests**: When test targets exist, run `nx run-many -t test -p web api` (or include in a single `ci` script).

Run all of the above with `pnpm run ci`. Add `test` to the pipeline when tests are introduced.
