import { createSlice } from "@reduxjs/toolkit";

const playlistSlice = createSlice({
  name: "playlist",
  initialState: {
    songs: [],
  },
  reducers: {
    addSong: (state, action) => {
      state.songs.push(action.payload);
    },
    editSong: (state, action) => {
      const { id, title, artist } = action.payload;
      const song = state.songs.find((s) => s.id === id);
      if (song) {
        song.title = title;
        song.artist = artist;
      }
    },
    deleteSong: (state, action) => {
      state.songs = state.songs.filter((s) => s.id !== action.payload);
    },
  },
});

export const { addSong, editSong, deleteSong } = playlistSlice.actions;
export default playlistSlice.reducer;
