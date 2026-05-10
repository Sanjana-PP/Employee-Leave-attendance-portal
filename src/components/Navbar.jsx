import { Link } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  return (
    <div className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="font-bold text-lg">Employee Portal</h1>

      <div className="space-x-4">
        <Link to="/" className="hover:underline">
          Dashboard
        </Link>
        <Link to="/attendance" className="hover:underline">
          Attendance
        </Link>
        <Link to="/about" className="hover:underline">
          About
        </Link>

        <button
          onClick={() => setUser(null)}
          className="bg-red-500 px-3 py-1 rounded ml-4"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
