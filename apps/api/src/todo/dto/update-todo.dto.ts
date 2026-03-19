import { Transform } from 'class-transformer';
import { IsNotEmpty, MaxLength } from 'class-validator';

/** Request body for update todo. Title: non-empty after trim, max 500 chars (R-ET-3). */
export class UpdateTodoDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsNotEmpty({ message: 'title must not be empty or whitespace' })
  @MaxLength(500, { message: 'title must not exceed 500 characters' })
  title!: string;
}
