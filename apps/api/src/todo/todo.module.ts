import { Module } from '@nestjs/common';
import { CreateTodoHandler } from './application/create-todo.handler';
import { DeleteTodoHandler } from './application/delete-todo.handler';
import { ListTodosHandler } from './application/list-todos.handler';
import { UpdateTodoHandler } from './application/update-todo.handler';
import { TODO_REPOSITORY } from './domain/ports/todo-repository.port';
import { DynamoDbTodoRepository } from './infrastructure/dynamodb-todo.repository';
import { InMemoryTodoRepository } from './infrastructure/in-memory-todo.repository';
import { TodoController } from './todo.controller';

@Module({
  controllers: [TodoController],
  providers: [
    CreateTodoHandler,
    ListTodosHandler,
    UpdateTodoHandler,
    DeleteTodoHandler,
    {
      provide: TODO_REPOSITORY,
      useFactory: () =>
        process.env.TABLE_NAME
          ? new DynamoDbTodoRepository()
          : new InMemoryTodoRepository(),
    },
  ],
})
export class TodoModule {}
