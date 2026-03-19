import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { CreateTodoHandler } from './application/create-todo.handler';
import { ListTodosHandler } from './application/list-todos.handler';
import { CreateTodoDto } from './dto/create-todo.dto';

/**
 * Thin adapter: delegates to handlers. Create: 201 + { id, title }. List: 200 + Todo[].
 */
@Controller('todos')
export class TodoController {
  constructor(
    private readonly createTodoHandler: CreateTodoHandler,
    private readonly listTodosHandler: ListTodosHandler
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateTodoDto) {
    return this.createTodoHandler.execute(dto.title);
  }

  @Get()
  async list() {
    return this.listTodosHandler.execute();
  }
}
