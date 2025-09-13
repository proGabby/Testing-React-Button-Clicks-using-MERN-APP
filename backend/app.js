const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const todoRoutes = require('./routes/todoRoutes');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api/todos', todoRoutes);

// Legacy routes for backward compatibility
app.get('/', async (req, res) => {
  try {
    const Todo = require('./models/Todo');
    const todos = await Todo.find({}, { _id: 0, __v: 0 }).sort({ index: 1 });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/listener', async (req, res) => {
  try {
    const Todo = require('./models/Todo');
    const { del, add_data, bool } = req.query;

    if (del !== undefined) {
      await Todo.deleteOne({ index: parseInt(del) });
      res.send('Successfully Deleted');
    } else if (add_data !== undefined) {
      const todos = await Todo.find({}, { _id: 0, __v: 0 });
      const newIndex = todos.length + 1;
      
      const todo = new Todo({
        index: newIndex,
        data: add_data,
        isTrue: false,
      });
      
      await todo.save();
      res.send('data added successfully!');
    } else if (bool !== undefined) {
      const todo = await Todo.findOne({ index: parseInt(bool) });
      if (todo) {
        todo.isTrue = !todo.isTrue;
        await todo.save();
        res.send('isTrue Updated!');
      }
    } else {
      res.send('no args sent');
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;