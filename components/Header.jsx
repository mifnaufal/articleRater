"use client";

import { Brain } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full py-6">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-3">
          <Brain className="w-8 h-8 text-blue-500" />
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
            Article Rater AI
          </h1>
        </div>
        <p className="mt-2 text-sm text-gray-700">
          Analisis artikel Anda dengan kecerdasan buatan
        </p>
      </div>
    </header>
  );
}