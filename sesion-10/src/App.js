import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import LogoutButton from "./components/LogoutButton";
import "./App.css";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="app">
      <h1>Firebase Auth Demo</h1>
      {user ? (
        <>
          <p>Logged in as: {user.email}</p>
          <LogoutButton />
        </>
      ) : (
        <>
          <SignUp />
          <Login />
        </>
      )}
    </div>
  );
};

export default App;
