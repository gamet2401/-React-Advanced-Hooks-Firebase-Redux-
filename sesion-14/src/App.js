import React from "react";
import PlaylistManager from "./components/PlaylistManager";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Redux Fundamentals Demo</h1>
      <PlaylistManager />
    </div>
  );
};

export default App;
