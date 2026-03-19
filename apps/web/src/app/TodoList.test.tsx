import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TodoList } from './TodoList';

const noopRefetch = vi.fn(() => Promise.resolve());

vi.mock('./api/todo-api', () => ({
  listTodos: vi.fn(),
  createTodo: vi.fn(),
  updateTodo: vi.fn(),
  deleteTodo: vi.fn(),
}));

describe('TodoList', () => {
  it('shows loading state when loading', () => {
    render(<TodoList todos={[]} loading={true} error={null} refetch={noopRefetch} />);
    expect(screen.getByText(/loading todos/i)).toBeInTheDocument();
  });

  it('shows empty message when no todos', () => {
    render(<TodoList todos={[]} loading={false} error={null} refetch={noopRefetch} />);
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });

  it('shows error when error is set', () => {
    render(
      <TodoList todos={[]} loading={false} error="Failed to load" refetch={noopRefetch} />
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Failed to load');
  });

  it('renders list of todos with Edit button', () => {
    render(
      <TodoList
        todos={[
          { id: '1', title: 'Buy milk' },
          { id: '2', title: 'Walk dog' },
        ]}
        loading={false}
        error={null}
        refetch={noopRefetch}
      />
    );
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(screen.getByText('Walk dog')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /edit buy milk/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /delete buy milk/i })).toBeInTheDocument();
  });

  it('calls delete API when Delete is clicked', async () => {
    const { deleteTodo } = await import('./api/todo-api');
    vi.mocked(deleteTodo).mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(
      <TodoList
        todos={[{ id: '1', title: 'Buy milk' }]}
        loading={false}
        error={null}
        refetch={noopRefetch}
      />
    );
    await user.click(screen.getByRole('button', { name: /delete buy milk/i }));
    expect(deleteTodo).toHaveBeenCalledWith('1');
  });

  it('shows inline edit row when Edit is clicked', async () => {
    const user = userEvent.setup();
    render(
      <TodoList
        todos={[{ id: '1', title: 'Buy milk' }]}
        loading={false}
        error={null}
        refetch={noopRefetch}
      />
    );
    await user.click(screen.getByRole('button', { name: /edit buy milk/i }));
    expect(screen.getByRole('textbox', { name: /edit todo 1/i })).toHaveValue('Buy milk');
    expect(screen.getByRole('button', { name: /^save$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });

  it('calls update API when Save is clicked after editing title', async () => {
    const { updateTodo } = await import('./api/todo-api');
    vi.mocked(updateTodo).mockResolvedValue({ id: '1', title: 'Buy bread' });
    const user = userEvent.setup();
    render(
      <TodoList
        todos={[{ id: '1', title: 'Buy milk' }]}
        loading={false}
        error={null}
        refetch={noopRefetch}
      />
    );
    await user.click(screen.getByRole('button', { name: /edit buy milk/i }));
    await user.clear(screen.getByRole('textbox', { name: /edit todo 1/i }));
    await user.type(screen.getByRole('textbox', { name: /edit todo 1/i }), 'Buy bread');
    await user.click(screen.getByRole('button', { name: /^save$/i }));
    expect(updateTodo).toHaveBeenCalledWith('1', { title: 'Buy bread' });
  });
});
