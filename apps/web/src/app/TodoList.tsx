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
    return <p aria-busy="true">Loading todos…</p>;
  }
  if (error) {
    return <p role="alert">{error}</p>;
  }
  if (todos.length === 0) {
    return <p>No todos yet. Add one above.</p>;
  }
  return (
    <section aria-label="Todo list">
      <h2>Todos</h2>
      {actionError && (
        <p role="alert" style={{ color: 'var(--error, #b00)' }}>
          {actionError}
        </p>
      )}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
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
                <span>{todo.title}</span>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(todo.id);
                    setEditTitle(todo.title);
                  }}
                  aria-label={`Edit ${todo.title}`}
                  disabled={actionLoading}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteTodoFn(todo.id)}
                  aria-label={`Delete ${todo.title}`}
                  disabled={actionLoading}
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
      />
      <button type="button" onClick={onSave} disabled={saving || !editTitle.trim()}>
        {saving ? 'Saving…' : 'Save'}
      </button>
      <button type="button" onClick={onCancel} disabled={saving}>
        Cancel
      </button>
    </>
  );
}
