"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Loader2,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const statusConfig = {
  idle: {
    text: "Analisis Artikel dengan AI",
    icon: <Sparkles className="w-5 h-5" />,
  },
  loading: {
    text: "Menganalisis...",
    icon: <Loader2 className="w-5 h-5 animate-spin" />,
  },
  success: {
    text: "Analisis Selesai!",
    icon: <CheckCircle className="w-5 h-5" />,
  },
  error: {
    text: "Terjadi Error",
    icon: <AlertCircle className="w-5 h-5" />,
  }
};

export default function GenerateButton({ onClick }) {
  const [status, setStatus] = useState("idle");

  const handleClick = async () => {
    setStatus("loading");
    try {
      await onClick(); // panggil fungsi parent
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const { text, icon } = statusConfig[status];

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      disabled={status === "loading"}
      className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {icon}
      {text}
    </motion.button>
  );
}
