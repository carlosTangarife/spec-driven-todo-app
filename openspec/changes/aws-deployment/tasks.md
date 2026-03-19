# Tasks: aws-deployment

Implementation checklist. Order is suggestive; follow feature-by-feature (IaC foundation → static hosting → API container + App Runner → DynamoDB → docs).

## Contracts / decisions

- [x] Choose IaC tool: **AWS CDK** (TypeScript) or **Terraform**; document in `docs/` and stick to one.
- [x] Define stack naming and single environment (e.g. `TodoPlatformDev` or `todo-platform-dev`); resource names reflect domain (e.g. `todo-table`, `todo-web-bucket`).

## IaC foundation

- [x] Add infra app or root folder (e.g. `infra/` or `apps/infra`) with CDK (or Terraform) project structure.
- [x] One stack that can be deployed with one command (e.g. `cdk deploy` or `terraform apply`); no manual resource creation.

## Static hosting (web)

- [x] S3 bucket for web app static assets; block public access; bucket used only as CloudFront origin.
- [x] Build output of `web` (e.g. `apps/web/dist` or Nx output) is the asset source; document build command.
- [x] CloudFront distribution: default origin = S3 (web bucket); default root object (e.g. `index.html`); error pages for SPA (e.g. 403/404 → `index.html` if using client-side routing).
- [x] Output CloudFront URL (or distribution ID) so the web app can be opened after deploy.

## API on App Runner

- [x] Dockerfile for the NestJS API (Node 20, build step if needed, run production server); place in `apps/api/` or documented path.
- [x] ECR repository in IaC; image build/push documented (e.g. `docker build`, `docker push`, or CDK `DockerImageAsset`).
- [x] App Runner service: source = ECR image; CPU/memory and port (e.g. 3000) configured; health check path if required.
- [x] App Runner service URL output so it can be used as CloudFront origin.

## Single entry point (CloudFront)

- [x] Add second origin to CloudFront: App Runner service URL (custom origin).
- [x] Cache behavior for path pattern `/api/*`: origin = App Runner; forward necessary headers (e.g. `Host`, `Authorization`, `Content-Type`); no caching for API or short TTL.
- [x] CORS: API (NestJS) allows origin from CloudFront distribution URL (or `*` for dev); config via env or SSM.

## DynamoDB

- [x] DynamoDB table in IaC: name aligned with domain (e.g. `todo-table`); partition key (e.g. `id` or `pk`); attributes per todo entity (id, title, etc.).
- [x] Table name (and region if needed) available to API via env or SSM; no hardcoding in code.
- [x] Implement DynamoDB adapter for `TodoRepository` port in the API; register in TodoModule when table name (or stub) is configured; remove or keep in-memory as fallback for local dev only.

## Secrets / config

- [x] Any secret or config (e.g. table name, allowed CORS origin) in SSM Parameter Store or Secrets Manager; API reads at runtime; document parameter names.
- [x] IAM: App Runner execution role has read access to required SSM/Secrets Manager and DynamoDB table.

## Tests

- [x] No regression: existing `web` and `api` tests still pass. (Web tests pass; api has no test target in Nx.)
- [ ] Optional: minimal integration test that API responds (e.g. health or `/api/todos` GET) when run against deployed stack; document in tasks or follow-up.

## Docs

- [x] Document in `docs/` (e.g. `docs/deployment.md` or extend existing): prerequisites (AWS CLI, Node/pnpm, Docker), how to build web and API image, how to deploy the stack, required env/SSM for API, and how to open the app (CloudFront URL).
- [x] Update `docs/architecture.md` or `docs/stack-baseline.md` if deployment or infra layout is part of the baseline.
