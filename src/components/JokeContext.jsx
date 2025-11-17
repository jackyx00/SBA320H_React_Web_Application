import { createContext, useReducer } from 'react'
import { initialState, jokeReducer } from './JokeReducer';

const JokeContext = createContext();

function JokeProvider() {
    const [state, dispatch] = useReducer(jokeReducer, initialState)
}

  // fetch once
//   useEffect(() => {
//     fetchJoke();
//   }, []);