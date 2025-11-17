import { useState } from "react";
import { JokeProvider, useJoke } from "./components/JokeContext";
import Joke from "./components/Joke"
// import "./App.css";

function App() {

  return (
    <JokeProvider>
      <Joke />
    </JokeProvider>
  );
}

export default App;
