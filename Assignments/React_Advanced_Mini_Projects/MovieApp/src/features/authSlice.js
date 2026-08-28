import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { auth } from "../services/firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export const registerUser = createAsyncThunk(
    "auth/register",
    async (data, {rejectWithValue})=>{
        try {
            const response = await createUserWithEmailAndPassword(auth, data.email, data.password);
            return {uid: response.user.uid, email: response.user.email};
        } catch (error) {
            return rejectWithValue(error.message)
        } 
    }
);

export const loginUser = createAsyncThunk(
    "auth/login",
    async (data, {rejectWithValue}) => {
        try {
            const response = await signInWithEmailAndPassword(auth, data.email, data.password);
            return {uid: response.user.uid, email: response.user.email};
        } catch (error) {
            return rejectWithValue(error.message);   
        }
    }
)

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: false,
        error: null
    },
    reducers: {
        setUser(state, action){
            state.user = action.payload;
            state.loading = false;
        },
        cleanUser(state){
            state.user = null,
            state.loading = false;
        }
    },
    extraReducers: (builder)=>{
        builder
            .addCase(registerUser.pending, (state)=>{
                state.loading = true;
            })
            .addCase(registerUser.fulfilled, (state, action)=>{
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(registerUser.rejected, (state, action)=>{
                state.loading = false;
                state.error = action.payload;
            })
            
            .addCase(loginUser.pending, (state)=>{
                state.loading = true;
            })
            .addCase(loginUser.fulfilled, (state, action)=>{
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(loginUser.rejected, (state, action)=>{
                state.loading = false;
                state.error = action.payload;
            })
    }
    
})

export const authReducer = authSlice.reducer;
export const { setUser, cleanUser } = authSlice.actions;
