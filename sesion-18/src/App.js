import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);

  const apiKey = process.env.REACT_APP_TMDB_API_KEY;

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`
        );
        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        setError("Failed to fetch movies");
      }
    };

    fetchMovies();
  }, [apiKey]);

  const bgColor =
    process.env.NODE_ENV === "development" ? "lightblue" : "lightgreen";

  return (
    <div className="app" style={{ backgroundColor: bgColor }}>
      <h1>Environment Variables Demo</h1>
      <p>
        Spotify API Key: {process.env.REACT_APP_SPOTIFY_API_KEY}
      </p>

      <h2>Trending Movies</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {movies.map((m) => (
          <li key={m.id}>{m.title}</li>
        ))}
      </ul>

    
    </div>
  );
};

export default App;
