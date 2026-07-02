import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Header = () => {
  const { theme, dispatch } = useContext(ThemeContext);

  const styles = {
    backgroundColor: theme === "dark" ? "#333" : "#eee",
    color: theme === "dark" ? "white" : "black",
    padding: "10px",
  };

  return (
    <header style={styles}>
      <h2>Current Theme: {theme}</h2>
      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
        Toggle Theme
      </button>
    </header>
  );
};

export default Header;
