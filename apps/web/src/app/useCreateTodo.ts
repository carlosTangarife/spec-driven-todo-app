import { useCallback, useState } from 'react';
import type { ApiValidationError } from './api/todo-api.types';
import { createTodo } from './api/todo-api';

export type CreateTodoStatus = 'idle' | 'loading' | 'success' | 'error';

export interface UseCreateTodoResult {
  status: CreateTodoStatus;
  error: string | null;
  createdId: string | null;
  submit: (title: string) => Promise<void>;
  reset: () => void;
}

/**
 * Hook to create a todo. Handles loading, validation/API errors, and success.
 * @param onSuccess - Optional callback after successful create (e.g. refetch list).
 */
export function useCreateTodo(onSuccess?: () => void): UseCreateTodoResult {
  const [status, setStatus] = useState<CreateTodoStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  const submit = useCallback(
    async (title: string) => {
      setStatus('loading');
      setError(null);
      setCreatedId(null);
      try {
        const todo = await createTodo({ title });
        setCreatedId(todo.id);
        setStatus('success');
        onSuccess?.();
      } catch (e) {
        setStatus('error');
        const err = e as ApiValidationError & { status?: number };
        const messages = Array.isArray(err.message) ? err.message : [err.error ?? 'Request failed'];
        setError(messages.join('. ') || `Error ${err.status ?? 'unknown'}`);
      }
    },
    [onSuccess]
  );

  const reset = () => {
    setStatus('idle');
    setError(null);
    setCreatedId(null);
  };

  return { status, error, createdId, submit, reset };
}
