import { configureStore } from "@reduxjs/toolkit";
import { playlistReducer } from "./session_14/playlistReducer";
import { spotifyPlaylistReducer } from "./session_15/playlistSlice";
import { cartReducer } from "./session_15/cartSlice";
import { restaurantReducer } from "./session_16/restaurantSlice";
import { playlistReducer2 } from "./session_19/playlistSlice";


export const store = configureStore({
    reducer: {
        playlist: playlistReducer,
        spotifyPlaylist: spotifyPlaylistReducer,
        cart: cartReducer,
        restaurant: restaurantReducer,
        playlist2: playlistReducer2,
    }
})