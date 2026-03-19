# Stack Baseline

Stack and conventions for this workspace. Aligned with **screaming architecture**: structure and naming must make the **domain and use cases** obvious, not the frameworks.

---

## Workspace

- **Nx** (monorepo): apps + libs, affected commands, caching, dependency graph.
- **Package manager**: pnpm (preferred) or npm.
- **Enforcement**: `nx.json` and `project.json` per app/lib; no ad-hoc scripts at root for build/test.

---

## Frontend

| Concern        | Choice        | Version / Notes                                      |
|----------------|---------------|------------------------------------------------------|
| Runtime        | React         | 18.x (concurrent features, Suspense)                 |
| Language       | TypeScript    | 5.x, strict mode                                     |
| Data fetching  | TanStack Query| 5.x (React Query)                                    |
| API client     | Zodios        | Typed REST client; schemas with Zod                  |
| Validation     | Zod           | Shared schemas (API + forms)                         |
| Routing        | React Router  | 6.x (data APIs, loaders, actions)                    |
| Styling        | CSS / Tailwind| Utility-first; design tokens in `tailwind.config.js`; see `docs/ui-styling.md` for tokens and conventions |
| Forms          | React Hook Form + Zod | Validation via `zodResolver`                  |
| Testing        | Vitest + React Testing Library | Unit + integration in libs     |
| E2E            | Playwright    | Critical user flows per feature                      |

- **Screaming architecture (frontend):**  
  - Nx libs by **feature/domain** (e.g. `libs/todo/`, `libs/auth/`), not by type (`components/`, `hooks/`).  
  - Public API of each lib = **use cases** (e.g. `useTodoList`, `TodoFilters`), not generic names.  
  - Shared UI in a dedicated lib (e.g. `libs/ui`) only for truly generic pieces; feature-specific UI stays in feature libs.

---

## Backend

| Concern        | Choice        | Version / Notes                                      |
|----------------|---------------|------------------------------------------------------|
| Runtime        | Node.js       | 20 LTS                                               |
| Framework      | NestJS        | 11.x                                                 |
| Language       | TypeScript    | 5.x, strict mode                                     |
| API style      | REST          | Resource-oriented; OpenAPI/Swagger for contract      |
| Validation     | class-validator + class-transformer | DTOs at boundaries        |
| Persistence    | Per use case  | See Infra                                            |
| Testing        | Jest          | Unit (services) + integration (controllers, DB)        |

- **Screaming architecture (backend):**  
  - Modules by **bounded context / domain** (e.g. `TodoModule`, `UserModule`), not by layer (`controllers/`, `services/`).  
  - Each module exposes **application use cases** (e.g. `CreateTodoHandler`, `ListTodosHandler`); controllers are thin adapters.  
  - Folder structure inside a module: `application/` (handlers, ports), `domain/` (entities, value objects), `infrastructure/` (repositories, external APIs). Optional CQRS per context if complexity justifies it.

---

## Infra

| Concern        | Choice        | Notes                                                |
|----------------|---------------|------------------------------------------------------|
| IaC            | AWS (CDK or Terraform) | One stack per environment; no manual resources.   |
| Compute        | AWS App Runner| Container-based; one service per app if needed       |
| Database       | DynamoDB      | Single-table or multi-table by bounded context       |
| Object storage| S3            | Blobs, exports, static assets                        |
| CDN            | CloudFront    | Static assets and API caching where appropriate      |
| Secrets       | AWS Secrets Manager / SSM | No secrets in code or env files in repo.        |

- **Screaming architecture (infra):**  
  - Resources and naming reflect **domain** (e.g. `todo-table`, `user-uploads-bucket`), not generic names (`data-table`, `bucket-1`).  
  - One stack (or sub-stack) per bounded context when it simplifies ownership and blast radius.
  - **IaC location:** `infra/` at repo root; AWS CDK (TypeScript). See `docs/iac-choice.md` and `docs/deployment.md`.

---

## Cross-cutting

- **API contract:** OpenAPI (Swagger) generated from backend; frontend types/schemas derived from it (Zodios + Zod where possible).
- **Monorepo structure:**  
  - `apps/` — deployable frontend and backend apps.  
  - `libs/` — domain/feature libs (scream the product) and shared kernel (e.g. `shared-types`, `shared-config`).  
- **Documentation:** Context7 for Nx, React 18, NestJS 11, and any other adopted libs.

---

## Principles (recap)

1. **Names and folders describe the problem domain**, not the tech (no “components”, “services” at top level; prefer “todo”, “user”, “billing”).
2. **Use cases are first-class:** features and modules are named after what the system does (e.g. “list todos”, “create user”), not CRUD or framework terms.
3. **Dependencies point inward:** domain does not depend on frameworks or infra; adapters implement ports defined by the application layer.
4. **Consistency:** same patterns for frontend (Nx feature libs) and backend (Nx apps + Nest modules by domain) so the repo “screams” the same architecture.
