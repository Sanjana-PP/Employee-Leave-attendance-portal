// Dashboard.jsx
import { useState } from "react";
import LeaveForm from "./LeaveForm";
import LeaveRequests from "./LeaveRequests";
import { useSelector, useDispatch } from "react-redux";
import { markPresent } from "../redux/attendanceSlice";

const Dashboard = ({ user, leaves, setLeaves }) => {
  const employees = useSelector((state) => state.attendance.employees);
  const dispatch = useDispatch();

  // Calculate summary metrics
  const totalEmployees = employees.length;
  const totalLeaveRequests = leaves.length;
  const pendingLeaves = leaves.filter((l) => l.status === "Pending").length;
  const presentToday = employees.filter((e) => e.attendance === "Present").length;

  // Mark all present (manager action)
  const markAllPresent = () => {
    employees.forEach((e) => {
      if (e.attendance !== "Present") {
        dispatch(markPresent({ id: e.id }));
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Welcome Header */}
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Welcome, {user.name}!</h1>
          <p className="text-gray-500 mt-1">Role: <span className="font-semibold">{user.role}</span></p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
            <h3 className="text-gray-500 font-medium">Total Employees</h3>
            <p className="text-2xl font-bold text-gray-800">{totalEmployees}</p>
          </div>
          <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
            <h3 className="text-gray-500 font-medium">Total Leave Requests</h3>
            <p className="text-2xl font-bold text-gray-800">{totalLeaveRequests}</p>
          </div>
          <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
            <h3 className="text-gray-500 font-medium">Pending Leaves</h3>
            <p className="text-2xl font-bold text-yellow-500">{pendingLeaves}</p>
          </div>
          <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
            <h3 className="text-gray-500 font-medium">Present Today</h3>
            <p className="text-2xl font-bold text-green-600">{presentToday}</p>
          </div>
        </div>

        {/* Manager Mark All Present */}
        {user.role === "manager" && (
          <div className="flex justify-end">
            <button
              onClick={markAllPresent}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Mark All Present
            </button>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Leave Form for Employees */}
          {user.role === "employee" && <LeaveForm user={user} setLeaves={setLeaves} />}

          {/* Leave Requests */}
          <LeaveRequests user={user} leaves={leaves} setLeaves={setLeaves} />
        </div>

        {/* Attendance Overview */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Attendance Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {employees.map((e) => (
              <div
                key={e.id}
                className="border border-gray-200 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow"
              >
                <p className="font-semibold text-gray-800">{e.name}</p>
                <span
                  className={`font-semibold ${
                    e.attendance === "Present" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {e.attendance || "Not marked"}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
