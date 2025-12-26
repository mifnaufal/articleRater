"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function ArticleInput({ onChange }) {
  const [text, setText] = useState("");

  // Hitung karakter
  const length = text.length;

  // Update ke parent
  useEffect(() => {
    onChange(text);
  }, [text, onChange]);

  // Progress bar color
  const getColor = () => {
    if (length < 200) return "bg-red-500";
    if (length < 500) return "bg-amber-400";
    if (length < 2000) return "bg-green-500";
    if (length < 5000) return "bg-blue-500";
    return "bg-purple-500";
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative">
        <textarea
          className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          placeholder="Tempel atau ketik artikel Anda di sini... Contoh: 'AI telah mengubah...'"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {length > 0 && (
          <button
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
            onClick={() => setText("")}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="mt-2 text-sm text-gray-600">
        Karakter: {length}
      </div>

      <div className="h-2 w-full bg-gray-200 rounded-full mt-1">
        <div
          className={`${getColor()} h-2 rounded-full`}
          style={{ width: `${Math.min(length, 10000) / 10000 * 100}%` }}
        />
      </div>

      <div className="mt-1 text-xs text-gray-500">
        Minimal 200 karakter, maksimal 10.000 karakter
      </div>
    </div>
  );
}