// MarkAttendance.jsx
import { useDispatch, useSelector } from "react-redux";
import { markPresent } from "../redux/attendanceSlice";

const MarkAttendance = ({ user }) => {
  const dispatch = useDispatch();
  const employees = useSelector((state) => state.attendance.employees);

  const handleMark = (id) => {
    dispatch(markPresent({ id }));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Attendance Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Mark yourself or employees as present for today
          </p>
        </div>

        {/* Employees Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {employees.map((employee) => (
            <div
              key={employee.id}
              className="bg-white shadow-md rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {employee.name}
                </h2>
                <p className="text-gray-500 mt-1">
                  Attendance Status:{" "}
                  <span
                    className={
                      employee.attendance === "Present"
                        ? "text-green-600 font-semibold"
                        : "text-red-500 font-semibold"
                    }
                  >
                    {employee.attendance || "Not marked"}
                  </span>
                </p>
                <p className="text-gray-500 mt-1">
                  Leave Balance: {employee.leaveBalance} days
                </p>
              </div>

              {/* Mark Present Button */}
              <button
                onClick={() => handleMark(employee.id)}
                className={`mt-4 w-full py-2 rounded-lg font-semibold transition-colors ${
                  employee.attendance === "Present"
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 text-white"
                }`}
                disabled={employee.attendance === "Present"}
              >
                {employee.attendance === "Present" ? "Marked Present" : "Mark Present"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarkAttendance;
