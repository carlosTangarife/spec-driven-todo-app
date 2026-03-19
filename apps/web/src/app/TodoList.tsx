import { useCallback, useState } from 'react';
import type { TodoItem } from './api/todo-api.types';
import { useDeleteTodo } from './useDeleteTodo';
import { useUpdateTodo } from './useUpdateTodo';
import type { UseTodoListResult } from './useTodoList';

interface TodoListProps {
  todos: UseTodoListResult['todos'];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Minimal list of todos with inline edit and delete. Renders empty state, loading, error, or list.
 */
export function TodoList({ todos, loading, error, refetch }: TodoListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const onUpdateSuccess = useCallback(() => {
    refetch();
    setEditingId(null);
    setEditTitle('');
  }, [refetch]);
  const { update, loading: updateLoading, error: updateError } = useUpdateTodo(onUpdateSuccess);
  const { deleteTodo: deleteTodoFn, loading: deleteLoading, error: deleteError } = useDeleteTodo(refetch);
  const actionLoading = updateLoading || deleteLoading;
  const actionError = updateError || deleteError;

  if (loading) {
    return (
      <p aria-busy="true" className="rounded-lg border border-neutral-200 bg-white p-6 text-neutral-600">
        Loading todos…
      </p>
    );
  }
  if (error) {
    return (
      <p role="alert" className="rounded-lg border border-error/30 bg-error/5 p-4 text-error">
        {error}
      </p>
    );
  }
  if (todos.length === 0) {
    return (
      <p className="rounded-lg border border-neutral-200 bg-white p-6 text-neutral-500">
        No todos yet. Add one above.
      </p>
    );
  }
  return (
    <section aria-label="Todo list" className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-neutral-900">Todos</h2>
      {actionError && (
        <p role="alert" className="mt-2 text-sm text-error">
          {actionError}
        </p>
      )}
      <ul className="mt-4 space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex flex-wrap items-center gap-2 rounded-md border border-neutral-200 bg-neutral-50/50 px-3 py-2"
          >
            {editingId === todo.id ? (
              <TodoEditRow
                todo={todo}
                editTitle={editTitle}
                setEditTitle={setEditTitle}
                onSave={() => update(todo.id, editTitle)}
                onCancel={() => {
                  setEditingId(null);
                  setEditTitle('');
                }}
                saving={actionLoading}
              />
            ) : (
              <>
                <span className="min-w-0 flex-1 text-neutral-900">{todo.title}</span>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(todo.id);
                    setEditTitle(todo.title);
                  }}
                  aria-label={`Edit ${todo.title}`}
                  disabled={actionLoading}
                  className="rounded-md border border-neutral-300 bg-white px-2 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteTodoFn(todo.id)}
                  aria-label={`Delete ${todo.title}`}
                  disabled={actionLoading}
                  className="rounded-md border border-error/50 bg-white px-2 py-1 text-sm font-medium text-error hover:bg-error/10 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

interface TodoEditRowProps {
  todo: TodoItem;
  editTitle: string;
  setEditTitle: (v: string) => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
}

function TodoEditRow({
  todo,
  editTitle,
  setEditTitle,
  onSave,
  onCancel,
  saving,
}: TodoEditRowProps) {
  return (
    <>
      <input
        type="text"
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        aria-label={`Edit todo ${todo.id}`}
        disabled={saving}
        className="min-w-0 flex-1 rounded-md border border-neutral-300 px-2 py-1 text-neutral-900 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-neutral-100 disabled:opacity-70"
      />
      <button
        type="button"
        onClick={onSave}
        disabled={saving || !editTitle.trim()}
        className="rounded-md bg-primary px-2 py-1 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-60"
      >
        {saving ? 'Saving…' : 'Save'}
      </button>
      <button
        type="button"
        onClick={onCancel}
        disabled={saving}
        className="rounded-md border border-neutral-300 bg-white px-2 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-50 disabled:opacity-60"
      >
        Cancel
      </button>
    </>
  );
}
