import React from 'react';
import TodoItem from './TodoItem';
import { APP_CONFIG } from '../constants';

const TodoList = ({ todos, onToggle, onDelete, disabled }) => {
  if (Object.keys(todos).length === 0) {
    return (
      <div className="empty-state">
        {APP_CONFIG.EMPTY_STATE_MESSAGE}
      </div>
    );
  }

  return (
    <ul id="obj_list">
      {Object.entries(todos).map(([key, value]) => (
        <TodoItem
          key={key}
          index={key}
          text={value[0]}
          isCompleted={value[1]}
          onToggle={onToggle}
          onDelete={onDelete}
          disabled={disabled}
        />
      ))}
    </ul>
  );
};

export default TodoList;
