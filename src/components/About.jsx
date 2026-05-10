// About.jsx
import { FaUsers, FaClipboardList, FaCheckCircle } from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-3xl bg-white shadow-xl rounded-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
          About Employee Portal
        </h1>
        <p className="text-gray-600 text-center mb-8">
          This portal allows employees to apply for leave and managers to review, approve, or reject requests efficiently. Attendance tracking is also integrated to streamline employee management.
        </p>

        {/* Features Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col items-center text-center p-4 border rounded-lg hover:shadow-lg transition-shadow">
            <FaUsers className="text-blue-600 text-4xl mb-3" />
            <h3 className="font-semibold text-lg mb-1">Employee Management</h3>
            <p className="text-gray-500 text-sm">
              Easily track attendance, leave balance, and employee details.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-4 border rounded-lg hover:shadow-lg transition-shadow">
            <FaClipboardList className="text-green-600 text-4xl mb-3" />
            <h3 className="font-semibold text-lg mb-1">Leave Requests</h3>
            <p className="text-gray-500 text-sm">
              Employees can submit leave requests, and managers can approve or reject them.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-4 border rounded-lg hover:shadow-lg transition-shadow">
            <FaCheckCircle className="text-purple-600 text-4xl mb-3" />
            <h3 className="font-semibold text-lg mb-1">Attendance Tracking</h3>
            <p className="text-gray-500 text-sm">
              Keep track of daily attendance and maintain accurate records.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
