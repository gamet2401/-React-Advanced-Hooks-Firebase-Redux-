import React, { useContext, useMemo } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const Playlist = () => {
  const { favorites } = useContext(FavoritesContext);

  // Memoize value so component re-renders only when favorites change
  const favoriteCount = useMemo(() => favorites.length, [favorites]);

  return <h3>Playlist (Favorite Restaurants Count): {favoriteCount}</h3>;
};

export default Playlist;
