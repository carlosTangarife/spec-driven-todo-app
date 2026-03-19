import { useCallback, useState } from 'react';
import type { ApiValidationError } from './api/todo-api.types';
import { updateTodo } from './api/todo-api';

export interface UseUpdateTodoResult {
  update: (id: string, title: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}

/**
 * Hook to update a todo by id. On success invokes onSuccess; on error sets error from API (4xx/404).
 */
export function useUpdateTodo(onSuccess?: () => void): UseUpdateTodoResult {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = useCallback(
    async (id: string, title: string) => {
      setLoading(true);
      setError(null);
      try {
        await updateTodo(id, { title });
        onSuccess?.();
      } catch (e) {
        const err = e as ApiValidationError & { status?: number };
        if (err.status === 404) {
          setError('Todo not found.');
        } else if (Array.isArray(err.message)) {
          setError(err.message.join(' '));
        } else if (err.message) {
          setError(String(err.message));
        } else {
          setError('Update failed.');
        }
      } finally {
        setLoading(false);
      }
    },
    [onSuccess]
  );

  return { update, loading, error };
}
