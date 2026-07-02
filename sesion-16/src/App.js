import React from "react";
import RestaurantList from "./components/RestaurantList";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Redux Thunk Demo - Async API Calls</h1>
      <RestaurantList />
    </div>
  );
};

export default App;
