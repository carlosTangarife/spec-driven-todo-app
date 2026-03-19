import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { TodoRepository } from '../domain/ports/todo-repository.port';
import { TODO_REPOSITORY } from '../domain/ports/todo-repository.port';

/**
 * Application use case: delete a todo by id. Returns 404 when not found (R-DT-2).
 */
@Injectable()
export class DeleteTodoHandler {
  constructor(
    @Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository
  ) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.todoRepository.delete(id);
    if (!deleted) {
      throw new NotFoundException('Todo not found');
    }
  }
}
