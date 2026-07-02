import React from "react";
import LoginForm from "./components/LoginForm";
import Wishlist from "./components/Wishlist";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Movie Wishlist App</h1>
      <LoginForm />
      <Wishlist />
    </div>
  );
};

export default App;
