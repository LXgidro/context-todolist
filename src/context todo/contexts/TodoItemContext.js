import { createContext, useContext, useState, useCallback } from 'react';

const TodoItemContext = createContext();

export const TodoItemProvider = ({
  children,
  todo,
  onUpdateTodo,
  onDeleteTodo,
  onToggleComplete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastClickTime, setLastClickTime] = useState(0);

  const preventDoubleClick = useCallback(
    (callback) => {
      const now = Date.now();
      if (now - lastClickTime > 500) {
        setLastClickTime(now);
        callback();
      }
    },
    [lastClickTime]
  );

  const handleSave = useCallback(() => {
    preventDoubleClick(() => {
      if (editText.trim() && editText !== todo.title) {
        setIsUpdating(true);
        onUpdateTodo(todo.id, { title: editText }).finally(() => {
          setIsUpdating(false);
          setIsEditing(false);
        });
      } else {
        setIsEditing(false);
      }
    });
  }, [editText, todo.title, todo.id, onUpdateTodo, preventDoubleClick]);

  const handleCancel = useCallback(() => {
    setEditText(todo.title);
    setIsEditing(false);
  }, [todo.title]);

  const handleToggle = useCallback(() => {
    preventDoubleClick(() => {
      setIsUpdating(true);
      onToggleComplete(todo.id, todo.completed).finally(() =>
        setIsUpdating(false)
      );
    });
  }, [todo.id, todo.completed, onToggleComplete, preventDoubleClick]);

  const handleDelete = useCallback(() => {
    preventDoubleClick(() => {
      if (window.confirm('Удалить это дело?')) {
        setIsUpdating(true);
        onDeleteTodo(todo.id).finally(() => setIsUpdating(false));
      }
    });
  }, [todo.id, onDeleteTodo, preventDoubleClick]);

  const startEditing = useCallback(() => {
    if (!isUpdating) {
      setIsEditing(true);
    }
  }, [isUpdating]);

  const value = {
    todo,
    isEditing,
    editText,
    isUpdating,

    setEditText,
    handleSave,
    handleCancel,
    handleToggle,
    handleDelete,
    startEditing,
    preventDoubleClick,
  };

  return <TodoItemContext value={value}>{children}</TodoItemContext>;
};

export const useTodoItem = () => {
  const context = useContext(TodoItemContext);
  return context;
};
