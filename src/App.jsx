import { useState , useEffect } from 'react'
import './App.css'
import { ToDoProvider } from './context';
import ToDoForm from './component/ToDoForm';
import ToDoItem from './component/ToDoItem';

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem("todos");
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
      return [];
    }
  });

  const addToDo = (todo) =>{
   setTodos((prev) => [{id: Date.now() , ...todo } , ...prev])
  }

  const updateToDo = (id , todo) => {
    setTodos((prev) => prev.map((prevToDo) => (prevToDo.id === id ? todo : prevToDo)))
  }

  const deleteToDo = (id) => {
    setTodos((prev) => prev.filter((prevToDo) => (prevToDo.id !== id)) )
  }

  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((prevToDo) => (prevToDo.id === id ? { ...prevToDo , completed : !prevToDo.completed} : prevToDo))) 
  } 

  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch (error) {
      console.error("Failed to save todos:", error);
    }
  }, [todos]);

  return (
    <ToDoProvider value={{todos , addToDo , updateToDo , deleteToDo , toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            <ToDoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {todos.map((todo) => (
              <div key={todo.id} className='w-full'>
                <ToDoItem todo={todo}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToDoProvider>
  )
}

export default App
