import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "restaurants"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRestaurants(data);
      } catch (err) {
        console.error("Error fetching restaurants:", err);
      }
    };

    fetchRestaurants();
  }, []);

  const filteredRestaurants = restaurants.filter((r) =>
    r.cuisine.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2>Restaurant List</h2>
      <input
        type="text"
        placeholder="Filter by cuisine..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <ul>
        {filteredRestaurants.map((r) => (
          <li key={r.id}>
            {r.name} - {r.cuisine}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantList;
