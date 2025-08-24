
const initialState = {
    isLoggedIn: false,
    token: null,
    user: null,
    loading: false,
    error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN_REQUEST":
      return { ...state, loading: true };
    case "LOGIN_SUCCESS":
      return { ...state, loading: false, isLoggedIn: true, token: action.payload };
    case "LOGIN_FAILURE":
      return { ...state, loading: false, error: action.payload };
    case "FETCH_USER_FAILURE":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default authReducer;
