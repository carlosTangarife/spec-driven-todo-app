import { Inject, Injectable } from '@nestjs/common';
import type { Todo } from '../domain/todo.entity';
import type { TodoRepository } from '../domain/ports/todo-repository.port';
import { TODO_REPOSITORY } from '../domain/ports/todo-repository.port';

/**
 * Application use case: list all todos. Controller is a thin adapter.
 */
@Injectable()
export class ListTodosHandler {
  constructor(
    @Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository
  ) {}

  async execute(): Promise<Todo[]> {
    return this.todoRepository.findAll();
  }
}
