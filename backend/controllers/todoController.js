const todoService = require('../services/todoService');

class TodoController {
  async getAllTodos(req, res) {
    try {
      const todos = await todoService.getAllTodos();
      
      res.status(200).json({
        success: true,
        data: todos,
        count: todos.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async createTodo(req, res) {
    try {
      const { data } = req.body;
      const todo = await todoService.createTodo(data);
      
      res.status(201).json({
        success: true,
        message: 'Todo created successfully',
        data: todo,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateTodoStatus(req, res) {
    try {
      const { index } = req.params;
      const todo = await todoService.updateTodoStatus(parseInt(index));
      
      res.status(200).json({
        success: true,
        message: 'Todo status updated successfully',
        data: todo,
      });
    } catch (error) {
      const statusCode = error.message === 'Todo not found' ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteTodo(req, res) {
    try {
      const { index } = req.params;
      await todoService.deleteTodo(parseInt(index));
      
      res.status(200).json({
        success: true,
        message: 'Todo deleted successfully',
      });
    } catch (error) {
      const statusCode = error.message === 'Todo not found' ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new TodoController();