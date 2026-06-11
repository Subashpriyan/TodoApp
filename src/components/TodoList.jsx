import React from 'react'

function TodoList({ todos, toggleComplete, deleteTodo }) {
  return (
    <ul>
        {todos.map((todo) => (
            <li key={todo.id}
                className={`flex justify-between items-center mb-3 p-2 border rounded ${todo.completed ? "line-through text-gray-400" : ""}`}>
                  {/* Task click to complete */}
               <span onClick={() => toggleComplete(todo.id)}
                     className='cursor-pointer'>
                {todo.text}
               </span>

               {/* Delete button */}
               <button onClick={() => deleteTodo(todo.id)}
                       className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600'>
                Delete
               </button>
            </li>
        ))}
    </ul>
  )
}

export default TodoList
