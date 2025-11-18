"use client";

import { MarketAnalyzer } from "@/components/ai/MarketAnalyzer";

export default function Home() {
  return (
    <div className="py-12 px-6 space-y-12 max-w-6xl mx-auto">
      <div className="space-y-4 text-center">
        <h1 className="text-5xl font-bold">
          Welcome to <span className="gradient-text">Adjudica</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Your AI-powered dispute assistant for prediction markets. Analyze Polymarket predictions and identify potential resolution disputes before they happen.
        </p>
      </div>

      <MarketAnalyzer />
    </div>
  );
}
