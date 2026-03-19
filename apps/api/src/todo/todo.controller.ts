import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTodoHandler } from './application/create-todo.handler';
import { DeleteTodoHandler } from './application/delete-todo.handler';
import { ListTodosHandler } from './application/list-todos.handler';
import { UpdateTodoHandler } from './application/update-todo.handler';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

/**
 * Thin adapter: Create 201, List 200, Update 200, Delete 204 (404 if not found).
 */
@Controller('todos')
export class TodoController {
  constructor(
    private readonly createTodoHandler: CreateTodoHandler,
    private readonly listTodosHandler: ListTodosHandler,
    private readonly updateTodoHandler: UpdateTodoHandler,
    private readonly deleteTodoHandler: DeleteTodoHandler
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

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateTodoDto) {
    return this.updateTodoHandler.execute(id, dto.title);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: string) {
    return this.deleteTodoHandler.execute(id);
  }
}
