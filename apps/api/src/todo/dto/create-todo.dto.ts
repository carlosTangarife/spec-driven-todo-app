import { Transform } from 'class-transformer';
import { IsNotEmpty, MaxLength } from 'class-validator';

/** Request body for create todo. Title: non-empty after trim, max 500 chars (R-AT-2). */
export class CreateTodoDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'title must not be empty or whitespace' })
  @MaxLength(500, { message: 'title must not exceed 500 characters' })
  title!: string;
}
