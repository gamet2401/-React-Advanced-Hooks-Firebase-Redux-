import { useState, useEffect } from "react";

const useSearchMovies = (query) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // First useEffect: fetch movies when query changes
  useEffect(() => {
    if (!query) return; // avoid empty query calls

    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=YOUR_API_KEY&s=${query}`
        );
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        if (data.Response === "False") throw new Error(data.Error);
        setMovies(data.Search || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query]);

  // Second useEffect: log whenever movies change
  useEffect(() => {
    if (movies.length > 0) {
      console.log("Movie data updated:", movies);
    }
  }, [movies]);

  return { movies, loading, error };
};

export default useSearchMovies;
