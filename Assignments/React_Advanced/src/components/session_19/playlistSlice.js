import { createSlice } from "@reduxjs/toolkit";


const playlistSlice = createSlice({
    name: "playlist2",
    initialState: [],
    reducers: {
        addSong(state, action){
            state.push(action.payload);
        },
        editSong(state, action){
            const song = state.find((s) => s.id === action.payload.id);
            if (song) song.name = action.payload.name;
        },
        deleteSong(state, action){
            return state.filter((song)=> song.id !== action.payload)
        }
    }
})

export const playlistReducer2 = playlistSlice.reducer;
export const { addSong, editSong, deleteSong } = playlistSlice.actions;