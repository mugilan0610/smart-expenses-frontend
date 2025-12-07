import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { FaHome, FaChartBar, FaCog } from "react-icons/fa";

export default function Sidebar() {
  const { user, logout } = useContext(UserContext);
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-gray-900 text-white h-screen p-4 sticky top-0">
      <h2 className="text-2xl font-bold mb-6">Smart Expense Tracker</h2>

      <nav className="flex flex-col gap-2">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-800 ${
              location.pathname === link.path ? "bg-gray-800" : ""
            }`}
          >
            {link.icon} {link.name}
          </Link>
        ))}
      </nav>

      {user && (
        <div className="mt-auto">
          <div className="text-sm mb-2">
            <p className="font-semibold">{user.name}</p>
            <p className="text-xs text-slate-400">{user.email}</p>
          </div>
          <button
            onClick={logout}
            className="w-full px-3 py-2 bg-red-600 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      )}
    </aside>
  );
}
