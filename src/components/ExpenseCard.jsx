import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUtensils,
  FaShoppingCart,
  FaCar,
  FaHome,
  FaMoneyBill,
} from "react-icons/fa";

const categoryIcons = {
  Food: <FaUtensils className="text-green-500" />,
  Shopping: <FaShoppingCart className="text-pink-500" />,
  Transport: <FaCar className="text-blue-500" />,
  Rent: <FaHome className="text-purple-500" />,
  Salary: <FaMoneyBill className="text-yellow-500" />,
};

export default function ExpenseCard({ expense, onEdit, onDelete }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective">
      <motion.div
        onClick={() => setFlipped(!flipped)}
        className="w-72 h-44 cursor-pointer relative"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div className="absolute w-72 h-44 bg-white/5 rounded-xl shadow-lg overflow-hidden backface-hidden p-3">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold">{expense.title}</h3>
            <div className="flex items-center gap-1 text-sm bg-white/10 px-2 py-1 rounded">
              {categoryIcons[expense.category] || null}
              <span>{expense.category}</span>
            </div>
          </div>
          <p className="mt-2 text-xl font-bold">₹{expense.amount}</p>
          <p className="text-xs text-slate-400 mt-2">
            Date: {new Date(expense.date).toLocaleDateString()}
          </p>
          <img
            src={expense.image || "/assets/default.jpg"}
            alt=""
            className="mt-2 w-full h-20 object-cover rounded"
          />
        </div>

        {/* Back */}
        <div
          className="absolute w-72 h-44 bg-white/10 rounded-xl shadow-lg p-3 backface-hidden"
          style={{ transform: "rotateY(180deg)" }}
        >
          <h4 className="font-semibold">Details</h4>
          <p className="text-sm mt-2">{expense.description || "No description"}</p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(expense);
              }}
              className="btn-glow text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(expense);
              }}
              className="bg-red-600 px-3 py-1 rounded text-sm hover:bg-red-700 text-white"
            >
              Delete
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
