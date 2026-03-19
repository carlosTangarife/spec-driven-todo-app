# Agents and AI Guidelines

This file defines how AI agents and contributors should treat this repository. It is the single source of truth for project mission, non-negotiable rules, and delivery expectations.

---

## Project mission

Deliver a **todo platform** that:

- Solves real user needs for task and list management.
- Stays **easy to evolve** (clear structure, strong typing, domain-oriented design).
- Introduces new capabilities in a **controlled way** (specs, trunk-based flow, review).

---

## Non-negotiable architecture rules

1. **Screaming architecture** — Names and folders reflect the **domain and use cases**, not frameworks. Prefer `todo`, `user`, `billing` over generic `components`, `services`.
2. **Use cases are first-class** — Features and modules are named after what the system does (e.g. list todos, create user), not CRUD or tech layers.
3. **Dependencies point inward** — Domain does not depend on frameworks or infra. Adapters implement ports defined by the application layer.
4. **Single source of truth** — Stack and patterns are defined in `docs/stack-baseline.md` and `docs/architecture.md`. Do not introduce patterns that conflict with them without updating those docs.

---

## Frontend rules

- **React 18** and **TypeScript** (strict). No `any`.
- **Nx**: frontend app is `web`; feature/domain code lives in **libs by feature** (e.g. `libs/todo/`), not by type. Public API of each lib exposes use cases (e.g. `useTodoList`, `TodoFilters`).
- **Separation of logic from presentation** — Business logic and state in hooks/services; UI components stay presentational where possible.
- Run tasks via Nx: `pnpm nx serve web`, `pnpm nx build web`, etc. Prefer the workspace package manager (pnpm).

---

## Backend rules

- **NestJS 11** and **TypeScript** (strict). No `any`.
- **Nx**: backend app is `api`. Modules are organized by **bounded context / domain** (e.g. `TodoModule`, `UserModule`), not by layer. Controllers are thin adapters; application use cases live in handlers/services.
- **REST** with OpenAPI/Swagger for contract. DTOs and validation at boundaries (class-validator, class-transformer).
- Run tasks via Nx: `pnpm nx serve api`, `pnpm nx build api`, etc.

---

## Testing rules

- **Every feature** is expected to have tests (unit and/or integration as appropriate). PRs that change behavior should include or update tests.
- Frontend: **Vitest** + React Testing Library in libs; **Playwright** for critical E2E flows when added.
- Backend: **Jest** for unit and integration tests.
- Tests are part of the definition of done. Do not merge feature work that weakens or removes test coverage without explicit agreement.

---

## Documentation rules

- All project documentation is in **English**.
- **Update documentation** when behavior or architecture changes. This includes `docs/`, OpenSpec specs, and this file when rules change.
- **Meaningful changes** (new capabilities, contract changes, workflow changes) should be reflected in OpenSpec (`openspec/specs/` or `openspec/changes/`) as appropriate.
- Keep docs **concise and enforceable**. Prefer short, actionable statements over long essays.

---

## Branching rules

- **Trunk-based development** is mandatory. The main branch is `main`.
- Work happens in **short-lived branches** off `main`. Branch naming: `feature/<short-description>`, `fix/<short-description>`, or `chore/<short-description>`.
- Merge to `main` only after review (and CI where configured). No long-lived feature branches; integrate frequently.

---

## Delivery rules

- **Source control**: GitHub. All production code and IaC live in this repository.
- **CI/CD**: AWS CodeBuild (or equivalent) for build, test, and deploy. Pipeline is defined as code; no manual-only release steps for production.
- **Infrastructure as code**: All AWS resources (App Runner, S3, CloudFront, DynamoDB, etc.) are defined in IaC (e.g. CDK or Terraform). No manual creation of production resources.
- **Frontend deployment**: Built assets deployed to **S3**, served via **CloudFront**.
- **Backend deployment**: **AWS App Runner** (container-based).
- **Secrets**: AWS Secrets Manager or SSM; no secrets in code or in committed env files.

---

## Nx-specific (for AI agents)

- Use the **nx-workspace** skill when exploring projects, targets, and dependencies.
- Use the **nx-generate** skill for scaffolding (apps, libs, structure) before ad-hoc file creation.
- Run tasks through **Nx** (`pnpm nx run ...`, `pnpm nx run-many ...`, `pnpm nx affected ...`), not by calling underlying tools directly. Prefix with the workspace package manager (pnpm).
- Never guess CLI flags; check Nx docs or `--help` when unsure.
