import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AddTodoForm } from './AddTodoForm';

describe('AddTodoForm', () => {
  it('disables submit when title is empty', async () => {
    render(<AddTodoForm />);
    const submit = screen.getByRole('button', { name: /create/i });
    expect(submit).toBeDisabled();
  });

  it('enables submit when title has content', async () => {
    const user = userEvent.setup();
    render(<AddTodoForm />);
    await user.type(screen.getByLabelText(/title/i), 'Buy milk');
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /create/i })).toBeEnabled();
    });
  });

  it('shows error when API returns 4xx', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: () => Promise.resolve({ message: ['title must not be empty or whitespace'] }),
    }));
    render(<AddTodoForm />);
    await user.type(screen.getByLabelText(/title/i), 'x');
    await user.click(screen.getByRole('button', { name: /create/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
    vi.unstubAllGlobals();
  });
});
