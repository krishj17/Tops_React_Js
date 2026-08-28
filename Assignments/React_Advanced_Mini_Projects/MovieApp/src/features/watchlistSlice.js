import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getWatchlist, addToWatchlist, removeFromWatchlist } from "./watchlist"; 

export const fetchWatchlist = createAsyncThunk(
    "watchlist/fetchAll",
    async (userId, { rejectWithValue }) => {
        try {
            const data = await getWatchlist(userId);
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addMovieToWatchlist = createAsyncThunk(
    "watchlist/add",
    async ({ userId, title }, { rejectWithValue }) => {
        try {
            return await addToWatchlist(userId, title);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const removeMovieFromWatchlist = createAsyncThunk(
    "watchlist/remove",
    async ({ userId, id }, { rejectWithValue }) => {
        try {
            await removeFromWatchlist(userId, id);
            return id;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const watchlistSlice = createSlice({
    name: "watchlist",
    initialState: {
        movies: [],
        loading: false,
        error: null
    },
    reducers: {
        clearWatchlist(state) {
            state.movies = [];
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWatchlist.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWatchlist.fulfilled, (state, action) => {
                state.loading = false;
                state.movies = action.payload;
            })
            .addCase(fetchWatchlist.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(addMovieToWatchlist.fulfilled, (state, action) => {
                state.movies.unshift(action.payload);
            })

            .addCase(addMovieToWatchlist.rejected, (state, action) => {
                state.error = action.payload ?? "Unable to add this movie to your watchlist.";
            })

            .addCase(removeMovieFromWatchlist.fulfilled, (state, action) => {
                state.movies = state.movies.filter((movie) => movie.id !== action.payload);
            })

            .addCase(removeMovieFromWatchlist.rejected, (state, action) => {
                state.error = action.payload ?? "Unable to remove this movie from your watchlist.";
            });
    }
});

export const { clearWatchlist } = watchlistSlice.actions;
export const watchlistReducer = watchlistSlice.reducer;
