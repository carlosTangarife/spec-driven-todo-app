# Spec delta: aws-deployment

**Change:** aws-deployment. **Parent:** `openspec/specs/todo-platform-business/spec.md`.

This spec defines how the todo platform is **deployed to AWS** using infrastructure as code. It does not change business behavior (add, list, edit, delete todos); it provides the production run environment per stack baseline.

---

## Requirements

### R-AWD-1 Infrastructure as code

All AWS resources required to run the todo platform in production SHALL be defined in IaC (e.g. AWS CDK or Terraform) in this repository. Production resources SHALL NOT be created manually.

### R-AWD-2 Static hosting for frontend

- The **web** app (React build output) SHALL be served from an **S3** bucket as the origin of a **CloudFront** distribution.
- The bucket SHALL have public access blocked; access only via CloudFront (OAI or OAC).
- The distribution SHALL be configured so that the root and SPA routes are served correctly (e.g. default root object, error page redirects for client-side routing).

### R-AWD-3 API on App Runner

- The **api** (NestJS) SHALL run as a container on **AWS App Runner**.
- The container image SHALL be stored in **ECR** and SHALL be built from a Dockerfile in the repository (e.g. under `apps/api/`).
- App Runner SHALL be configured with the correct port (e.g. 3000) and health check if required.

### R-AWD-4 Single entry point

- One **CloudFront** distribution SHALL serve both the web app and the API: default behavior → S3 (web); path pattern `/api/*` → App Runner origin.
- The frontend SHALL be able to call the API using the same origin (e.g. `fetch('/api/todos')`) without CORS issues; the API SHALL allow the CloudFront origin (or configured origins) in CORS.

### R-AWD-5 Persistence with DynamoDB

- Todo data SHALL be stored in **DynamoDB** in production (per stack baseline).
- A **DynamoDB table** SHALL be defined in IaC with a schema that supports the todo entity (e.g. id, title).
- The API SHALL use a **DynamoDB adapter** implementing the existing `TodoRepository` port when configured for production; local dev MAY use in-memory store.

### R-AWD-6 Secrets and config

- Secrets and environment-specific config (e.g. table name, CORS origins) SHALL be provided via **AWS SSM Parameter Store** or **Secrets Manager**; they SHALL NOT be committed in code or in repository env files.
- App Runner (or the API runtime) SHALL have IAM permissions to read required parameters and to access the DynamoDB table.

### R-AWD-7 Deploy and documentation

- A single deploy command (e.g. `cdk deploy` or `terraform apply`) SHALL be sufficient to create or update the stack after build steps (web build, Docker image push) are done.
- Documentation SHALL describe: prerequisites, how to build the web app and API image, how to deploy the stack, and how to open the app (CloudFront URL).

---

## Scenarios

### S-AWD-1 Deploy stack

**GIVEN** the IaC project is in the repo and prerequisites (AWS CLI, Docker, Node/pnpm) are installed  
**WHEN** the operator runs the documented build steps and deploy command  
**THEN** the stack is created or updated  
**AND** no production resources are created manually

### S-AWD-2 Web app is served

**GIVEN** the stack is deployed  
**WHEN** a user opens the CloudFront distribution URL  
**THEN** the todo web app loads  
**AND** static assets (JS, CSS) are served from CloudFront (S3 origin)

### S-AWD-3 API is reachable via same origin

**GIVEN** the stack is deployed and the user is on the web app (CloudFront URL)  
**WHEN** the frontend calls `fetch('/api/todos')` (or equivalent)  
**THEN** the request is routed to App Runner  
**AND** the API responds and CORS allows the request

### S-AWD-4 Todos persist in DynamoDB

**GIVEN** the stack is deployed and the API is configured with the DynamoDB table  
**WHEN** a user creates, updates, or deletes a todo via the web app  
**THEN** the API uses the DynamoDB adapter  
**AND** data is stored in the DynamoDB table
