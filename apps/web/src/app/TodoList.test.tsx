import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TodoList } from './TodoList';

describe('TodoList', () => {
  it('shows loading state when loading', () => {
    render(<TodoList todos={[]} loading={true} error={null} />);
    expect(screen.getByText(/loading todos/i)).toBeInTheDocument();
  });

  it('shows empty message when no todos', () => {
    render(<TodoList todos={[]} loading={false} error={null} />);
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });

  it('shows error when error is set', () => {
    render(
      <TodoList todos={[]} loading={false} error="Failed to load" />
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Failed to load');
  });

  it('renders list of todos', () => {
    render(
      <TodoList
        todos={[
          { id: '1', title: 'Buy milk' },
          { id: '2', title: 'Walk dog' },
        ]}
        loading={false}
        error={null}
      />
    );
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(screen.getByText('Walk dog')).toBeInTheDocument();
  });
});
