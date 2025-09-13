import React from 'react';
import { useTodos } from './hooks/useTodos';
import { TodoInput, TodoList, LoadingState, ErrorState } from './components';
import { APP_CONFIG } from './constants';
import './App.css';

const App = () => {
  const { todos, loading, error, addTodo, toggleTodo, deleteTodo, refetch } = useTodos();

  if (loading) {
    return (
      <div>
        <h1>{APP_CONFIG.TITLE}</h1>
        <LoadingState />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>{APP_CONFIG.TITLE}</h1>
        <ErrorState error={error} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div>
      <h1>{APP_CONFIG.TITLE}</h1>
      <div className="todo-container">
        <TodoInput onAddTodo={addTodo} disabled={loading} />
        <TodoList 
          todos={todos} 
          onToggle={toggleTodo} 
          onDelete={deleteTodo} 
          disabled={loading} 
        />
      </div>
    </div>
  );
};

export default App;