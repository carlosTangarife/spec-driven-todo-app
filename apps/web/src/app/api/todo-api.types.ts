/** Create todo request (aligns with API contract). */
export interface CreateTodoRequest {
  title: string;
}

/** Create todo success response (R-AT-5). */
export interface CreateTodoResponse {
  id: string;
  title: string;
}

/** Validation error shape from API (4xx). */
export interface ApiValidationError {
  message?: string[];
  error?: string;
  statusCode?: number;
}
