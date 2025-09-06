import { createContext, useContext, useState, useCallback } from 'react';
import { jsonServerService } from '../services/jsonServerService';

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isServerOnline, setIsServerOnline] = useState(true);

  const checkServerStatus = useCallback(async () => {
    const isOnline = await jsonServerService.checkServerConnection();
    setIsServerOnline(isOnline);
    if (!isOnline) {
      setError('JSON Server не запущен. Запустите командой: npm run server');
    }
  }, []);

  const loadTodos = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await jsonServerService.getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to load todos:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAddTodo = useCallback(async (text) => {
    try {
      const newTodo = await jsonServerService.createTodo({
        title: text,
        completed: false,
        userId: 1,
      });
      setTodos((prev) => [...prev, newTodo]);
      return newTodo;
    } catch (error) {
      console.error('Failed to add todo:', error);
      alert('Ошибка при добавлении дела');
      throw error;
    }
  }, []);

  const handleUpdateTodo = useCallback(async (id, updatedData) => {
    try {
      const updatedTodo = await jsonServerService.patchTodo(id, updatedData);
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, ...updatedData } : todo
        )
      );
      return updatedTodo;
    } catch (error) {
      console.error('Failed to update todo:', error);
      alert('Ошибка при обновлении дела');
      throw error;
    }
  }, []);

  const handleDeleteTodo = useCallback(async (id) => {
    try {
      await jsonServerService.deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      return { success: true };
    } catch (error) {
      console.error('Failed to delete todo:', error);
      alert('Ошибка при удалении дела');
      throw error;
    }
  }, []);

  const handleToggleComplete = useCallback(
    async (id, completed) => {
      return handleUpdateTodo(id, { completed: !completed });
    },
    [handleUpdateTodo]
  );

  const handleRetry = useCallback(() => {
    checkServerStatus();
    loadTodos();
  }, [checkServerStatus, loadTodos]);

  const value = {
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
  };

  return <TodoContext value={value}>{children}</TodoContext>;
};

export const useTodo = () => {
  const context = useContext(TodoContext);
  return context;
};
