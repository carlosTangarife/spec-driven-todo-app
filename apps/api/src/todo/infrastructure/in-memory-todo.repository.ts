import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Todo } from '../domain/todo.entity';
import { TodoRepository } from '../domain/ports/todo-repository.port';

/**
 * In-memory todo store. Replace with DynamoDB adapter when IaC exists.
 * @see openspec/changes/add-todo/specs/add-todo/spec.md R-AT-4
 */
@Injectable()
export class InMemoryTodoRepository implements TodoRepository {
  private readonly store = new Map<string, Todo>();

  async create(title: string): Promise<Todo> {
    const id = randomUUID();
    const todo: Todo = { id, title };
    this.store.set(id, todo);
    return todo;
  }

  async findAll(): Promise<Todo[]> {
    return Array.from(this.store.values());
  }

  async update(id: string, title: string): Promise<Todo | null> {
    const existing = this.store.get(id);
    if (!existing) return null;
    const updated: Todo = { id, title };
    this.store.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.store.delete(id);
  }
}
