/** Create todo request (aligns with API contract). */
export interface CreateTodoRequest {
  title: string;
}

/** Todo item (create response and list item shape). */
export interface TodoItem {
  id: string;
  title: string;
}

/** Create todo success response (R-AT-5). */
export type CreateTodoResponse = TodoItem;

/** Validation error shape from API (4xx). */
export interface ApiValidationError {
  message?: string[];
  error?: string;
  statusCode?: number;
}
