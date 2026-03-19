import { Inject, Injectable } from '@nestjs/common';
import type { Todo } from '../domain/todo.entity';
import type { TodoRepository } from '../domain/ports/todo-repository.port';
import { TODO_REPOSITORY } from '../domain/ports/todo-repository.port';

/**
 * Application use case: create a todo. Controller is a thin adapter.
 * Validation (empty, max length) is handled by DTO + ValidationPipe (4xx).
 */
@Injectable()
export class CreateTodoHandler {
  constructor(
    @Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository
  ) {}

  async execute(title: string): Promise<Todo> {
    return this.todoRepository.create(title);
  }
}
