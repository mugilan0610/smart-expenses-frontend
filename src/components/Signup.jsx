import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Signup(){
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await API.post("/auth/signup", { name, email, password });
      setMsg("Signup success. Please login.");
      setTimeout(()=>navigate("/login"), 1200);
    } catch (err) {
      setMsg(err.response?.data?.message || err.message || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white/5 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Sign up</h2>
      {msg && <div className="text-amber-200 mb-2">{msg}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full name" className="w-full p-2 rounded bg-white/5" />
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 rounded bg-white/5" />
        <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-2 rounded bg-white/5" />
        <button type="submit" className="btn-glow w-full">Create account</button>
      </form>
    </div>
  );
}
