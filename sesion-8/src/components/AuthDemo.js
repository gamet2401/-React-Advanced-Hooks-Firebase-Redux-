import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const AuthDemo = () => {
  const { state, dispatch } = useContext(AuthContext);

  return (
    <div>
      {state.isAuthenticated ? (
        <>
          <h2>Welcome, {state.user.name}</h2>
          <button onClick={() => dispatch({ type: "UPDATE_NAME", payload: "NewName" })}>
            Update Name
          </button>
          <button onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
        </>
      ) : (
        <button
          onClick={() =>
            dispatch({ type: "LOGIN", payload: { id: 1, name: "Dev" } })
          }
        >
          Login
        </button>
      )}
    </div>
  );
};

export default AuthDemo;
