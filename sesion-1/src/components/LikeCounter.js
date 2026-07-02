import { useState } from "react";

function LikeCounter() {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <h2>Likes : {likes}</h2>

      <button onClick={() => setLikes(likes + 1)}>
        Like ❤️
      </button>
    </div>
  );
}

export default LikeCounter;