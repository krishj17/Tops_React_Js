import { createSlice } from "@reduxjs/toolkit";

const playlistSlice = createSlice({
    name: "playlist",
    initialState: [],
    reducers: {
        addSong(state, action){
            state.push(action.payload);
        },
        removeSong(state, action){
            return state.filter((song)=> song!=action.payload);
        }
    }
});

export const playlistReducer = playlistSlice.reducer;
export const { addSong, removeSong } = playlistSlice.actions;