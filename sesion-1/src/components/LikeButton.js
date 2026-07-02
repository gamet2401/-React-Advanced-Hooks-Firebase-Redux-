import { useContext } from "react";
import UserContext from "../context/UserContext";

function LikeButton() {
  const user = useContext(UserContext);

  return (
    <div>
      <h3>Hello {user.name}</h3>
    </div>
  );
}

export default LikeButton;