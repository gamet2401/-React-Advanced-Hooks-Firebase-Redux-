import React from "react";

const LikeButton = React.memo(({ count, onLike }) => {
  console.log("LikeButton re-rendered"); // to compare with/without useCallback
  return (
    <div>
      <button onClick={onLike}>👍 Like ({count})</button>
    </div>
  );
});

export default LikeButton;
