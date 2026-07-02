import { createStore } from "redux";

// Actions
export const addSong = (song) => ({
  type: "ADD_SONG",
  payload: song,
});

export const removeSong = (index) => ({
  type: "REMOVE_SONG",
  payload: index,
});

// Reducer
const initialState = {
  playlist: [],
};

const playlistReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_SONG":
      return {
        ...state,
        playlist: [...state.playlist, action.payload],
      };
    case "REMOVE_SONG":
      return {
        ...state,
        playlist: state.playlist.filter(
          (_, i) => i !== action.payload
        ),
      };
    default:
      return state;
  }
};

// Store
const store = createStore(playlistReducer);

export default store;
