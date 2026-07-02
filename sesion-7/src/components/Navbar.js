import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { theme } = useContext(ThemeContext);

  const styles = {
    backgroundColor: theme === "dark" ? "#333" : "#eee",
    color: theme === "dark" ? "white" : "black",
    padding: "10px",
  };

  return <nav style={styles}>InstaTheme Navbar</nav>;
};

export default Navbar;
