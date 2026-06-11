import React, { useState } from 'react'

const AddTodo = ({ addTodo }) => {
  
       const [input, setInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();  
        if (!input) return;  
        addTodo(input); 
        setInput(""); 
    };

  return (
    <form onSubmit={handleSubmit} className='flex mb-4'>
        
      <input type="text" value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='Add a new task'
        className='flex-1 border p-2 rounded' />  

        {/* add button */}

      <button type='submit'
              className='ml-2 bg-blue-500 text-white px-4 rounded hover:bg-blue-600'>
        Add
      </button>

    </form> 
  )
}

export default AddTodo
