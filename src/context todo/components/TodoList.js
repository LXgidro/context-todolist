import './TodoList.css';
import TodoItem from './TodoItem';
import { TodoItemProvider } from '../contexts/TodoItemContext';

const TodoList = ({
  todos,
  onUpdateTodo,
  onDeleteTodo,
  onToggleComplete,
  isEmptySearch,
  searchTerm,
}) => {
  if (!todos || todos.length === 0) {
    if (isEmptySearch) {
      return (
        <div className="empty-state">
          <h3>Ничего не найдено</h3>
          <p>По запросу "{searchTerm}" ничего не найдено</p>
        </div>
      );
    }

    return (
      <div className="empty-state">
        <h3>Нет задач</h3>
        <p>Добавьте первую задачу выше</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <ul className="todo-items">
        {todos.map((todo) => (
          <TodoItemProvider
            key={todo.id}
            todo={todo}
            onUpdateTodo={onUpdateTodo}
            onDeleteTodo={onDeleteTodo}
            onToggleComplete={onToggleComplete}
          >
            <TodoItem />
          </TodoItemProvider>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
