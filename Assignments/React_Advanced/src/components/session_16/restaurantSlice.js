import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchRestaurants = createAsyncThunk(
    "restaurant/fetchRestaurants", 
    async (city)=>{
        if(!city) city="";
        const response = await fetch(`api-restaurant/Restaurant?address=${city}`); 
        if(!response.ok) throw new Error("Failed to fetch data.");
        return await response.json();
    }
)

const restaurantSlice = createSlice({
    name: "restaurant",
    initialState: {
        data: [],
        loading: false,
        error: null
    },
    extraReducers: (builder)=>{
        builder
            .addCase(fetchRestaurants.pending, (state)=>{
                state.loading = true;
            })
            .addCase(fetchRestaurants.fulfilled, (state, action)=>{
                state.data = action.payload;
                state.loading = false;
            })
            .addCase(fetchRestaurants.rejected, (state, action)=>{
                state.error = action.error.message;
                state.loading = false;
            })
    }
})

export const restaurantReducer = restaurantSlice.reducer;
