import React from 'react';

const TodoItem = ({ index, text, isCompleted, onToggle, onDelete, disabled }) => {
  const handleToggle = async () => {
    try {
      await onToggle(index);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await onDelete(index);
      } catch (error) {
        alert(error.message);
      }
    }
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={handleToggle}
        disabled={disabled}
        aria-label={`Mark todo ${index} as ${isCompleted ? 'incomplete' : 'complete'}`}
      />
      <span className={isCompleted ? 'completed' : ''}>
        {index}. {text}
      </span>
      <img
        alt="Delete todo"
        src="https://freesvg.org/img/milker_X_icon.png"
        height="20"
        width="20"
        onClick={handleDelete}
        className="delete-icon"
        style={{ cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1 }}
      />
    </li>
  );
};

export default TodoItem;
