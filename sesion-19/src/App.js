import React from "react";
import LoginForm from "./components/LoginForm";
import PlaylistList from "./components/PlaylistList";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Task Manager App - Part 1</h1>
      <LoginForm />
      <PlaylistList />
    </div>
  );
};

export default App;
