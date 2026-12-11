import {createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [{id: 1, text: "Hello world"}]
}



export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        // addTodo: (state, action) => {
        //     const todo = {
        //         id: nanoid(), 
        //         text: action.payload
        //     }
        //     state.todos.push(todo)
        // },

        /* here nano id returns a string with is difficult to manage the id of that particular entry its an alternative for next entry sequence */
        addTodo: (state, action) => {
            const nextId =
              state.todos.length === 0
                ? 1
                : Math.max(...state.todos.map((t) => Number(t.id))) + 1;
          
            state.todos.push({
              id: nextId,
              text: action.payload,
            });
          },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload )
        },
        updateTodo: (state, action) => {
            const { id, text } = action.payload
            const existingTodo = state.todos.find((todo) => todo.id === id)
            if (existingTodo) {
                existingTodo.text = text   // Immer handles immutability for you
            }
        },
    }
})

export const {addTodo, removeTodo,updateTodo} = todoSlice.actions

export default todoSlice.reducer