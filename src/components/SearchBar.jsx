import React from "react";
import { FiSearch } from "react-icons/fi";

export default function SearchBar({ q, setQ, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-3 items-center w-full">
      <div className="flex items-center bg-white/5 rounded-lg px-3 py-2 flex-1">
        <FiSearch className="text-slate-300 mr-2" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by title or description..."
          className="bg-transparent outline-none text-slate-100 w-full"
        />
      </div>

      <select
        onChange={(e) => onFilterChange("category", e.target.value)}
        className="bg-white/5 text-slate-200 px-3 py-2 rounded-lg"
      >
        <option value="">All categories</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Rent">Rent</option>
        <option value="Salary">Salary</option>
      </select>

      <select
        onChange={(e) => onFilterChange("sort", e.target.value)}
        className="bg-white/5 text-slate-200 px-3 py-2 rounded-lg"
      >
        <option value="date_desc">Newest</option>
        <option value="date_asc">Oldest</option>
        <option value="amount_desc">Amount High→Low</option>
        <option value="amount_asc">Amount Low→High</option>
      </select>
    </div>
  );
}
