import React, { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const restaurants = [
  { id: 1, name: "Domino's" },
  { id: 2, name: "McDonald's" },
  { id: 3, name: "Subway" },
];

const RestaurantList = () => {
  const { favorites, dispatch } = useContext(FavoritesContext);

  return (
    <div>
      <h2>Restaurants</h2>
      <ul>
        {restaurants.map((r) => (
          <li key={r.id}>
            {r.name}
            {favorites.includes(r.id) ? (
              <button onClick={() => dispatch({ type: "REMOVE_FAVORITE", payload: r.id })}>
                Remove Favorite
              </button>
            ) : (
              <button onClick={() => dispatch({ type: "ADD_FAVORITE", payload: r.id })}>
                Add Favorite
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantList;
