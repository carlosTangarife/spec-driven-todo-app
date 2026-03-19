import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Todo } from '../domain/todo.entity';
import type { TodoRepository } from '../domain/ports/todo-repository.port';
import { TODO_REPOSITORY } from '../domain/ports/todo-repository.port';

/**
 * Application use case: update an existing todo by id. Validation via UpdateTodoDto + ValidationPipe (4xx).
 * Returns 404 when todo is not found (R-ET-2).
 */
@Injectable()
export class UpdateTodoHandler {
  constructor(
    @Inject(TODO_REPOSITORY) private readonly todoRepository: TodoRepository
  ) {}

  async execute(id: string, title: string): Promise<Todo> {
    const updated = await this.todoRepository.update(id, title);
    if (!updated) {
      throw new NotFoundException('Todo not found');
    }
    return updated;
  }
}
