import { useState } from 'react';
import { useCreateTodo } from './useCreateTodo';

const TITLE_MAX = 500;

interface AddTodoFormProps {
  /** Called after a todo is created successfully; e.g. refetch list. */
  onSuccess?: () => void;
}

/**
 * Minimal form: title input + submit. Shows validation/API errors and success.
 */
export function AddTodoForm({ onSuccess }: AddTodoFormProps) {
  const [title, setTitle] = useState('');
  const { status, error, createdId, submit, reset } = useCreateTodo(onSuccess);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }
    if (trimmed.length > TITLE_MAX) {
      return;
    }
    submit(trimmed);
  };

  return (
    <section aria-label="Add todo">
      <h2>Add todo</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="todo-title">Title</label>
        <input
          id="todo-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={TITLE_MAX + 1}
          disabled={status === 'loading'}
          aria-invalid={!!error}
          aria-describedby={error ? 'todo-error' : undefined}
        />
        {error && (
          <p id="todo-error" role="alert">
            {error}
          </p>
        )}
        {status === 'success' && createdId && (
          <p role="status">Todo created (id: {createdId})</p>
        )}
        <button type="submit" disabled={status === 'loading' || !title.trim()}>
          {status === 'loading' ? 'Creating…' : 'Create'}
        </button>
        {(status === 'success' || status === 'error') && (
          <button type="button" onClick={reset}>
            Reset
          </button>
        )}
      </form>
    </section>
  );
}
