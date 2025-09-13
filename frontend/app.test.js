import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import App from './src/App';

// Mock the todo service
jest.mock('./src/services/todoService', () => ({
  fetchTodos: jest.fn(() => Promise.resolve([])),
  addTodo: jest.fn(() => Promise.resolve('success')),
  toggleTodo: jest.fn(() => Promise.resolve('success')),
  deleteTodo: jest.fn(() => Promise.resolve('success')),
}));

// Mock the CSS import
jest.mock('./src/App.css', () => ({}));

test('should add a todo and clear input after successful submission', async () => {
  render(<App />);
  
  // Wait for the component to render and initial data to load
  await waitFor(() => {
    expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
  });
  
  const iptext = screen.getByPlaceholderText('Enter a new todo...');
  const add_button = screen.getByLabelText('Add todo');
  
  // First we create a dummy todo by entering text in the input textbox and firing the add button
  fireEvent.change(iptext, { target: { value: "testip" } });
  
  // Wrap the async operation in act()
  await act(async () => {
    fireEvent.click(add_button);
  });
  
  // Wait for any async operations to complete and verify input is cleared
  await waitFor(() => {
    expect(iptext.value).toBe("");
  });
});