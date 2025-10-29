import {create} from "zustand";
import axiosInstance from "../axios/axiosInstance";

const useTodoStore = create((set) => ({
  items : [],


  fetchTodos: async () => {
    try {
      const responce = await axiosInstance.get("/todos");
      set({ items: responce.data.todos});
    }catch(err){
      console.log("The error is ",err); 
    }
  },

  addTodo : async (text) => {
    try{
      const responce = await axiosInstance.post("/add", { text });
      set((prev) => ({ items: [...prev.items, responce.data.todo]}));
    }catch(err){
      console.log("The error is ".err);
    }
  },

  deleteTodo : async (id) => {
    try{
      await axiosInstance.delete(`/delete/${id}`);
      set((prev) => ({ items: prev.items.filter((todo) => todo._id !== id)}));
    }catch(err){
      console.log("The error is ", err);
    }
  }
}));

export default useTodoStore;
