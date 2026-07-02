import React from "react";
import app from "./firebase";
import "./App.css";

const App = () => {
  console.log("Firebase App:", app); // confirm integration

  return (
    <div className="app">
      <h1>Firebase Integration Demo</h1>
      <p>Check console for Firebase object</p>
    </div>
  );
};

export default App;
