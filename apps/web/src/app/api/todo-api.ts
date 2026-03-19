import type {
  ApiValidationError,
  CreateTodoRequest,
  CreateTodoResponse,
  TodoItem,
  UpdateTodoRequest,
  UpdateTodoResponse,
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

/**
 * Update a todo by id. Returns updated todo or throws with validation/404/API error info.
 */
export async function updateTodo(
  id: string,
  body: UpdateTodoRequest
): Promise<UpdateTodoResponse> {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: 'PATCH',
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
  return data as UpdateTodoResponse;
}

/**
 * Delete a todo by id. Resolves on 204; throws on 404 or other error.
 */
export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' });
  if (res.status === 404) {
    const data = await res.json().catch(() => ({}));
    const err: ApiValidationError & { status: number } = { ...data, status: 404 };
    throw err;
  }
  if (!res.ok) {
    throw new Error(`Delete failed: ${res.status}`);
  }
}
