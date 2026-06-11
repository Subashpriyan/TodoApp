import React from 'react'
import { useState } from 'react'
import AddTodo from './components/AddTodo';
import { useEffect } from 'react';
import TodoList from './components/TodoList';

function App() {

  const [todos, setTodos] = useState(() => 
  {
    const savedTodos = localStorage.getItem("todos");
     return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add a new todo
  const addTodo = (text) => {
    const newTodo = { id: Date.now(),
      text, completed: false };
      setTodos([...todos, newTodo]); 
  };
  
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) => todo.id === id ? {
        ...todo, completed: !todo.completed
      } : todo )
    );
  };

  // Delete todo
  const deleteTodo =(id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className='max-w-md mx-auto mt-10 p-4 border rounded shadow'>
      <h1 className='text-2xl font-bold mb-4 text-center'>
        To-Do App
      </h1>
      {/* AddTodo component */}

      <AddTodo addTodo = {addTodo} />

      {/* TodoList component */}

      <TodoList todos = {todos}
                toggleComplete = {toggleComplete}
                deleteTodo = {deleteTodo} />
    
    </div>
  );
}

export default App
