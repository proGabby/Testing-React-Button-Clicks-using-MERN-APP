import React from 'react';

const ErrorState = ({ error, onRetry }) => (
  <div className="todo-container">
    <div className="error">{error}</div>
    <button className="retry-button" onClick={onRetry}>
      Retry
    </button>
  </div>
);

export default ErrorState;