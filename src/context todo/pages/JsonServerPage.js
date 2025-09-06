import { useEffect } from 'react';
import TodoAppBase from '../components/TodoAppBase';
import { useTodo } from '../contexts/TodoContext';
import '../../App.css';

const JsonServerPage = () => {
  const {
    todos,
    isLoading,
    error,
    isServerOnline,
    checkServerStatus,
    loadTodos,
    handleAddTodo,
    handleUpdateTodo,
    handleDeleteTodo,
    handleToggleComplete,
    handleRetry,
  } = useTodo();

  useEffect(() => {
    checkServerStatus();
    loadTodos();
  }, [checkServerStatus, loadTodos]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>🔄 JSON Server </h2>
        <p>Локальный REST API</p>

        {!isServerOnline && (
          <div className="server-warning">
            ⚠️ Сервер не запущен. Запустите в отдельном терминале:
            <code>npm run server</code>
          </div>
        )}

        {isServerOnline && (
          <div className="server-status online">
            ✅ Сервер запущен и работает
          </div>
        )}
      </div>

      <TodoAppBase
        todos={todos}
        isLoading={isLoading}
        error={error}
        onAddTodo={handleAddTodo}
        onUpdateTodo={handleUpdateTodo}
        onDeleteTodo={handleDeleteTodo}
        onToggleComplete={handleToggleComplete}
        onRetry={handleRetry}
      />
    </div>
  );
};

export default JsonServerPage;
