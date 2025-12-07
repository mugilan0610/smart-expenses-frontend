import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { FaMoon, FaSun, FaBars, FaHome, FaChartBar, FaCog } from "react-icons/fa";

export default function Navbar({ darkMode, setDarkMode }) {
  const { user, logout } = useContext(UserContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <header className="bg-slate-900/70 backdrop-blur sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-md hover:bg-white/10"
            >
              <FaBars />
            </button>
            <Link to="/" className="text-2xl font-extrabold tracking-tight">
              Smart Expense Tracker
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-md hover:bg-white/10"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold text-slate-200">{user.name}</p>
                  <p className="text-xs text-slate-400">{user.email}</p>
                </div>
                <button
                  onClick={logout}
                  className="px-3 py-1 rounded-md bg-red-600 text-white hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-3 py-1 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setSidebarOpen(false)}>
          <div
            className="fixed left-0 top-0 w-64 h-full bg-gray-800 text-white p-4 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Menu</h2>
            <Link to="/" className="flex items-center gap-2 px-2 py-2 rounded hover:bg-gray-700">
              <FaHome /> Dashboard
            </Link>
            <Link to="/reports" className="flex items-center gap-2 px-2 py-2 rounded hover:bg-gray-700">
              <FaChartBar /> Reports
            </Link>
            <Link to="/settings" className="flex items-center gap-2 px-2 py-2 rounded hover:bg-gray-700">
              <FaCog /> Settings
            </Link>
            {user && (
              <button
                onClick={logout}
                className="mt-auto px-3 py-2 bg-red-600 rounded hover:bg-red-700"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
