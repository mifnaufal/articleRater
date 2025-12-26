"use client";
import { useState } from "react";
import ArticleInput from "@/components/ArticleInput";
import GenerateButton from "@/components/GenerateButton";
import ScoreMeter from "@/components/ScoreMeter";
import SummaryCard from "@/components/SummaryCard";
import StrengthsList from "@/components/StrengthsList";
import ImprovementList from "@/components/ImprovementList";
import HistorySidebar from "@/components/HistorySidebar";
export default function Home() {
  const [article, setArticle] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingError, setLoadingError] = useState("");
  const handleAnalyze = async () => {
    try {
      setLoadingError("");
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ article }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setAnalysis(data);
      saveToHistory(data, article);
    } catch (err) {
      setLoadingError("Terjadi kesalahan analisis");
      throw err;
    }
  };
  const handleSelectHistory = (item) => {
    setAnalysis(item.fullAnalysis);
    setArticle(item.fullAnalysis.article);
  };
  function saveToHistory(analysis, article) {
  const stored = JSON.parse(localStorage.getItem("articleHistory") || "[]");

  const newItem = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    score: analysis.score,
    summary: analysis.summary,
    articlePreview: article.slice(0, 100),
    fullAnalysis: { ...analysis, article },
  };

  const updated = [newItem, ...stored];

  if (updated.length > 10) updated.pop();

  localStorage.setItem(
    "articleHistory",
    JSON.stringify(updated)
  );
}
  return (
    <div className="flex flex-col lg:flex-row gap-6 px-4 py-6 max-w-7xl mx-auto">
      {}
      <div className="lg:w-1/4">
        <HistorySidebar onSelect={handleSelectHistory} />
      </div>
      {}
      <div className="lg:w-3/4 space-y-8">
        {}
        <ArticleInput onChange={setArticle} />
        {}
        <div className="flex justify-center">
          <GenerateButton onClick={handleAnalyze} />
        </div>
        {}
        {loadingError && (
          <p className="text-center text-sm text-red-500">
            {loadingError}
          </p>
        )}
        {}
        {analysis && (
          <>
            <ScoreMeter score={analysis.score} />
            <SummaryCard
              summary={analysis.summary}
              article={article}
            />
            <StrengthsList strengths={analysis.strengths} />
            <ImprovementList
              improvements={analysis.improvements}
            />
          </>
        )}
      </div>
    </div>
  );
}