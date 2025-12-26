"use client";

import { useEffect, useState } from "react";

export default function HistorySidebar({ onSelect }) {
  const [history, setHistory] = useState([]);

  // Load history dari localStorage
  useEffect(() => {
    const data = localStorage.getItem("articleHistory");
    if (data) {
      setHistory(JSON.parse(data));
    }
  }, []);

  // Hapus semua history
  const clearHistory = () => {
    localStorage.removeItem("articleHistory");
    setHistory([]);
  };

  return (
    <aside className="w-full max-w-xs bg-white shadow-lg p-4 overflow-y-auto">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-gray-800">Riwayat Analisis</h3>
        <button
          className="text-xs text-red-500"
          onClick={clearHistory}
        >
          Hapus
        </button>
      </div>

      {history.length === 0 ? (
        <p className="text-sm text-gray-500">Belum ada riwayat.</p>
      ) : (
        <ul className="space-y-2 text-sm">
          {history.map((item) => (
            <li
              key={item.id}
              className="cursor-pointer hover:bg-gray-100 p-2 rounded"
              onClick={() => onSelect(item)}
            >
              <p className="font-medium text-gray-700">
                {item.articlePreview}...
              </p>
              <p className="text-xs text-gray-500">
                Skor: {item.score} —{" "}
                {new Date(item.timestamp).toLocaleString("id-ID")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}