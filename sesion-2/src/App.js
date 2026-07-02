import React from "react";
import Clock from "./components/Clock";
import MoviesList from "./components/MoviesList";
import PostCard from "./components/PostCard";
import SpotifyPlaylists from "./components/SpotifyPlaylists";

const App = () => {
  return (
    <div>
      <h1>Custom Hooks Demo</h1>
      <Clock />
      <MoviesList />
      <PostCard content="This is my first post!" />
      <SpotifyPlaylists />
    </div>
  );
};

export default App;
