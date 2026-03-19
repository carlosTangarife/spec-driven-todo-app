import { Module } from '@nestjs/common';
import { CreateTodoHandler } from './application/create-todo.handler';
import { TODO_REPOSITORY } from './domain/ports/todo-repository.port';
import { InMemoryTodoRepository } from './infrastructure/in-memory-todo.repository';
import { TodoController } from './todo.controller';

@Module({
  controllers: [TodoController],
  providers: [
    CreateTodoHandler,
    { provide: TODO_REPOSITORY, useClass: InMemoryTodoRepository },
  ],
})
export class TodoModule {}
