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

/** Update todo request body (R-ET-1). */
export interface UpdateTodoRequest {
  title: string;
}

/** Update todo success response (R-ET-4): same shape as TodoItem. */
export type UpdateTodoResponse = TodoItem;

/** Validation error shape from API (4xx). */
export interface ApiValidationError {
  message?: string[];
  error?: string;
  statusCode?: number;
}
