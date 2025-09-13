const express = require('express');
const todoController = require('../controllers/todoController');

const router = express.Router();

// GET /api/todos - Get all todos
router.get('/', todoController.getAllTodos);

// POST /api/todos - Create a new todo
router.post('/', todoController.createTodo);

// PUT /api/todos/:index/toggle - Toggle todo status
router.put('/:index/toggle', todoController.updateTodoStatus);

// DELETE /api/todos/:index - Delete a todo
router.delete('/:index', todoController.deleteTodo);

module.exports = router;
