"use client";

import { useState } from "react";
import { ClipboardCopy, CheckCircle2 } from "lucide-react";

export default function SummaryCard({ summary, article }) {
  const [copied, setCopied] = useState(false);

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  // Statistik
  const charCount = article?.length || 0;
  const sentenceCount = summary ? summary.split(/[.?!]/).filter(Boolean).length : 0;
  const readTime = Math.ceil(charCount / 1000 * 0.5); // ~0.5 menit per 1000 karakter

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl mx-auto">
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-semibold text-gray-800">Ringkasan Artikel</h2>
        <button
          className="text-gray-600 hover:text-gray-800"
          onClick={copyText}
        >
          {copied ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : (
            <ClipboardCopy className="w-5 h-5" />
          )}
        </button>
      </div>

      <p className="mt-4 text-gray-700 text-sm whitespace-pre-line">
        {summary}
      </p>

      <div className="mt-4 text-xs text-gray-500 space-y-1">
        <div>Karakter: {charCount}</div>
        <div>Kalimat: {sentenceCount}</div>
        <div>Waktu baca: ±{readTime} menit</div>
      </div>
    </div>
  );
}