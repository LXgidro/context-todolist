import { createContext, useContext, useState } from 'react';

const TodoAppContext = createContext();

export const TodoAppProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAlphabetical, setSortAlphabetical] = useState(false);
  const [newTodoText, setNewTodoText] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const toggleSort = () => {
    setSortAlphabetical((prev) => !prev);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  const value = {
    searchTerm,
    sortAlphabetical,
    newTodoText,
    isAdding,

    setNewTodoText,
    setIsAdding,

    toggleSort,
    handleSearchChange,
    clearSearch,
  };

  return <TodoAppContext value={value}>{children}</TodoAppContext>;
};

export const useTodoApp = () => {
  const context = useContext(TodoAppContext);
  return context;
};
