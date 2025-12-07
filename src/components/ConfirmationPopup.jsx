import React from "react";

export default function ConfirmationPopup({ open, onClose, onConfirm, title="Confirm", message="Are you sure?" }) {
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-slate-900 p-6 rounded-lg max-w-sm w-full">
        <h4 className="font-semibold mb-2">{title}</h4>
        <p className="text-sm text-slate-300 mb-4">{message}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 rounded bg-white/5">Cancel</button>
          <button onClick={onConfirm} className="px-3 py-1 rounded bg-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
}
