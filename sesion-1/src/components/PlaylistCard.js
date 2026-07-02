function PlaylistCard(props) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h2>{props.songName}</h2>
      <p>{props.artist}</p>
    </div>
  );
}

export default PlaylistCard;