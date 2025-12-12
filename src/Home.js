import Feed from "./Feed";
import { useStoreState } from "easy-peasy";

const Home = () => {
  const posts = useStoreState((state) => state.posts);
  const searchResults = useStoreState((state) => state.searchResults);
  return (
    <main className="Home">
      {posts.length ? (
        <Feed posts={searchResults} />
      ) : (
        <p style={{ marginTop: "2rem" }}>No posts to display.</p>
      )}
    </main>
  );
};

export default Home;
