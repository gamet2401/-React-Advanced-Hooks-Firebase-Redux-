import React, { useState } from "react";

const SongItem = ({ song, dispatch }) => {
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(song.name);

  const handleSave = () => {
    dispatch({ type: "EDIT_SONG", payload: { id: song.id, newName } });
    setEditing(false);
  };

  return (
    <li>
      {editing ? (
        <>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          {song.name}
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => dispatch({ type: "REMOVE_SONG", payload: song.id })}>
            Delete
          </button>
        </>
      )}
    </li>
  );
};

export default SongItem;
