import React from "react";
import PostCard from "./PostCard";

const NestedLevel = () => {
  // This is just an intermediate component to show deep nesting
  return (
    <div>
      <h3>Nested Level Component</h3>
      <PostCard />
    </div>
  );
};

export default NestedLevel;
