# Infrastructure as code: AWS CDK

This document records the choice of **AWS CDK (TypeScript)** for the todo platform infrastructure.

## Decision

- **Tool:** AWS CDK (TypeScript).
- **Location:** `infra/` at repository root.
- **Stack name:** `TodoPlatformStack` (single environment; dev/prod can be parameterized later).
- **Resource naming:** Domain-oriented (e.g. `todo-table`, `todo-web-bucket`, `todo-api-service`).

## Rationale

- The codebase is TypeScript; CDK in TypeScript keeps one language and allows sharing types if needed.
- CDK integrates with the AWS ecosystem (DockerImageAsset, IAM, CloudFormation) and supports App Runner, S3, CloudFront, and DynamoDB.
- One stack, one deploy command (`cdk deploy`), after build steps (web build, API image build via CDK asset).

## Out of scope for this choice

- Terraform is not used; the stack baseline allows "CDK or Terraform"; we commit to CDK.
- CI/CD pipeline (e.g. CodeBuild) is a separate change; this choice covers the IaC tool and layout only.
