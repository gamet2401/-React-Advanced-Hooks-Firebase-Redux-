import React, { useReducer } from "react";

const initialState = { count: 0 };

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count > 0 ? state.count - 1 : 0 }; // prevent negative
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
};

const PlaylistCounter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="counter-card">
      <h2>Playlist Songs: {state.count}</h2>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button
        onClick={() => dispatch({ type: "decrement" })}
        disabled={state.count === 0}
      >
        -
      </button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
};

export default PlaylistCounter;
