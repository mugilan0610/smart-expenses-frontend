import React, { useState, useContext } from "react";
import { login } from "../services/api";   // FIXED
import { UserContext } from "../context/UserContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser, loadUser } = useContext(UserContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Call login API
      const res = await login({ email, password });

      // Save user details (comes from backend)
      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("userId", res.data.user.id);
      }

      // Load user into context
      await loadUser();

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

      {error && <p className="text-red-400 mb-2 text-center">{error}</p>}

      <form onSubmit={submit} className="space-y-4">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-3 rounded bg-white/20 focus:bg-white/30 transition outline-none"
        />

        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          className="w-full p-3 rounded bg-white/20 focus:bg-white/30 transition outline-none"
        />

        <button
          type="submit"
          className="w-full py-3 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg hover:shadow-indigo-400 transition"
        >
          Login
        </button>
      </form>

      <p className="mt-4 text-sm text-center">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-indigo-300 hover:underline">
          Signup
        </Link>
      </p>
    </div>
  );
}
