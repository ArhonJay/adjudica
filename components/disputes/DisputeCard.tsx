"use client";

import { Dispute } from "@/types/dispute";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

interface DisputeCardProps {
  dispute: Dispute;
}

export function DisputeCard({ dispute }: DisputeCardProps) {
  const statusColors = {
    pending: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    under_review: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    voting: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    resolved: "bg-green-500/20 text-green-300 border-green-500/30",
    rejected: "bg-red-500/20 text-red-300 border-red-500/30",
    escalated: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  };

  const typeLabels = {
    resolution_criteria: "resolution criteria",
    market_manipulation: "market manipulation",
    incorrect_resolution: "incorrect resolution",
    data_source_error: "data source error",
    ambiguous_outcome: "ambiguous outcome",
    other: "other",
  };

  const getTimeAgo = (timestamp: number): string => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const totalVotes = dispute.votes.reduce((sum, vote) => sum + vote.weight, 0);
  const agreeVotes = dispute.votes
    .filter((v) => v.option === "agree")
    .reduce((sum, vote) => sum + vote.weight, 0);
  const agreePercentage = totalVotes > 0 ? Math.round((agreeVotes / totalVotes) * 100) : 0;

  return (
    <Link href={`/disputes/${dispute.id}`}>
      <Card className="bg-white border-gray-200 p-5 hover:bg-gray-50 transition-colors cursor-pointer">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-gray-900 font-medium text-lg mb-1 line-clamp-1">
                {dispute.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-1">
                {dispute.marketTitle}
              </p>
            </div>
            <Badge className={`${statusColors[dispute.status]} shrink-0`}>
              {dispute.status.replace("_", " ")}
            </Badge>
          </div>

          <p className="text-gray-700 text-sm line-clamp-2">
            {dispute.description}
          </p>

          <Separator className="bg-gray-200" />

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span className="text-gray-600">
                type <span className="text-gray-900">{typeLabels[dispute.type]}</span>
              </span>
              <span className="text-gray-600">
                stake <span className="text-gray-900">{dispute.stakeAmount} USDC</span>
              </span>
            </div>
            <span className="text-gray-500 text-xs">{getTimeAgo(dispute.createdAt)}</span>
          </div>

          {dispute.status === "voting" && (
            <>
              <Separator className="bg-gray-200" />
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">voting progress</span>
                  <span className="text-gray-900">
                    {agreePercentage}% agree ({dispute.votes.length} votes)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full transition-all"
                    style={{ width: `${agreePercentage}%` }}
                  />
                </div>
              </div>
            </>
          )}

          {dispute.aiAnalysis && (
            <>
              <Separator className="bg-gray-200" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">ai confidence</span>
                <span className="text-gray-700">{dispute.aiAnalysis.confidence}%</span>
              </div>
            </>
          )}

          {dispute.resolution && (
            <>
              <Separator className="bg-gray-200" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">outcome</span>
                <span
                  className={`font-medium ${
                    dispute.resolution.outcome === "upheld"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {dispute.resolution.outcome}
                </span>
              </div>
            </>
          )}
        </div>
      </Card>
    </Link>
  );
}
