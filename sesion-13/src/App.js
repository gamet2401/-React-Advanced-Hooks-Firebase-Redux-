import React from "react";
import PlaylistEditor from "./components/PlaylistEditor";
import LiveCommentsFeed from "./components/LiveCommentsFeed";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Firestore CRUD Demo - Part 2</h1>
      <PlaylistEditor />
      <LiveCommentsFeed />
    </div>
  );
};

export default App;
