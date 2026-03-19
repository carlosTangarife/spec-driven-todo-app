import { useCallback, useEffect, useState } from 'react';
import type { TodoItem } from './api/todo-api.types';
import { listTodos } from './api/todo-api';

export interface UseTodoListResult {
  todos: TodoItem[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook to load and optionally refetch the todo list.
 */
export function useTodoList(): UseTodoListResult {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listTodos();
      setTodos(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load todos');
      setTodos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { todos, loading, error, refetch };
}
