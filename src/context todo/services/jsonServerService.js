const API_BASE_URL = 'http://localhost:3001';

export const jsonServerService = (() => {
  const baseUrl = API_BASE_URL;

  const fetchData = async (url, options = {}) => {
    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Fetch error:', error);

      if (
        error.message.includes('Failed to fetch') ||
        error.message.includes('NetworkError')
      ) {
        throw new Error(
          'JSON Server не запущен. Запустите командой: npm run server'
        );
      }

      throw error;
    }
  };

  const getTodos = () => fetchData(`${baseUrl}/todos`);
  const getTodoById = (id) => fetchData(`${baseUrl}/todos/${id}`);

  const searchTodos = async (searchTerm) => {
    try {
      if (!searchTerm.trim()) {
        return await getTodos();
      }

      return await fetchData(
        `${baseUrl}/todos?title_like=${encodeURIComponent(searchTerm)}`
      );
    } catch (error) {
      console.error('Error searching todos:', error);

      const allTodos = await getTodos();
      return allTodos.filter((todo) =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  };

  return {
    getTodos,
    getTodoById,
    searchTodos,

    createTodo: (todoData) =>
      fetchData(`${baseUrl}/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...todoData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
      }),

    updateTodo: (id, updatedData) =>
      fetchData(`${baseUrl}/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...updatedData,
          updatedAt: new Date().toISOString(),
        }),
      }),

    patchTodo: (id, updatedData) =>
      fetchData(`${baseUrl}/todos/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...updatedData,
          updatedAt: new Date().toISOString(),
        }),
      }),

    deleteTodo: async (id) => {
      try {
        const response = await fetch(`${baseUrl}/todos/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        return { success: true, id };
      } catch (error) {
        console.error('Error deleting todo:', error);
        throw error;
      }
    },

    filterByStatus: (completed) =>
      fetchData(`${baseUrl}/todos?completed=${completed}`),

    sortTodos: (field = 'createdAt', order = 'desc') =>
      fetchData(`${baseUrl}/todos?_sort=${field}&_order=${order}`),

    checkServerConnection: async () => {
      try {
        const response = await fetch(`${baseUrl}/todos`, {
          method: 'HEAD',
        });
        return response.ok;
      } catch (error) {
        return false;
      }
    },
  };
})();
