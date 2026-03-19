# Deployment (AWS)

This document describes how to build and deploy the todo platform to AWS using the CDK stack in `infra/`. It covers prerequisites, build steps, and the deploy command.

## Prerequisites

- **Node.js** 20 LTS and **pnpm** (workspace package manager).
- **AWS CLI** configured with credentials and a default region (e.g. `aws configure`).
- **Docker** (for building the API image; CDK uses it to build and push the image to ECR).
- **AWS CDK** is installed as a dev dependency in `infra/`; run from the `infra/` directory or use `pnpm --filter todo-platform-infra exec cdk`.

## Local test: API in Docker + web dev server

To verify the API image and web integration without deploying to AWS:

1. **Build the API image** (from repo root):

   ```bash
   docker build -f apps/api/Dockerfile -t todo-api:local .
   ```

2. **Run the API container** (no `TABLE_NAME` = in-memory store). If port 3000 is free:

   ```bash
   docker run -d --name todo-api-test -p 3000:3000 todo-api:local
   ```

   If 3000 is already in use, use another host port (e.g. 3001) and point the web proxy to it:

   ```bash
   docker run -d --name todo-api-test -p 3001:3000 todo-api:local
   ```

3. **Run the web app** and point it at the API:

   - If the API is on **3000**: `pnpm nx serve web` (default proxy is `http://localhost:3000`).
   - If the API is on **3001**: `$env:VITE_API_PROXY_TARGET="http://localhost:3001"; pnpm nx serve web` (PowerShell) or `VITE_API_PROXY_TARGET=http://localhost:3001 pnpm nx serve web` (bash).

4. Open **http://localhost:4200** and use the todo app; requests to `/api` go to the container.

5. **Stop the container** when done: `docker stop todo-api-test` (and optionally `docker rm todo-api-test`).

## Build steps (before deploy)

1. **Build the web app** (required for S3/CloudFront deployment):

   ```bash
   pnpm nx build web
   ```

   Output is in `apps/web/dist/`. The CDK stack deploys this folder to the S3 bucket.

2. **API image** is built by CDK during `cdk deploy` from the Dockerfile at `apps/api/Dockerfile` (context: repo root). No separate build/push step is required if you use `cdk deploy`.

## Deploy the stack

1. **Install infra dependencies** (from repo root):

   ```bash
   cd infra && pnpm install && cd ..
   ```

2. **Bootstrap CDK** (once per account/region):

   ```bash
   cd infra && pnpm exec cdk bootstrap
   ```

3. **Synthesize** (optional, to check the generated CloudFormation):

   ```bash
   cd infra && pnpm exec cdk synth
   ```

4. **Deploy**:

   ```bash
   cd infra && pnpm exec cdk deploy
   ```

   Approve the IAM changes when prompted. The first deploy builds the API Docker image, pushes it to ECR, creates the App Runner service, S3 bucket, CloudFront distribution, and DynamoDB table.

## After deploy

- **App URL:** The stack outputs **CloudFrontUrl** (e.g. `https://d1234abcd.cloudfront.net`). Open this URL to use the todo app (web + API on the same origin).
- **API only:** The **AppRunnerServiceUrl** output is the direct App Runner URL (used by CloudFront as the `/api/*` origin).
- **DynamoDB:** Table name is output as **TodoTableName** (`todo-table`). The API receives it via the `TABLE_NAME` environment variable set by the stack.

## Environment variables (API)

When running on App Runner, the stack sets:

- `TABLE_NAME` — DynamoDB table name for todo persistence.
- `NODE_ENV` — `production`.
- `PORT` — `3000` (used by the container).

Optional (not set by stack):

- `CORS_ORIGIN` — Allowed CORS origin(s). Default is `*`. For production you may set this to the CloudFront distribution URL.

## SSM parameter

The stack creates an SSM parameter:

- **Name:** `/todo-platform/todo-table-name`
- **Value:** The DynamoDB table name (for documentation or other consumers).

## Destroying the stack

```bash
cd infra && pnpm exec cdk destroy
```

This removes the CloudFront distribution, S3 bucket (and objects), App Runner service, ECR repository (for the asset), DynamoDB table, and SSM parameter.
