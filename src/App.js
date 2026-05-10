import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import MarkAttendance from "./components/MarkAttendance";
import About from "./components/About";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);
  const [leaves, setLeaves] = useState([]);

  if (!user) return <Login setUser={setUser} />;

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              user={user}
              leaves={leaves}
              setLeaves={setLeaves}
            />
          }
        />

        {/* ✅ USE MarkAttendance */}
        <Route
          path="/attendance"
          element={<MarkAttendance user={user} />}
        />

        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
