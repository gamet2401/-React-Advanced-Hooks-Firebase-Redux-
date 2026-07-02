import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

const Navbar = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <nav className="navbar">
      <h2>
        {user ? `Welcome, ${user.displayName || user.email}` : "Welcome, Guest"}
      </h2>
      {user ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <p>Please Sign In</p>
      )}
    </nav>
  );
};

export default Navbar;
