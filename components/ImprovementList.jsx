"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";

export default function ImprovementList({ improvements }) {
  const [selected, setSelected] = useState(null);

  const getPriority = (idx) => {
    if (idx === 0) return "High";
    if (idx === 1) return "Medium";
    return "Low";
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl mx-auto">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        Area Perbaikan
      </h2>

      <ul className="space-y-3 text-sm text-gray-700">
        {improvements.map((item, idx) => (
          <li key={idx} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-xs text-gray-500">
                  Prioritas: {getPriority(idx)}
                </p>
              </div>
            </div>
            <button
              className="text-blue-500 text-xs underline"
              onClick={() => setSelected(item)}
            >
              Lihat Detail
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-xl w-full">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {selected.title}
            </h3>

            <p className="text-sm text-gray-700 mb-2">
              <strong>Deskripsi:</strong> {selected.description}
            </p>

            <p className="text-sm text-gray-700 mb-2">
              <strong>Contoh:</strong> {selected.example}
            </p>

            <p className="text-sm text-gray-700 mb-4">
              <strong>Saran Perbaikan:</strong> {selected.suggestion}
            </p>

            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm"
              onClick={() => setSelected(null)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}