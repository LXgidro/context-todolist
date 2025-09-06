import { TodoProvider } from './context todo/contexts/TodoContext';
import { TodoAppProvider } from './context todo/contexts/TodoAppContext';
import JsonServerPage from './context todo/pages/JsonServerPage';

function App() {
  return (
    <TodoAppProvider>
      <TodoProvider>
        <JsonServerPage />
      </TodoProvider>
    </TodoAppProvider>
  );
}

export default App;
