# MERN Todo Application

A full-stack todo application built with the MERN stack (MongoDB, Express.js, React, Node.js) with a focus on testing button click events and user interactions.

## Project Focus

This project emphasizes **testing button click events** and user interactions, demonstrating proper React testing practices including:
- Testing button clicks with `fireEvent.click()`
- Handling async operations with `act()` and `waitFor()`
- Mocking services and external dependencies
- Testing component state changes after user interactions

## Project Structure

```
mern-todo-app/
├── backend/                    # Node.js/Express backend
│   ├── config/
│   │   └── database.js         # MongoDB connection configuration
│   ├── controllers/
│   │   └── todoController.js   # Todo business logic
│   ├── models/
│   │   └── Todo.js            # MongoDB Todo schema
│   ├── routes/
│   │   └── todoRoutes.js      # API route definitions
│   ├── services/
│   │   └── todoServices.js    # Todo service layer
│   ├── app.js                 # Main server file
│   └── package.json           # Backend dependencies
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── TodoInput.js   # Input component for adding todos
│   │   │   ├── TodoItem.js    # Individual todo item component
│   │   │   ├── TodoList.js    # List of todos component
│   │   │   ├── LoadingState.js # Loading indicator
│   │   │   └── ErrorState.js  # Error display component
│   │   ├── hooks/
│   │   │   └── useTodos.js    # Custom hook for todo operations
│   │   ├── services/
│   │   │   └── todoService.js # API service layer
│   │   ├── constants/
│   │   │   └── index.js       # App constants and configuration
│   │   ├── utils/
│   │   │   └── todoUtils.js   # Utility functions
│   │   ├── App.js             # Main React component
│   │   ├── App.css            # Application styles
│   │   └── index.js           # React entry point
│   ├── app.test.js            # Main test file (focuses on button clicks)
│   ├── webpack.config.js      # Webpack configuration
│   ├── babel.config.js        # Babel configuration
│   └── package.json           # Frontend dependencies
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (v4.4 or higher)

### MongoDB Installation

#### macOS (using Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
```

#### Start MongoDB:
```bash
# Using Homebrew services (recommended)
brew services start mongodb-community

# Or manually
mongod --dbpath ~/data/db
```

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd mern-todo-app
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

## Running the Application

### Start the Backend Server

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   The backend will start on `http://localhost:5001`

### Start the Frontend Application

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   
   The frontend will start on `http://localhost:3001`

### Access the Application

Open your browser and navigate to `http://localhost:3001` to use the todo application.

## Running Tests

This project focuses on testing button click events and user interactions. The main test file is `frontend/app.test.js`.

### Run Tests

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Run the test suite:**
   ```bash
   npm test
   ```

### Test Focus: Button Click Events

The test suite specifically focuses on:

- **Button Click Testing**: Uses `fireEvent.click()` to simulate user clicks
- **Async Operations**: Properly handles async state updates with `act()` and `waitFor()`
- **State Changes**: Verifies component state changes after button interactions
- **Input Clearing**: Tests that input fields are cleared after successful operations

#### Example Test Structure:
```javascript
test('should add a todo and clear input after successful submission', async () => {
  render(<App />);
  
  // Wait for component to render
  await waitFor(() => {
    expect(screen.getByPlaceholderText('Enter a new todo...')).toBeInTheDocument();
  });
  
  const input = screen.getByPlaceholderText('Enter a new todo...');
  const addButton = screen.getByLabelText('Add todo');
  
  // Simulate user input
  fireEvent.change(input, { target: { value: "test todo" } });
  
  // Test button click with proper async handling
  await act(async () => {
    fireEvent.click(addButton);
  });
  
  // Verify expected behavior
  await waitFor(() => {
    expect(input.value).toBe("");
  });
});
```

## Available Scripts

### Backend Scripts
- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon

### Frontend Scripts
- `npm start` - Start the development server
- `npm run build` - Build the production bundle
- `npm test` - Run the test suite
- `npm run dev` - Alias for start

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /health` - Health check endpoint
- `GET /` - Get all todos
- `GET /listener?add_data=<text>` - Add a new todo
- `GET /listener?bool=<index>` - Toggle todo completion status
- `GET /listener?del=<index>` - Delete a todo
- `GET /api/todos` - RESTful API endpoints (alternative)

## Features

- ✅ Add new todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Real-time updates
- ✅ Responsive design
- ✅ Error handling
- ✅ Loading states

## Testing Features

- **Button Click Testing**: Comprehensive testing of all button interactions
- **Async State Management**: Proper handling of async operations in tests
- **Mock Services**: Service layer mocking for isolated testing
- **User Interaction Simulation**: Realistic user interaction testing
- **State Verification**: Verification of component state changes

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development server

### Frontend
- **React** - UI library
- **Webpack** - Module bundler
- **Babel** - JavaScript compiler
- **Jest** - Testing framework
- **React Testing Library** - Testing utilities

## Development Notes

- The backend runs on port **5001** (changed from 5000 to avoid conflicts with macOS AirPlay)
- The frontend runs on port **3001**
- MongoDB connection string: `mongodb://127.0.0.1:27017/todoapp`
- All tests focus on button click events and user interactions
- Proper `act()` wrapping is used for async operations in tests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for any new button interactions
5. Run the test suite
6. Submit a pull request

## License

This project is licensed under the MIT License.
