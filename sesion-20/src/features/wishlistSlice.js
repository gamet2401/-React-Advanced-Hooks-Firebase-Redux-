import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    movies: [],
  },
  reducers: {
    addMovie: (state, action) => {
      state.movies.push(action.payload);
    },
    removeMovie: (state, action) => {
      state.movies = state.movies.filter((m) => m.id !== action.payload);
    },
  },
});

export const { addMovie, removeMovie } = wishlistSlice.actions;
export default wishlistSlice.reducer;
