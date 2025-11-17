import { useJoke } from "./JokeContext";

export default function Joke() {
  // useContext
  const { state, fetchJoke } = useJoke();
  const { joke, loading, error } = state;

  return (
    <div className="container">
      <h1>Chuck Norris Jokes</h1>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && <p className="joke-text">{joke}</p>}

      <button onClick={fetchJoke}>
        {loading ? "Loading..." : "Get Another Joke"}
      </button>
    </div>
  );
}
