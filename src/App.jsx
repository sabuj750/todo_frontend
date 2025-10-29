import React , { useState , useEffect} from 'react'
import useTodoStore from './context/todoStore.js';
const App = () => {
  const [text , setText] = useState("");
  const {items ,addTodo , deleteTodo , fetchTodos} = useTodoStore();
  // const [items , setItems] = useState(["eating apples" , "playing football"]);

  const handleAdd = (e) => {
    e.preventDefault();
    if(text.trim() !== ""){
      addTodo(text);
      setText("");
    }
  }

  const handleDelete = (id) => {
    deleteTodo(id);
  }

  useEffect(() => {
    fetchTodos();
  },[]);
  
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100'>
      <h1 className='text-[50px] font-semibold py-4'>My Tasks</h1>
      <div className='px-60  bg-gray-300'>
        <div className="flex gap-4">
          <input onChange={(e) => setText(e.target.value)} value={text} className='my-4 py-3 px-10 border-2 border-gray-300 shadow-md ' type="text" placeholder='Enter Here' />
          <button onClick={(e) => handleAdd(e)} className="bg-zinc-800  text-white py-2 px-10 my-4 rounded-md">ADD</button>
        </div>
        {/* list section */}
        <div>
          <ul className='bg-pink-300/60 p-4 mb-4' >
            {
              items.map((item , index) => (
                <li key={item._id} className='flex justify-between items-center py-2'>{item.text}<button onClick={() => handleDelete(item._id)} className='bg-zinc-800 text-white py-2 px-4 rounded-md'>Delete</button></li>
              ))
            }
            
            
          </ul>
        </div>
      </div>
      
    </div>
  )
}

export default App
