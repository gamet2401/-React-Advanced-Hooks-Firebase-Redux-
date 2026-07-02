import React, { useState } from "react";
import useSearchMovies from "../hooks/useSearchMovies";

const MovieSearch = () => {
  const [query, setQuery] = useState("Avengers");
  const { movies, loading, error } = useSearchMovies(query);

  return (
    <div className="search-container">
      <h2>Movie Search</h2>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {movies.map((movie) => (
          <li key={movie.imdbID}>
            {movie.Title} ({movie.Year})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MovieSearch;
