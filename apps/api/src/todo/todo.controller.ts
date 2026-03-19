import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateTodoHandler } from './application/create-todo.handler';
import { CreateTodoDto } from './dto/create-todo.dto';

/**
 * Thin adapter: delegates to CreateTodoHandler. Validation via CreateTodoDto + ValidationPipe (4xx).
 * Success: 201 with { id, title } per spec R-AT-5.
 */
@Controller('todos')
export class TodoController {
  constructor(private readonly createTodoHandler: CreateTodoHandler) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateTodoDto) {
    const todo = await this.createTodoHandler.execute(dto.title);
    return todo;
  }
}
