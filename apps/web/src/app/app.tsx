// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import { AddTodoForm } from './AddTodoForm';
import { TodoList } from './TodoList';
import { useTodoList } from './useTodoList';

export function App() {
  const { todos, loading, error, refetch } = useTodoList();
  return (
    <div className="min-h-screen bg-neutral-50 py-8 px-4">
      <main className="mx-auto max-w-2xl space-y-8">
        <AddTodoForm onSuccess={refetch} />
        <TodoList todos={todos} loading={loading} error={error} refetch={refetch} />
      </main>
    </div>
  );
}

export default App;
