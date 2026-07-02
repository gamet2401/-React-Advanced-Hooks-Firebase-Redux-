import React, { useReducer, useState } from "react";
import { playlistReducer } from "../reducers/playlistReducer";
import SongItem from "./SongItem";

const PlaylistManager = () => {
  const [songs, dispatch] = useReducer(playlistReducer, []);
  const [newSong, setNewSong] = useState("");

  const handleAddSong = () => {
    if (newSong.trim() !== "") {
      dispatch({ type: "ADD_SONG", payload: newSong });
      setNewSong("");
    }
  };

  return (
    <div className="playlist-card">
      <h2>Spotify-style Playlist Manager</h2>
      <input
        type="text"
        placeholder="Enter song name"
        value={newSong}
        onChange={(e) => setNewSong(e.target.value)}
      />
      <button onClick={handleAddSong}>Add</button>

      <ul>
        {songs.map((song) => (
          <SongItem key={song.id} song={song} dispatch={dispatch} />
        ))}
      </ul>
    </div>
  );
};

export default PlaylistManager;
