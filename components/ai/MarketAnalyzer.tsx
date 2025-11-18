"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2, Link as LinkIcon, AlertTriangle } from "lucide-react";
import { analyzeMarket, MarketData } from "@/lib/ai/analyzer";
import { useAIModel } from "@/hooks/useAIModel";
import { getModelById } from "@/lib/ai/models";
import { ModelSelector } from "./ModelSelector";
import { AnalysisDisplay } from "./AnalysisDisplay";
import type { DisputeAnalysis } from "@/lib/ai/analyzer";

export function MarketAnalyzer() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<DisputeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { selectedModel } = useAIModel();

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError("Please enter a Polymarket URL");
      return;
    }

    if (!selectedModel) {
      setError("Please select an AI model");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);

    try {
      // For MVP, create basic market data from URL
      // In production, fetch actual market data
      const marketData: MarketData = {
        url,
        title: "Market Analysis",
        description: "Analyzing market from provided URL",
      };

      const model = getModelById(selectedModel);
      if (!model) {
        setError("Invalid AI model selected");
        return;
      }

      const result = await analyzeMarket(marketData, model);
      setAnalysis(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to analyze market"
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const isValidUrl = (str: string) => {
    try {
      const urlObj = new URL(str);
      return urlObj.hostname.includes("polymarket.com");
    } catch {
      return false;
    }
  };

  return (
    <div className="space-y-8">
      <Card className="p-8 bg-gradient-to-br from-[#2F1942] via-[#5F2F7B] to-[#8C4E82] border-[#B46B83]/30 shadow-xl">
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">
                AI Market Analysis
              </h3>
              <p className="text-sm text-gray-300">
                Analyze Polymarket predictions for potential disputes
              </p>
            </div>
            <ModelSelector />
          </div>

          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-200">
              Polymarket URL
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#B46B83]" />
                <Input
                  type="url"
                  placeholder="https://polymarket.com/event/..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-12 pr-4 py-6 bg-[#2F1942]/60 border-[#B46B83]/40 text-white placeholder:text-gray-500 focus:border-[#B46B83] focus:ring-2 focus:ring-[#B46B83]/30 rounded-xl text-base"
                  disabled={isAnalyzing}
                />
              </div>
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !isValidUrl(url)}
                className="bg-gradient-to-r from-[#B46B83] to-[#8C4E82] hover:from-[#8C4E82] hover:to-[#5F2F7B] px-8 py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Market"
                )}
              </Button>
            </div>
            {url && !isValidUrl(url) && (
              <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-red-400 flex-shrink-0" />
                <p className="text-sm text-red-400">
                  Please enter a valid Polymarket URL
                </p>
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}
        </div>
      </Card>

      {analysis && <AnalysisDisplay analysis={analysis} />}
    </div>
  );
}
