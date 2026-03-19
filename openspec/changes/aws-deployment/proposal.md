# Change: aws-deployment

## Business intent

Deploy the todo platform to **AWS** using **infrastructure as code (IaC)** so that the frontend is served via S3 + CloudFront and the backend runs on App Runner, with DynamoDB for persistence. All production resources are defined in code; no manual creation.

## Why this change

- **Delivery:** The app currently runs only locally. Production deployment is required per `AGENTS.md` and `docs/stack-baseline.md`.
- **Consistency:** IaC ensures repeatable, auditable environments and aligns with R-2 in `openspec/specs/todo-platform-business/spec.md` (deployable via defined CI/CD and IaC).
- **Single source of truth:** Stack baseline already specifies S3, CloudFront, App Runner, DynamoDB, and Secrets Manager/SSM; this change implements that stack.

## In scope

- **IaC foundation:** One CDK (or Terraform) app in the repo; one stack per environment (e.g. dev/prod); naming reflects domain (e.g. `todo-table`, web bucket).
- **Static hosting (web):** S3 bucket for built frontend assets; CloudFront distribution to serve the web app.
- **API on App Runner:** Container image for the NestJS API (Dockerfile); ECR repository; App Runner service running the API.
- **Single entry point:** CloudFront with default behavior → S3 (web) and path pattern `/api/*` → App Runner origin, so the frontend can call `/api` on the same origin.
- **DynamoDB:** Table for todos; API configured to use it (DynamoDB adapter implementing the existing repository port) or documented placeholder until adapter is wired.
- **Secrets/config:** Use SSM Parameter Store or Secrets Manager for any runtime config (e.g. table name); no secrets in code or committed env files.
- **Docs:** Update `docs/` with how to build, deploy, and run the IaC (prerequisites, deploy commands, env vars).

## Out of scope (for now)

- **CI/CD pipeline:** CodeBuild (or equivalent) pipeline for build/test/deploy will be a separate change; this change delivers the IaC and manual deploy path only.
- **Custom domain / HTTPS certificate:** Can use CloudFront default domain; custom domain and ACM cert in a follow-up.
- **Multi-environment automation:** Scripts or CI for multiple envs (dev/staging/prod) can follow; one stack deploy is enough for this change.
- **Auth or billing:** No IAM users, Cognito, or billing features in this change.

## Why scope is limited

Implementing core AWS resources (S3, CloudFront, App Runner, DynamoDB) and a single deploy path keeps the change reviewable and shippable. CI/CD and custom domains are natural follow-ups once the stack is in place.
