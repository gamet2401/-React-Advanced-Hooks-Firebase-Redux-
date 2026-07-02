import React from "react";
import LoginForm from "./components/LoginForm";
import PlaylistForm from "./components/PlaylistForm";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>Formik + Yup Demo</h1>
      <LoginForm />
      <hr />
      <PlaylistForm />
    </div>
  );
};

export default App;
