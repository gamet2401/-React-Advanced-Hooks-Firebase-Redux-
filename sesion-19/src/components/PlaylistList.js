import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addSong, editSong, deleteSong } from "../features/playlistSlice";

const PlaylistList = () => {
  const songs = useSelector((state) => state.playlist.songs);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [editId, setEditId] = useState(null);

  const handleAddSong = () => {
    if (!title || !artist) return;
    dispatch(addSong({ id: Date.now(), title, artist }));
    setTitle("");
    setArtist("");
  };

  const handleEditSong = () => {
    if (!title || !artist || !editId) return;
    dispatch(editSong({ id: editId, title, artist }));
    setTitle("");
    setArtist("");
    setEditId(null);
  };

  return (
    <div>
      <h2>Playlist</h2>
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
      {editId ? (
        <button onClick={handleEditSong}>Update Song</button>
      ) : (
        <button onClick={handleAddSong}>Add Song</button>
      )}

      <ul>
        {songs.map((song) => (
          <li key={song.id}>
            {song.title} - {song.artist}{" "}
            <button
              onClick={() => {
                setTitle(song.title);
                setArtist(song.artist);
                setEditId(song.id);
              }}
            >
              Edit
            </button>
            <button onClick={() => dispatch(deleteSong(song.id))}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PlaylistList;
