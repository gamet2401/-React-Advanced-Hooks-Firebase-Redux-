import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const AddRestaurant = () => {
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !cuisine) return;

    try {
      await addDoc(collection(db, "restaurants"), {
        name,
        cuisine,
      });
      setName("");
      setCuisine("");
      alert("Restaurant added successfully!");
    } catch (err) {
      console.error("Error adding restaurant:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Restaurant</h2>
      <input
        type="text"
        placeholder="Restaurant Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Cuisine"
        value={cuisine}
        onChange={(e) => setCuisine(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddRestaurant;
