import React from "react";
import useTrendingMovies from "../hooks/useTrendingMovies";

const MoviesList = () => {
  const { movies, loading, error } = useTrendingMovies("YOUR_API_KEY");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Trending Movies</h2>
      <ul>
        {movies.slice(0, 5).map((movie) => (
          <li key={movie.id}>{movie.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default MoviesList;
