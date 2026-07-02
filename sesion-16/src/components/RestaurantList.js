import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRestaurants } from "../features/restaurantSlice";

const RestaurantList = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.restaurants);

  const [city, setCity] = useState("");

  const handleFetch = () => {
    dispatch(fetchRestaurants(city));
  };

  return (
    <div>
      <h2>Restaurant List</h2>
      <input
        type="text"
        placeholder="Enter city (e.g., Ahmedabad)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleFetch}>Fetch Restaurants</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {list.map((r) => (
          <li key={r.id}>
            {r.name} - {r.city}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantList;
