"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, AlertTriangle, ExternalLink } from "lucide-react";
import type { DisputeAnalysis } from "@/lib/ai/analyzer";

interface AnalysisDisplayProps {
  analysis: DisputeAnalysis;
}

export function AnalysisDisplay({ analysis }: AnalysisDisplayProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 70) return "text-green-400";
    if (confidence >= 40) return "text-yellow-400";
    return "text-red-400";
  };

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 70) return "High Confidence";
    if (confidence >= 40) return "Medium Confidence";
    return "Low Confidence";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-8 bg-gradient-to-br from-[#2F1942] to-[#5F2F7B] border-[#B46B83]/30 shadow-lg">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1 space-y-3">
              <h3 className="text-2xl font-bold text-white">
                {analysis.marketData.title}
              </h3>
              <a
                href={analysis.marketData.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#B46B83] hover:text-white transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                View on Polymarket
              </a>
            </div>
            <div className="text-center md:text-right bg-[#2F1942]/50 rounded-xl p-6 border border-[#B46B83]/20">
              <div
                className={`text-5xl font-bold mb-2 ${getConfidenceColor(
                  analysis.confidence
                )}`}
              >
                {analysis.confidence}%
              </div>
              <div className="text-sm font-medium text-gray-300">
                {getConfidenceLabel(analysis.confidence)}
              </div>
            </div>
          </div>

          {analysis.marketData.description && (
            <p className="text-base text-gray-300 leading-relaxed">
              {analysis.marketData.description}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {analysis.marketData.endDate && (
              <div className="bg-[#2F1942]/30 rounded-lg p-4 border border-[#8C4E82]/20">
                <div className="text-xs text-gray-400 mb-1">End Date</div>
                <div className="text-sm font-medium text-white">{analysis.marketData.endDate}</div>
              </div>
            )}
            {analysis.marketData.volume && (
              <div className="bg-[#2F1942]/30 rounded-lg p-4 border border-[#8C4E82]/20">
                <div className="text-xs text-gray-400 mb-1">Volume</div>
                <div className="text-sm font-medium text-white">{analysis.marketData.volume}</div>
              </div>
            )}
            {analysis.marketData.currentPrice && (
              <div className="bg-[#2F1942]/30 rounded-lg p-4 border border-[#8C4E82]/20">
                <div className="text-xs text-gray-400 mb-1">Current Price</div>
                <div className="text-sm font-medium text-white">{analysis.marketData.currentPrice}</div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Potential Disputes */}
      {analysis.potentialDisputes.length > 0 && (
        <Card className="p-8 bg-gradient-to-br from-[#2F1942] to-[#3d2454] border-yellow-500/30 shadow-lg">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-500/10 rounded-xl">
                <AlertTriangle className="h-6 w-6 text-yellow-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-white">
                  Potential Disputes
                </h4>
                <p className="text-sm text-gray-400">Issues detected by AI analysis</p>
              </div>
              <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 px-4 py-2 text-base">
                {analysis.potentialDisputes.length}
              </Badge>
            </div>
            <Separator className="bg-[#8C4E82]/30" />
            <ul className="space-y-4">
              {analysis.potentialDisputes.map((dispute, index) => (
                <li key={index} className="flex items-start gap-4 p-4 bg-[#2F1942]/50 rounded-lg border border-yellow-500/20 hover:border-yellow-500/40 transition-colors">
                  <div className="mt-1 h-3 w-3 rounded-full bg-yellow-400 flex-shrink-0" />
                  <p className="text-base text-gray-200 leading-relaxed">{dispute}</p>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      )}

      {/* Evidence Sources */}
      {analysis.evidenceSources.length > 0 && (
        <Card className="p-8 bg-gradient-to-br from-[#2F1942] to-[#2d4538] border-green-500/30 shadow-lg">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <CheckCircle2 className="h-6 w-6 text-green-400" />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-white">
                  Evidence Sources Required
                </h4>
                <p className="text-sm text-gray-400">Documentation needed for dispute resolution</p>
              </div>
            </div>
            <Separator className="bg-[#8C4E82]/30" />
            <ul className="space-y-4">
              {analysis.evidenceSources.map((source, index) => (
                <li key={index} className="flex items-start gap-4 p-4 bg-[#2F1942]/50 rounded-lg border border-green-500/20 hover:border-green-500/40 transition-colors">
                  <div className="mt-1 h-3 w-3 rounded-full bg-green-400 flex-shrink-0" />
                  <p className="text-base text-gray-200 leading-relaxed">{source}</p>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      )}

      {/* Detailed Reasoning */}
      <Card className="p-8 bg-[#2F1942]/60 border-[#B46B83]/30 shadow-lg">
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-white">
            Detailed Reasoning
          </h4>
          <Separator className="bg-[#8C4E82]/30" />
          <div className="prose prose-invert prose-base max-w-none">
            <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">
              {analysis.reasoning}
            </p>
          </div>
        </div>
      </Card>

      {/* Full Analysis */}
      <Card className="p-8 bg-[#2F1942]/60 border-[#B46B83]/30 shadow-lg">
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-white">Full Analysis</h4>
          <Separator className="bg-[#8C4E82]/30" />
          <div className="prose prose-invert prose-base max-w-none">
            <pre className="text-gray-200 whitespace-pre-wrap leading-relaxed text-base font-sans">
              {analysis.analysisText}
            </pre>
          </div>
        </div>
      </Card>

      {/* Metadata */}
      <div className="text-center text-sm text-gray-400 py-4">
        <p className="flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B46B83]" />
          Analysis generated on {new Date(analysis.timestamp).toLocaleString()}
          <span className="h-1.5 w-1.5 rounded-full bg-[#B46B83]" />
        </p>
      </div>
    </div>
  );
}
