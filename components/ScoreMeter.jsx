"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

export default function ScoreMeter({ score }) {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      strokeDashoffset: 283 - (283 * score) / 10,
      transition: { duration: 1.2, ease: "easeOut" },
    });
  }, [score, controls]);

  const circumference = 2 * Math.PI * 45;

  const getLabel = (value) => {
    if (value <= 4) return "Poor";
    if (value <= 6) return "Fair";
    if (value <= 8) return "Good";
    return "Excellent";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full rotate-[-90deg]">
          <circle
            cx="60"
            cy="60"
            r="45"
            stroke="#E5E7EB"
            strokeWidth="10"
            fill="none"
          />
          <motion.circle
            cx="60"
            cy="60"
            r="45"
            stroke="#3B82F6"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={283}
            animate={controls}
          />
        </svg>
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-xl font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.span
            initial={{ count: 0 }}
            animate={{ count: score }}
            transition={{ duration: 1.2 }}
          >
            {Math.round(score * 10) / 10}
          </motion.span>
          <span className="text-xs text-gray-600">{getLabel(score)}</span>
        </motion.div>
      </div>

      <div className="text-sm text-gray-700 text-center max-w-xs">
        Rincian penilaian:
      </div>

      <ul className="text-xs text-gray-600">
        <li>• Kualitas Konten: 30%</li>
        <li>• Struktur & Alur: 25%</li>
        <li>• Kejelasan Pesan: 20%</li>
        <li>• Originalitas: 15%</li>
        <li>• Engagement: 10%</li>
      </ul>
    </div>
  );
}