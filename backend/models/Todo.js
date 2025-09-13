const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  index: {
    type: Number,
    required: true,
    unique: true,
  },
  data: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200,
  },
  isTrue: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
todoSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to get the next index
todoSchema.statics.getNextIndex = async function() {
  const lastTodo = await this.findOne().sort({ index: -1 });
  return lastTodo ? lastTodo.index + 1 : 1;
};

module.exports = mongoose.model('Todo', todoSchema);
