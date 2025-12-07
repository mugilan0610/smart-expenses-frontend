import React, { createContext, useState, useEffect } from "react";
import API from "../services/api";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // Load logged-in user
  const loadUser = async () => {
    const token = localStorage.getItem("authToken"); // FIXED KEY

    if (!token) {
      setUser(null);
      setLoadingUser(false);
      return;
    }

    try {
      const res = await API.get("/auth/me");
      setUser(res.data);

      // store userId
      if (res.data?.id) {
        localStorage.setItem("userId", res.data.id);
      }

    } catch (err) {
      console.error("loadUser Error:", err?.response?.data || err.message);
      localStorage.removeItem("authToken");
      setUser(null);
    } finally {
      setLoadingUser(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  // Logout
  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userId");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <UserContext.Provider
      value={{ user, setUser, loadUser, logout, loadingUser }}
    >
      {children}
    </UserContext.Provider>
  );
};
