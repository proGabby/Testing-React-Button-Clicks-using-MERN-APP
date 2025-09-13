const Todo = require('../models/Todo');

class TodoService {
  async getAllTodos() {
    try {
      const todos = await Todo.find({}, { _id: 0, __v: 0 }).sort({ index: 1 });
      return todos;
    } catch (error) {
      throw new Error(`Failed to fetch todos: ${error.message}`);
    }
  }

  async createTodo(data) {
    try {
      const nextIndex = await Todo.getNextIndex();
      
      const todo = new Todo({
        index: nextIndex,
        data: data.trim(),
        isTrue: false,
      });

      await todo.save();
      return todo;
    } catch (error) {
      throw new Error(`Failed to create todo: ${error.message}`);
    }
  }

  async updateTodoStatus(index) {
    try {
      const todo = await Todo.findOne({ index });
      
      if (!todo) {
        throw new Error('Todo not found');
      }

      todo.isTrue = !todo.isTrue;
      await todo.save();
      
      return todo;
    } catch (error) {
      throw new Error(`Failed to update todo: ${error.message}`);
    }
  }

  async deleteTodo(index) {
    try {
      const result = await Todo.deleteOne({ index });
      
      if (result.deletedCount === 0) {
        throw new Error('Todo not found');
      }

      return { message: 'Todo deleted successfully' };
    } catch (error) {
      throw new Error(`Failed to delete todo: ${error.message}`);
    }
  }
}

module.exports = new TodoService();