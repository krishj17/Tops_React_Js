import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase";

export const fetchMedia = createAsyncThunk(
    "media/fetch",
    async (data, {rejectWithValue}) => {
        try {
            const response = await getDocs(collection(db, "movies"));
            const data = response.docs.map((snapshot)=> ({id: snapshot.id, ...snapshot.data()}))
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }        
    }
)

const mediaSlice = createSlice({
    name: "media",
    initialState: {
        media: null,
        loading: false,
        error: null
    },
    extraReducers: (builder)=>{
        builder
            .addCase(fetchMedia.pending, (state)=>{
                state.loading = true;
            })
            .addCase(fetchMedia.fulfilled, (state, action)=>{
                state.loading = false;
                state.media = action.payload;
            })
            .addCase(fetchMedia.rejected, (state, action)=>{
                state.loading = false;
                state.media = action.payload;
            })
    }
})

export const mediaReducer = mediaSlice.reducer;
