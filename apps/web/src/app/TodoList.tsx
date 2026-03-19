import type { UseTodoListResult } from './useTodoList';

interface TodoListProps {
  todos: UseTodoListResult['todos'];
  loading: boolean;
  error: string | null;
}

/**
 * Minimal list of todos. Renders empty state, loading, error, or list.
 */
export function TodoList({ todos, loading, error }: TodoListProps) {
  if (loading) {
    return <p aria-busy="true">Loading todos…</p>;
  }
  if (error) {
    return (
      <p role="alert">
        {error}
      </p>
    );
  }
  if (todos.length === 0) {
    return <p>No todos yet. Add one above.</p>;
  }
  return (
    <section aria-label="Todo list">
      <h2>Todos</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
