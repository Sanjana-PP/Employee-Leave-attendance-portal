// LeaveRequests.jsx
import { useState } from "react";

const LeaveRequests = ({ user, leaves, setLeaves }) => {
  const [filter, setFilter] = useState("All");

  const approveLeave = (id) => {
    setLeaves((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "Approved" } : l))
    );
  };

  const filteredLeaves =
    filter === "All" ? leaves : leaves.filter((l) => l.status === filter);

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Leave Requests</h2>
        {/* Filter */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-1"
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {filteredLeaves.length === 0 && (
        <p className="text-gray-500 text-center">No leave requests</p>
      )}

      {filteredLeaves.map((leave) => (
        <div
          key={leave.id}
          className="border border-gray-200 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow"
        >
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{leave.name}</h3>
            <p className="text-gray-500 text-sm">{leave.reason}</p>
            {leave.fromDate && leave.toDate && (
              <p className="text-gray-500 text-sm">
                From: {leave.fromDate} To: {leave.toDate}
              </p>
            )}
            <span
              className={`mt-1 inline-block px-2 py-1 rounded-full text-sm font-semibold ${
                leave.status === "Approved"
                  ? "bg-green-100 text-green-600"
                  : leave.status === "Pending"
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {leave.status}
            </span>
          </div>

          {/* Approve button for managers */}
          {user.role === "manager" && leave.status === "Pending" && (
            <button
              onClick={() => approveLeave(leave.id)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Approve
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default LeaveRequests;
