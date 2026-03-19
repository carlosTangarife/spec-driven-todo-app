// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import { AddTodoForm } from './AddTodoForm';
import NxWelcome from './nx-welcome';

export function App() {
  return (
    <div>
      <NxWelcome title="web" />
      <AddTodoForm />
    </div>
  );
}

export default App;
