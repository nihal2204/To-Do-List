import { createContext , useContext} from "react";

export const ToDoContext = createContext({
  todos: [{
      id: 1,
      todo : "Complete The lecture",
      completed : false
    }
  ] , 
  addToDo: (todo) => {},
  updateToDo : (id , todo) =>{} ,
  deleteToDo : (id) =>{},
  toggleComplete : (id , completed) => {}
});

export const useToDo = () => {
  return useContext(ToDoContext);
}

export const ToDoProvider = ToDoContext.Provider;