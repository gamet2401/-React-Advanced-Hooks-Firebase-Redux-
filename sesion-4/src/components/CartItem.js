import React, { useReducer } from "react";

const initialState = { quantity: 1 };

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { quantity: state.quantity + 1 };
    case "decrement":
      return { quantity: state.quantity > 0 ? state.quantity - 1 : 0 };
    case "reset":
      return { quantity: 1 };
    default:
      return state;
  }
};

const CartItem = ({ name }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="cart-card">
      <h3>{name}</h3>
      <p>Quantity: {state.quantity}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button
        onClick={() => dispatch({ type: "decrement" })}
        disabled={state.quantity === 0}
      >
        -
      </button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
};

export default CartItem;
