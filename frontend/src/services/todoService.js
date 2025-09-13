const API_BASE_URL = 'http://127.0.0.1:5001';

class TodoService {
  async fetchTodos() {
    try {
      const response = await fetch(`${API_BASE_URL}/`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw new Error('Failed to load todos. Make sure the backend server is running on port 5001.');
    }
  }

  async addTodo(description) {
    try {
      if (!description.trim()) {
        throw new Error('Please enter a todo item');
      }

      const response = await fetch(`${API_BASE_URL}/listener?add_data=${encodeURIComponent(description)}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.text();
    } catch (error) {
      console.error('Error adding todo:', error);
      throw new Error('Failed to add todo. Make sure the backend server is running.');
    }
  }

  async toggleTodo(index) {
    try {
      const response = await fetch(`${API_BASE_URL}/listener?bool=${index}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.text();
    } catch (error) {
      console.error('Error updating todo:', error);
      throw new Error('Failed to update todo. Make sure the backend server is running.');
    }
  }

  async deleteTodo(index) {
    try {
      const response = await fetch(`${API_BASE_URL}/listener?del=${index}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.text();
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw new Error('Failed to delete todo. Make sure the backend server is running.');
    }
  }
}

export default new TodoService();
