import * as path from 'path';
import {
  CfnOutput,
  Fn,
  RemovalPolicy,
  Stack,
  StackProps,
} from 'aws-cdk-lib';
import * as apprunner from 'aws-cdk-lib/aws-apprunner';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as ecr_assets from 'aws-cdk-lib/aws-ecr-assets';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3deploy from 'aws-cdk-lib/aws-s3-deployment';
import * as ssm from 'aws-cdk-lib/aws-ssm';
import { Construct } from 'constructs';

const REPO_ROOT = path.join(__dirname, '../..');

/**
 * Todo platform stack: S3 + CloudFront (web), App Runner (api), DynamoDB.
 * Single CloudFront entry: / -> S3, /api/* -> App Runner.
 */
export class TodoPlatformStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    // --- DynamoDB: todo table (domain-oriented name)
    const todoTable = new dynamodb.Table(this, 'TodoTable', {
      tableName: 'todo-table',
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      removalPolicy: RemovalPolicy.DESTROY,
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
    });

    // --- SSM: table name for API (and documentation)
    const tableNameParam = new ssm.StringParameter(this, 'TodoTableNameParam', {
      parameterName: '/todo-platform/todo-table-name',
      stringValue: todoTable.tableName,
      description: 'DynamoDB table name for todo persistence',
    });

    // --- S3: web app bucket (CloudFront origin only; no public access)
    const webBucket = new s3.Bucket(this, 'TodoWebBucket', {
      bucketName: undefined,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // --- Web build deployment (requires prior: pnpm nx build web)
    const webBuildPath = path.join(REPO_ROOT, 'apps/web/dist');
    const webDeploy = new s3deploy.BucketDeployment(this, 'TodoWebDeploy', {
      sources: [s3deploy.Source.asset(webBuildPath)],
      destinationBucket: webBucket,
      prune: true,
    });

    // --- API image: build from repo root, Dockerfile in apps/api
    const apiImage = new ecr_assets.DockerImageAsset(this, 'TodoApiImage', {
      directory: REPO_ROOT,
      file: 'apps/api/Dockerfile',
      exclude: ['.git', 'node_modules', '**/dist', '**/.nx'],
    });

    // --- App Runner: access role (pull image from ECR)
    const accessRole = new iam.Role(this, 'TodoApiAccessRole', {
      assumedBy: new iam.ServicePrincipal('build.apprunner.amazonaws.com'),
      description: 'App Runner access role to pull API image from ECR',
    });
    apiImage.repository.grantPull(accessRole);

    // --- App Runner: instance role (DynamoDB + SSM)
    const instanceRole = new iam.Role(this, 'TodoApiInstanceRole', {
      assumedBy: new iam.ServicePrincipal('tasks.apprunner.amazonaws.com'),
      description: 'App Runner instance role for API (DynamoDB, SSM)',
    });
    todoTable.grantReadWriteData(instanceRole);
    tableNameParam.grantRead(instanceRole);

    // --- App Runner service
    const appRunnerService = new apprunner.CfnService(this, 'TodoApiService', {
      serviceName: 'todo-api-service',
      sourceConfiguration: {
        authenticationConfiguration: {
          accessRoleArn: accessRole.roleArn,
        },
        autoDeploymentsEnabled: true,
        imageRepository: {
          imageIdentifier: apiImage.imageUri,
          imageRepositoryType: 'ECR',
          imageConfiguration: {
            port: '3000',
            runtimeEnvironmentVariables: [
              { name: 'TABLE_NAME', value: todoTable.tableName },
              { name: 'NODE_ENV', value: 'production' },
            ],
          },
        },
      },
      instanceConfiguration: {
        cpu: '1024',
        memory: '2048',
        instanceRoleArn: instanceRole.roleArn,
      },
      healthCheckConfiguration: {
        protocol: 'HTTP',
        path: '/api',
        interval: 10,
        timeout: 5,
        healthyThreshold: 1,
        unhealthyThreshold: 5,
      },
    });
    appRunnerService.node.addDependency(apiImage.repository);

    // --- CloudFront: origin for App Runner (custom origin)
    // attrServiceUrl is like "https://xxx.region.awsapprunner.com" -> extract host (index 1 after split by '//')
    const appRunnerUrl = appRunnerService.attrServiceUrl;
    const appRunnerOriginDomain = Fn.select(1, Fn.split('//', appRunnerUrl));

    const webOrigin = new origins.S3BucketOrigin(webBucket);
    const appRunnerOrigin = new origins.HttpOrigin(appRunnerOriginDomain, {
      protocolPolicy: cloudfront.OriginProtocolPolicy.HTTPS_ONLY,
    });

    const distribution = new cloudfront.Distribution(this, 'TodoDistribution', {
      defaultBehavior: {
        origin: webOrigin,
        viewerProtocolPolicy:
          cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
      },
      defaultRootObject: 'index.html',
      errorResponses: [
        {
          httpStatus: 403,
          responseHttpStatus: 200,
          responsePagePath: '/index.html',
          ttl: undefined,
        },
        {
          httpStatus: 404,
          responseHttpStatus: 200,
          responsePagePath: '/index.html',
          ttl: undefined,
        },
      ],
      additionalBehaviors: {
        '/api/*': {
          origin: appRunnerOrigin,
          viewerProtocolPolicy:
            cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          cachePolicy: cloudfront.CachePolicy.CACHING_DISABLED,
          allowedMethods: cloudfront.AllowedMethods.ALLOW_ALL,
        },
      },
    });
    distribution.node.addDependency(webDeploy, appRunnerService);

    // --- Outputs
    new CfnOutput(this, 'CloudFrontUrl', {
      value: `https://${distribution.distributionDomainName}`,
      description: 'Todo app URL (web + API via same origin)',
      exportName: 'TodoPlatformCloudFrontUrl',
    });
    new CfnOutput(this, 'AppRunnerServiceUrl', {
      value: appRunnerUrl,
      description: 'App Runner API URL (used as CloudFront /api/* origin)',
      exportName: 'TodoPlatformAppRunnerUrl',
    });
    new CfnOutput(this, 'TodoTableName', {
      value: todoTable.tableName,
      description: 'DynamoDB todo table name',
      exportName: 'TodoPlatformTableName',
    });
  }
}
