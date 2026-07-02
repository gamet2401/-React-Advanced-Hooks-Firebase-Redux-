import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSong, removeSong } from "../store";

const PlaylistManager = () => {
  const [song, setSong] = useState("");
  const dispatch = useDispatch();
  const playlist = useSelector((state) => state.playlist);

  const handleAdd = () => {
    if (song.trim() === "") return;
    dispatch(addSong(song));
    setSong("");
  };

  const handleRemove = (index) => {
    dispatch(removeSong(index));
  };

  return (
    <div>
      <h2>Playlist Manager</h2>
      <input
        type="text"
        placeholder="Enter song name"
        value={song}
        onChange={(e) => setSong(e.target.value)}
      />
      <button onClick={handleAdd}>Add Song</button>

      <ul>
        {playlist.map((s, i) => (
          <li key={i}>
            {s}{" "}
            <button onClick={() => handleRemove(i)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PlaylistManager;
