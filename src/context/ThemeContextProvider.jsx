// src/context/ThemeContextProvider.jsx
import React, { createContext, useReducer, useContext } from "react";

const ThemeContext = createContext();

const initialState = { dark: false };

const themeReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE":
      return { ...state, dark: !state.dark };
    default:
      return state;
  }
};

export const ThemeContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, initialState);
  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to access theme
export const useTheme = () => useContext(ThemeContext);
