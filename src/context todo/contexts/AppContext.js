import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isServerOnline, setIsServerOnline] = useState(true);

  const value = {
    todos,
    setTodos,
    isLoading,
    setIsLoading,
    error,
    setError,
    isServerOnline,
    setIsServerOnline,
  };

  return <AppContext value={value}>{children}</AppContext>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  return context;
};
