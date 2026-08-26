import { createSlice } from "@reduxjs/toolkit";


const playlistSlice = createSlice({
    name: "spotifyPlaylist",
    initialState: [
        {id: 101, title: "hello", artist: "adele"},
        {id: 102, title: "castamere", artist: "ramin"},
        {id: 103, title: "dune", artist: "hans"}
    ],
    reducers: {
        addSong(state, action){
            state.push(action.payload);
        }
    }
})

export const spotifyPlaylistReducer = playlistSlice.reducer;
export const { addSong } = playlistSlice.actions
