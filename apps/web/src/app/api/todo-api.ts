import type {
  ApiValidationError,
  CreateTodoRequest,
  CreateTodoResponse,
} from './todo-api.types';

const API_BASE = '/api';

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
