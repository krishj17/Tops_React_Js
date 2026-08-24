import { configureStore } from "@reduxjs/toolkit";
import { counterReducer } from "./counterSlice";




const store = configureStore({
    reducer: {  
        counter: counterReducer,
        // category: {},
        // auth: {},
        // products: {}
    }
})

export default store