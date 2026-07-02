import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addMovie, removeMovie } from "../features/wishlistSlice";

const Wishlist = () => {
  const movies = useSelector((state) => state.wishlist.movies);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (!title) return;
    dispatch(addMovie({ id: Date.now(), title }));
    setTitle("");
  };

  return (
    <div>
      <h2>Movie Wishlist</h2>
      <input
        type="text"
        placeholder="Enter movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={handleAdd}>Add Movie</button>

      <ul>
        {movies.map((m) => (
          <li key={m.id}>
            {m.title}{" "}
            <button onClick={() => dispatch(removeMovie(m.id))}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Wishlist;
