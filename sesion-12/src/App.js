import React from "react";
import AddRestaurant from "./components/AddRestaurant";
import RestaurantList from "./components/RestaurantList";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Firestore CRUD Demo - Task Manager</h1>
      <AddRestaurant />
      <RestaurantList />
    </div>
  );
};

export default App;
