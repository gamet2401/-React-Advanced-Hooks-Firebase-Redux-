import React, { createContext, useReducer } from "react";

export const UserContext = createContext();
export const FavoritesContext = createContext();

const favoritesReducer = (state, action) => {
  switch (action.type) {
    case "ADD_FAVORITE":
      return [...state, action.payload];
    case "REMOVE_FAVORITE":
      return state.filter((id) => id !== action.payload);
    default:
      return state;
  }
};

export const UserProvider = ({ children }) => {
  const user = { id: 1, name: "Dev" };

  return (
    <UserContext.Provider value={user}>
      <FavoritesProvider>{children}</FavoritesProvider>
    </UserContext.Provider>
  );
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, dispatch] = useReducer(favoritesReducer, []);

  return (
    <FavoritesContext.Provider value={{ favorites, dispatch }}>
      {children}
    </FavoritesContext.Provider>
  );
};
