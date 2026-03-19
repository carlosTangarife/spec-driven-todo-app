import { Injectable } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  DeleteCommand,
} from '@aws-sdk/lib-dynamodb';
import { Todo } from '../domain/todo.entity';
import { TodoRepository } from '../domain/ports/todo-repository.port';
import { randomUUID } from 'crypto';

/**
 * DynamoDB implementation of TodoRepository.
 * Uses TABLE_NAME from env; table has partition key id (string), attribute title (string).
 */
@Injectable()
export class DynamoDbTodoRepository implements TodoRepository {
  private readonly docClient: DynamoDBDocumentClient;
  private readonly tableName: string;

  constructor() {
    const tableName = process.env.TABLE_NAME;
    if (!tableName) {
      throw new Error(
        'TABLE_NAME environment variable is required for DynamoDbTodoRepository'
      );
    }
    this.tableName = tableName;
    const client = new DynamoDBClient({});
    this.docClient = DynamoDBDocumentClient.from(client);
  }

  async create(title: string): Promise<Todo> {
    const id = randomUUID();
    const todo: Todo = { id, title };
    await this.docClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: { id: todo.id, title: todo.title },
      })
    );
    return todo;
  }

  async findAll(): Promise<Todo[]> {
    const result = await this.docClient.send(
      new ScanCommand({ TableName: this.tableName })
    );
    return (result.Items ?? []) as Todo[];
  }

  async update(id: string, title: string): Promise<Todo | null> {
    const result = await this.docClient.send(
      new GetCommand({
        TableName: this.tableName,
        Key: { id },
      })
    );
    if (!result.Item) return null;
    const updated: Todo = { id, title };
    await this.docClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: { id: updated.id, title: updated.title },
      })
    );
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const getResult = await this.docClient.send(
      new GetCommand({
        TableName: this.tableName,
        Key: { id },
      })
    );
    if (!getResult.Item) return false;
    await this.docClient.send(
      new DeleteCommand({
        TableName: this.tableName,
        Key: { id },
      })
    );
    return true;
  }
}
