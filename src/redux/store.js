import { configureStore } from "@reduxjs/toolkit";
import attendanceReducer from "./attendanceSlice"; // or leaveSlice if you renamed

const store = configureStore({
  reducer: {
    attendance: attendanceReducer,
    // add more slices here if needed
  },
});

export default store;
