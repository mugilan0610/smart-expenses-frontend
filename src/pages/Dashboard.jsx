import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";
import API from "../services/api";
import SearchBar from "../components/SearchBar";
import ExpenseCard from "../components/ExpenseCard";
import { MonthlyBar, CategoryPie, TrendLine } from "../components/Charts";
import DownloadButton from "../components/DownloadButton";
import OnboardingCarousel from "../components/OnboardingCarousel";
import ExpenseForm from "../components/ExpenseForm";

export default function Dashboard() {
  const { user, loadingUser, logout } = useContext(UserContext);
  const [expenses, setExpenses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState({ category: "", sort: "date_desc" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState({}); // <-- default empty object

  // Load user expenses
  const loadExpenses = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await API.get(`/expenses/${user.id}`);
      setExpenses(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!loadingUser) loadExpenses();
  }, [user, loadingUser]);

  // Filter & search
  useEffect(() => {
    let list = [...expenses];
    if (q)
      list = list.filter(
        (e) =>
          (e.title || "").toLowerCase().includes(q.toLowerCase()) ||
          (e.description || "").toLowerCase().includes(q.toLowerCase())
      );
    if (filters.category) list = list.filter((e) => e.category === filters.category);

    switch (filters.sort) {
      case "amount_asc":
        list.sort((a, b) => a.amount - b.amount);
        break;
      case "amount_desc":
        list.sort((a, b) => b.amount - a.amount);
        break;
      case "date_asc":
        list.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case "date_desc":
      default:
        list.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    setFiltered(list);
  }, [q, filters, expenses]);

  // Chart data
  const categoryStats = Object.values(
    expenses.reduce((acc, e) => {
      acc[e.category] = acc[e.category] || { category: e.category, total: 0 };
      acc[e.category].total += Number(e.amount || 0);
      return acc;
    }, {})
  );

  const monthly = Object.values(
    expenses.reduce((acc, e) => {
      const d = new Date(e.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      acc[key] = acc[key] || { month: key, total: 0 };
      acc[key].total += Number(e.amount || 0);
      return acc;
    }, {})
  ).sort((a, b) => a.month.localeCompare(b.month));

  const trend = monthly.map((m) => ({ label: m.month, value: m.total }));

  // Add/Edit/Delete handlers
  const handleAdd = () => {
    setEditingExpense({}); // <-- always pass empty object
    setShowForm(true);
  };
  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };
  const handleDelete = async (expense) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await API.delete(`/expenses/${expense.id}`);
      loadExpenses();
    } catch (err) {
      console.error(err);
      alert("Failed to delete expense");
    }
  };
  const handleFormSuccess = () => {
    setShowForm(false);
    loadExpenses();
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-extrabold">Smart Expense Tracker</h1>
            <div className="header-sub mt-1 text-gray-600 dark:text-gray-300">
              A personal budgeting app for tracking expenses, income, and saving patterns visually.
            </div>
            {user && (
              <div className="mt-2 flex flex-col md:flex-row md:items-center gap-2">
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm">{user.email}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={logout}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Logout
                  </button>
                  <button
                    onClick={handleAdd}
                    className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    + Add Expense
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3 mt-2 md:mt-0">
            <DownloadButton
              data={filtered}
              filename={`expenses-${new Date().toISOString().slice(0, 10)}.csv`}
            />
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-1 bg-gray-300 dark:bg-gray-700 rounded hover:bg-gray-400 dark:hover:bg-gray-600"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>

        {/* Carousel */}
        <OnboardingCarousel />

        {/* Search & Filters */}
        <div className="mt-6">
          <SearchBar
            q={q}
            setQ={setQ}
            onFilterChange={(k, v) => setFilters((prev) => ({ ...prev, [k]: v }))}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
          <MonthlyBar data={monthly} />
          <CategoryPie data={categoryStats} />
          <TrendLine data={trend} />
        </div>

        {/* Expenses List */}
        <h2 className="text-2xl font-semibold mt-6">Expenses</h2>
        {loading ? (
          <p className="mt-2">Loading...</p>
        ) : error ? (
          <p className="mt-2 text-red-500">{error}</p>
        ) : filtered.length === 0 ? (
          <p className="mt-2">No expenses found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {filtered.map((e) => (
              <ExpenseCard
                key={e.id}
                expense={e}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Expense Form Modal */}
        {showForm && (
          <ExpenseForm
            expense={editingExpense}
            onClose={() => setShowForm(false)}
            onSuccess={handleFormSuccess}
          />
        )}
      </div>
    </div>
  );
}
