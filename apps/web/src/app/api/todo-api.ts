import type {
  ApiValidationError,
  CreateTodoRequest,
  CreateTodoResponse,
  TodoItem,
} from './todo-api.types';

const API_BASE = '/api';

/**
 * List all todos. Returns array of { id, title } or [] (R-LT-2).
 */
export async function listTodos(): Promise<TodoItem[]> {
  const res = await fetch(`${API_BASE}/todos`);
  if (!res.ok) {
    throw new Error(`List failed: ${res.status}`);
  }
  return res.json() as Promise<TodoItem[]>;
}

/**
 * Create a todo. Returns the created todo or throws with validation/API error info.
 */
export async function createTodo(
  body: CreateTodoRequest
): Promise<CreateTodoResponse> {
  const res = await fetch(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err: ApiValidationError & { status: number } = {
      ...data,
      status: res.status,
    };
    throw err;
  }
  return data as CreateTodoResponse;
}
