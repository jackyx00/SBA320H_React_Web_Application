import { createContext, useReducer, useContext, useEffect } from "react";
import { initialState, jokeReducer } from "./JokeReducer";

const JokeContext = createContext();

function JokeProvider({ children }) {
  const [state, dispatch] = useReducer(jokeReducer, initialState);

  // fetch from Chuck Norris Jokes API, replacing the need of useState for API fetch
  const fetchJoke = async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const res = await fetch("https://api.chucknorris.io/jokes/random");
      const data = await res.json();
      dispatch({ type: "FETCH_SUCCESS", payload: data.value });
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: "Failed to fetch a joke. Please try again.",
      });
    }
  };

  // fetch once when mounted
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <JokeContext.Provider value={{ state, fetchJoke }}>
      {children}
    </JokeContext.Provider>
  );
}

// Create a custom hook for useContext
const useJoke = () => {
  const context = useContext(JokeContext);
  if (context === undefined) {
    throw new Error("useJoke must be used within a JokeProvider");
  }
  return context;
};

export { JokeProvider, useJoke };
