import { useTodoItem } from '../contexts/TodoItemContext';
import './TodoItem.css';

const TodoItem = () => {
  const {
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
    todo,
  } = useTodoItem();

  return (
    <li
      className={`todo-item ${todo.completed ? 'completed' : ''} ${
        isUpdating ? 'updating' : ''
      }`}
    >
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="todo-checkbox"
          disabled={isUpdating}
        />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSave()}
            onBlur={handleSave}
            className="edit-input"
            autoFocus
            disabled={isUpdating}
          />
        ) : (
          <span className="todo-title" onDoubleClick={startEditing}>
            {todo.title}
            {isUpdating && <span className="updating-spinner"></span>}
          </span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="action-button save"
              title="Сохранить"
              disabled={isUpdating}
            >
              {isUpdating ? '⏳' : '✓'}
            </button>
            <button
              onClick={handleCancel}
              className="action-button cancel"
              title="Отменить"
              disabled={isUpdating}
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="action-button edit"
              title="Редактировать"
              onClick={() => preventDoubleClick(startEditing)}
              disabled={isUpdating}
            >
              ✏️
            </button>
            <button
              className="action-button delete"
              title="Удалить"
              onClick={handleDelete}
              disabled={isUpdating}
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </li>
  );
};

export default TodoItem;
