// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import { AddTodoForm } from './AddTodoForm';
import NxWelcome from './nx-welcome';
import { TodoList } from './TodoList';
import { useTodoList } from './useTodoList';

export function App() {
  const { todos, loading, error, refetch } = useTodoList();
  return (
    <div>
      {/* <NxWelcome title="web" /> */}
      <AddTodoForm onSuccess={refetch} />
      <TodoList todos={todos} loading={loading} error={error} />
    </div>
  );
}

export default App;
