import React, { useRef } from 'react';
import { APP_CONFIG } from '../constants';

const TodoInput = ({ onAddTodo, disabled }) => {
  const inputRef = useRef(null);

  const handleSubmit = async () => {
    const value = inputRef.current.value;
    if (!value.trim()) return;

    try {
      await onAddTodo(value);
      inputRef.current.value = ''; // Clear input on success
    } catch (error) {
      alert(error.message);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="div_wrapper">
      <input
        ref={inputRef}
        type="text"
        className="iptext"
        placeholder={APP_CONFIG.PLACEHOLDER_TEXT}
        onKeyPress={handleKeyPress}
        disabled={disabled}
      />
      <button 
        className="img_ip" 
        onClick={handleSubmit}
        disabled={disabled}
        aria-label="Add todo"
      >
        <img
          alt="Add todo"
          src="https://cdn.pixabay.com/photo/2017/01/10/23/01/icon-1970474_1280.png"
          width="20"
          height="20"
        />
      </button>
    </div>
  );
};

export default TodoInput;