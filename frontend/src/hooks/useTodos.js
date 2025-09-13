import { useState, useEffect, useCallback } from 'react';
import todoService from '../services/todoService';
import { transformTodosData } from '../utils/todoUtils';

export const useTodos = () => {
  const [todos, setTodos] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await todoService.fetchTodos();
      const transformedData = transformTodosData(data);
      setTodos(transformedData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTodo = useCallback(async (description) => {
    try {
      await todoService.addTodo(description);
      await fetchTodos(); // Refresh the list
    } catch (err) {
      throw err; // Re-throw to handle in component
    }
  }, [fetchTodos]);

  const toggleTodo = useCallback(async (index) => {
    try {
      await todoService.toggleTodo(index);
      await fetchTodos(); // Refresh the list
    } catch (err) {
      throw err; // Re-throw to handle in component
    }
  }, [fetchTodos]);

  const deleteTodo = useCallback(async (index) => {
    try {
      await todoService.deleteTodo(index);
      await fetchTodos(); // Refresh the list
    } catch (err) {
      throw err; // Re-throw to handle in component
    }
  }, [fetchTodos]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return {
    todos,
    loading,
    error,
    addTodo,
    toggleTodo,
    deleteTodo,
    refetch: fetchTodos,
  };
};