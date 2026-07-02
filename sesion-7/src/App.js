import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import NestedLevel from "./components/NestedLevel";
import ToggleThemeButton from "./components/ToggleThemeButton";
import "./App.css";

const App = () => {
  return (
    <ThemeProvider>
      <div className="app">
        <h1>InstaTheme Demo</h1>
        <Navbar />
        <ToggleThemeButton />
        <NestedLevel />
      </div>
    </ThemeProvider>
  );
};

export default App;
