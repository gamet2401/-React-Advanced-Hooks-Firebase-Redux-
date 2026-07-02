import React from "react";
import useLikeButton from "../hooks/useLikeButton";

const PostCard = ({ content }) => {
  const { liked, count, toggleLike } = useLikeButton();

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <p>{content}</p>
      <button onClick={toggleLike}>
        {liked ? "❤️ Unlike" : "🤍 Like"} ({count})
      </button>
    </div>
  );
};

export default PostCard;
