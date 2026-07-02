import PlaylistCard from "./components/PlaylistCard";
import LikeCounter from "./components/LikeCounter";
import Feed from "./components/Feed";
import FlipkartProductList from "./components/FlipkartProductList";
import UserContext from "./context/UserContext";

function App() {
  const user = {
    name: "Dev",
    age: 20,
  };

  return (
    <div>

      <h1>Task 1</h1>

      <PlaylistCard
        songName="Kesariya"
        artist="Arijit Singh"
      />

      <PlaylistCard
        songName="Perfect"
        artist="Ed Sheeran"
      />

      <PlaylistCard
        songName="Believer"
        artist="Imagine Dragons"
      />

      <hr />

      <h1>Task 2</h1>

      <LikeCounter />

      <hr />

      <h1>Task 3</h1>

      <UserContext.Provider value={user}>
        <Feed />
      </UserContext.Provider>

      <hr />

      <h1>Task 4</h1>

      <FlipkartProductList />

    </div>
  );
}

export default App;