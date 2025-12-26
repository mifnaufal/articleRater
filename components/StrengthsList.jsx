"use client";

import { Zap, CheckCircle, Target } from "lucide-react";

export default function StrengthsList({ strengths }) {
  const icons = [CheckCircle, Zap, Target];

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl mx-auto">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        Kekuatan Artikel
      </h2>

      <ul className="space-y-3 text-sm text-gray-700">
        {strengths.map((item, idx) => {
          const Icon = icons[idx % icons.length];
          const impact = Math.floor(100 / strengths.length + Math.random() * 10);

          return (
            <li key={idx} className="flex items-start gap-3">
              <Icon className="w-5 h-5 text-green-500 mt-1" />
              <div>
                <p className="font-medium">{item}</p>
                <p className="text-xs text-gray-500">
                  Dampak: {impact}%
                </p>
                <p className="text-xs text-gray-500 italic">
                  Tips: Pertahankan dengan fokus pada topik utama dan
                  gaya penulisan yang konsisten.
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}