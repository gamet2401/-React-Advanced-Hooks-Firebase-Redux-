import React from "react";
import MovieSearch from "./components/MovieSearch";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Custom Hook: useSearchMovies</h1>
      <MovieSearch />
    </div>
  );
};

export default App;
