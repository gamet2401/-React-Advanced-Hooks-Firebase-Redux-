import React from "react";
import PlaylistCounter from "./components/PlaylistCounter";
import CartItem from "./components/CartItem";
import Counter from "./components/Counter";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>useReducer Demo</h1>
      <PlaylistCounter />
      <CartItem name="Flipkart Item" />
      <Counter />
    </div>
  );
};

export default App;
