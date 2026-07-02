import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addSong, removeSong } from "../features/playlistSlice";

const Playlist = () => {
  const songs = useSelector((state) => state.playlist.songs);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  const handleAddSong = () => {
    if (!title || !artist) return;
    const newSong = {
      id: Date.now(), // unique id
      title,
      artist,
    };
    dispatch(addSong(newSong));
    setTitle("");
    setArtist("");
  };

  const handleRemoveSong = (id) => {
    dispatch(removeSong(id));
  };

  return (
    <div>
      <h2>Spotify-style Playlist</h2>
      <input
        type="text"
        placeholder="Song Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Artist"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
      />
      <button onClick={handleAddSong}>Add Song</button>

      <ul>
        {songs.map((song) => (
          <li key={song.id}>
            {song.title} - {song.artist}{" "}
            <button onClick={() => handleRemoveSong(song.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Playlist;
