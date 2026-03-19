import { useCallback, useState } from 'react';
import type { ApiValidationError } from './api/todo-api.types';
import { deleteTodo } from './api/todo-api';

export interface UseDeleteTodoResult {
  deleteTodo: (id: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}

/**
 * Hook to delete a todo by id. On success invokes onSuccess; on error sets error (404 or network).
 */
export function useDeleteTodo(onSuccess?: () => void): UseDeleteTodoResult {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteTodoFn = useCallback(
    async (id: string) => {
      setLoading(true);
      setError(null);
      try {
        await deleteTodo(id);
        onSuccess?.();
      } catch (e) {
        const err = e as ApiValidationError & { status?: number };
        if (err.status === 404) {
          setError('Todo not found.');
        } else {
          setError(e instanceof Error ? e.message : 'Delete failed.');
        }
      } finally {
        setLoading(false);
      }
    },
    [onSuccess]
  );

  return { deleteTodo: deleteTodoFn, loading, error };
}
