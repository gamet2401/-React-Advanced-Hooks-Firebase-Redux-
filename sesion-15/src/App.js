import React from "react";
import Playlist from "./components/Playlist";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Redux State Flow Demo</h1>
      <Playlist />
    </div>
  );
};

export default App;
