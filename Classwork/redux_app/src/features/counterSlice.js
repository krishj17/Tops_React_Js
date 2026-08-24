import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: {
        count: 0
    },
    reducers: {
        increment(state){
            state.count += 1
        },
        decrement(state){
            state.count -= 1
        }
    }
});

// The main reducer function.
export const counterReducer = counterSlice.reducer; 

// Actions, (as to what can be done with the data)
export const { increment, decrement } = counterSlice.actions;