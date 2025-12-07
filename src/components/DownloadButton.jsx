import React from "react";
import { saveAs } from "file-saver";
import Papa from "papaparse";

export default function DownloadButton({ data, filename = "expenses.csv" }) {
  const handle = () => {
    const csv = Papa.unparse(data || []);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, filename);
  };
  return <button onClick={handle} className="btn-glow">Download CSV</button>;
}
