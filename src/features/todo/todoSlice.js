import { createSlice,nanoid } from "@reduxjs/toolkit";


const initiaState ={
    todos:[{id:1, text:"hi"}]
}

export const todoSlice =createSlice({
    name:"todoSlice",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo={
                id:nanoid(), 
                text:action.payload  , 
            }
            statetodos.push(todo)
        } ,
        removeTodo:(state, action) => {
            state.todos=state.todos.filter((todo) =>todo.
        id !== action.payload)
        } ,
        }
})
  


export const {addTodo,removeTodo} = todoSlice.actions

export default todoSlice.reducer