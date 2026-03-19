#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { TodoPlatformStack } from '../lib/todo-platform-stack';

const app = new cdk.App();
new TodoPlatformStack(app, 'TodoPlatformStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION ?? 'us-east-1',
  },
  description: 'Todo platform: web (S3+CloudFront), api (App Runner), DynamoDB',
});
