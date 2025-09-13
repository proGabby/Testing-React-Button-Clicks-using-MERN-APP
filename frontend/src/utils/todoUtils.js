export const transformTodosData = (todos) => {
    const transformedData = {};
    
    todos.forEach(todo => {
      transformedData[todo.index] = [todo.data, todo.isTrue];
    });
    
    return transformedData;
  };
  
  export const validateTodoInput = (input) => {
    if (!input || !input.trim()) {
      return { isValid: false, error: 'Please enter a todo item' };
    }
    
    if (input.trim().length > 100) {
      return { isValid: false, error: 'Todo item is too long (max 100 characters)' };
    }
    
    return { isValid: true };
  };
  