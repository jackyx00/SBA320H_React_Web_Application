const initialState = {
  joke: "",
  loading: false,
  error: null,
};

// useReducer to replace fetchJoke
function jokeReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };

    case "FETCH_SUCCESS":
      return { ...state, loading: false, joke: action.payload };

    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

export { initialState, jokeReducer }
