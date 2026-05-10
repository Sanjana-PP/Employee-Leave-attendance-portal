// LeaveForm.jsx
import { useState } from "react";

const LeaveForm = ({ user, setLeaves }) => {
  const [reason, setReason] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const submitLeave = (e) => {
    e.preventDefault();

    setLeaves((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: user.name,
        reason,
        fromDate,
        toDate,
        status: "Pending",
      },
    ]);

    setReason("");
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Apply for Leave
      </h2>

      <form onSubmit={submitLeave} className="space-y-4">
        {/* Reason Input */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Reason
          </label>
          <input
            type="text"
            placeholder="Enter reason for leave"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* From Date */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            From
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* To Date */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            To
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Submit Leave
        </button>
      </form>
    </div>
  );
};

export default LeaveForm;
