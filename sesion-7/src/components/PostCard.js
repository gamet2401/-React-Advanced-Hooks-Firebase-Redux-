import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const PostCard = () => {
  const { theme } = useContext(ThemeContext);

  const styles = {
    backgroundColor: theme === "dark" ? "#444" : "#fafafa",
    color: theme === "dark" ? "white" : "black",
    padding: "15px",
    margin: "10px",
    borderRadius: "8px",
  };

  return <div style={styles}>This is a PostCard</div>;
};

export default PostCard;
