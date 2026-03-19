import { Todo } from '../todo.entity';

/** Injection token for TodoRepository (required for Nest + isolatedModules). */
export const TODO_REPOSITORY = Symbol('TodoRepository');

/**
 * Port for todo persistence. DynamoDB adapter will implement when IaC exists.
 * @see openspec/changes/add-todo/specs/add-todo/spec.md R-AT-4
 */
export interface TodoRepository {
  create(title: string): Promise<Todo>;
  findAll(): Promise<Todo[]>;
  update(id: string, title: string): Promise<Todo | null>;
  delete(id: string): Promise<boolean>;
}
