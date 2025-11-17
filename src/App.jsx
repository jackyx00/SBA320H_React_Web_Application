import { useState, useEffect, createContext } from "react";
// import "./App.css";

const JokeContext = createContext();

function App() {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://api.chucknorris.io/jokes/random");
      const data = await res.json();
      console.log(data);
      setJoke(data.value);
    } catch (error) {
      console.error("Error fetching joke:", error);
      setJoke("Failed to fetch a joke. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // fetch once
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <>
      <h1>Chuck Norris Jokes</h1>

      {/* To load joke with button */}
      <button onClick={fetchJoke}>
      </button>

      <p>{joke}</p>
    </>
  );
}

export default App;
