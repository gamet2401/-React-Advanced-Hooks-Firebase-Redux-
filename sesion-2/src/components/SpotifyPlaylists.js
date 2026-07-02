import React from "react";
import useFetchData from "../hooks/useFetchData";

const SpotifyPlaylists = () => {
  const { data, loading, error } = useFetchData("https://jsonplaceholder.typicode.com/posts");

  if (loading) return <p>Loading playlists...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Spotify Playlists</h2>
      <ul>
        {data.slice(0, 5).map((playlist) => (
          <li key={playlist.id}>{playlist.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default SpotifyPlaylists;
