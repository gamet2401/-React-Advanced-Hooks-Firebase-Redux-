import React, { useState } from "react";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

const PlaylistEditor = () => {
  const [playlistId, setPlaylistId] = useState("");
  const [newName, setNewName] = useState("");

  const handleUpdate = async () => {
    if (!playlistId || !newName) return;
    try {
      const playlistRef = doc(db, "playlists", playlistId);
      await updateDoc(playlistRef, { name: newName });
      alert("Playlist updated successfully!");
    } catch (err) {
      console.error("Error updating playlist:", err);
    }
  };

  const handleDelete = async () => {
    if (!playlistId) return;
    if (window.confirm("Are you sure you want to delete this playlist?")) {
      try {
        const playlistRef = doc(db, "playlists", playlistId);
        await deleteDoc(playlistRef);
        alert("Playlist deleted successfully!");
      } catch (err) {
        console.error("Error deleting playlist:", err);
      }
    }
  };

  return (
    <div>
      <h2>Playlist Editor</h2>
      <input
        type="text"
        placeholder="Playlist ID"
        value={playlistId}
        onChange={(e) => setPlaylistId(e.target.value)}
      />
      <input
        type="text"
        placeholder="New Playlist Name"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />
      <button onClick={handleUpdate}>Update Playlist</button>
      <button onClick={handleDelete}>Delete Playlist</button>
    </div>
  );
};

export default PlaylistEditor;
