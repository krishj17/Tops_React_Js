import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../features/authSlice';
import { mediaReducer } from '../features/mediaSlice';
import { watchlistReducer } from '../features/watchlistSlice';


export const store = configureStore({
    reducer: {
        auth: authReducer,
        media: mediaReducer,
        watchlist: watchlistReducer,
    }
})