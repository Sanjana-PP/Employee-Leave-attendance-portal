// redux/attendanceSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  employees: [
    { id: 1, name: "John Doe", leaveBalance: 10, attendance: null },
    { id: 2, name: "Jane Smith", leaveBalance: 10, attendance: null },
  ],
  leaveRequests: [],
};

const attendanceSlice = createSlice({
  name: "attendance",
  initialState,
  reducers: {
    // Generic attendance marking
    markAttendance: (state, action) => {
      const { id, status } = action.payload;
      const employee = state.employees.find((e) => e.id === id);
      if (employee) employee.attendance = status;
    },

    // Alias for marking present (shortcut)
    markPresent: (state, action) => {
      const { id } = action.payload;
      const employee = state.employees.find((e) => e.id === id);
      if (employee) employee.attendance = "Present";
    },

    // Apply for leave
    applyLeave: (state, action) => {
      const newLeave = {
        id: Date.now(),
        ...action.payload,
        status: "Pending",
      };
      state.leaveRequests.push(newLeave);
    },

    // Update leave status (Approved/Rejected)
    updateLeaveStatus: (state, action) => {
      const { id, status } = action.payload;
      const leave = state.leaveRequests.find((l) => l.id === id);
      if (leave) {
        leave.status = status;

        // Deduct leave balance if approved
        if (status === "Approved") {
          const employee = state.employees.find((e) => e.name === leave.name);
          if (employee) {
            const days =
              (new Date(leave.toDate) - new Date(leave.fromDate)) /
                (1000 * 60 * 60 * 24) +
              1;
            employee.leaveBalance -= days;
          }
        }
      }
    },
  },
});

// Export actions
export const { markAttendance, markPresent, applyLeave, updateLeaveStatus } =
  attendanceSlice.actions;

// Export reducer
export default attendanceSlice.reducer;
