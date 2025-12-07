import React, { useState } from "react";
import API from "../services/api";

export default function ExpenseForm({ expense = {}, onSuccess, onClose }) {
  const [title, setTitle] = useState(expense?.title || "");
  const [description, setDescription] = useState(expense?.description || "");
  const [amount, setAmount] = useState(expense?.amount || "");
  const [category, setCategory] = useState(expense?.category || "");
  const [date, setDate] = useState(expense?.date ? expense.date.slice(0, 10) : "");
  const [image, setImage] = useState(expense?.image || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = { title, description, amount, category, date, image };
      let res;

      if (expense?.id) {
        // Update existing expense
        res = await API.put(`/expenses/${expense.id}`, payload);
      } else {
        // Create new expense
        res = await API.post("/expenses", payload);
      }

      onSuccess(res.data);
      onClose();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to save expense");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 text-white rounded-lg p-6 w-96 space-y-4"
      >
        <h2 className="text-xl font-bold">
          {expense?.id ? "Edit Expense" : "Add Expense"}
        </h2>

        {error && <p className="text-red-500">{error}</p>}

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full p-2 rounded bg-gray-700"
          required
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="w-full p-2 rounded bg-gray-700"
        />
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          placeholder="Amount"
          className="w-full p-2 rounded bg-gray-700"
          required
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-2 rounded bg-gray-700"
          required
        >
          <option value="">Select Category</option>
          <option>Food</option>
          <option>Shopping</option>
          <option>Transport</option>
          <option>Rent</option>
          <option>Salary</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 rounded bg-gray-700"
          required
        />
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Image URL (optional)"
          className="w-full p-2 rounded bg-gray-700"
        />

        <div className="flex justify-between items-center">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
