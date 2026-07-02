import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/FavoritesContext";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import RestaurantList from "./components/RestaurantList";
import Playlist from "./components/Playlist";
import AuthDemo from "./components/AuthDemo";
import "./App.css";

const App = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <AuthProvider>
          <CartProvider>
            <div className="app">
              <h1>Context API Deep Dive Demo</h1>
              <Header />
              <RestaurantList />
              <Playlist />
              <AuthDemo />
            </div>
          </CartProvider>
        </AuthProvider>
      </UserProvider>
    </ThemeProvider>
  );
};

export default App;
