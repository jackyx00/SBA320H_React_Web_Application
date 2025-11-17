import { useState, useEffect } from "react";
import { JokeProvider } from "./components/JokeContext";
import Joke from "./components/Joke";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <JokeProvider>
      <div className="app-container">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
        <Joke />
      </div>
    </JokeProvider>
  );
}

export default App;
