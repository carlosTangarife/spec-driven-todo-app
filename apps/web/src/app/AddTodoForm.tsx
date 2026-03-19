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
    <section aria-label="Add todo" className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-neutral-900">Add todo</h2>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label htmlFor="todo-title" className="mb-1 block text-sm font-medium text-neutral-700">
            Title
          </label>
          <input
            id="todo-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={TITLE_MAX + 1}
            disabled={status === 'loading'}
            aria-invalid={!!error}
            aria-describedby={error ? 'todo-error' : undefined}
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-neutral-900 placeholder-neutral-400 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:opacity-70"
          />
        </div>
        {error && (
          <p id="todo-error" role="alert" className="text-sm text-error">
            {error}
          </p>
        )}
        {status === 'success' && createdId && (
          <p role="status" className="text-sm text-success">
            Todo created (id: {createdId})
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={status === 'loading' || !title.trim()}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover focus:bg-primary-focus disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'loading' ? 'Creating…' : 'Create'}
          </button>
          {(status === 'success' || status === 'error') && (
            <button
              type="button"
              onClick={reset}
              className="rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 focus:bg-neutral-100 disabled:opacity-60"
            >
              Reset
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
