"use client";

import { Trophy, TrendingUp, TrendingDown, Minus, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { LeaderboardEntry } from "@/types/rewards";

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  title?: string;
  description?: string;
}

export function Leaderboard({ entries, title, description }: LeaderboardProps) {
  const getTrendingIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      case "stable":
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white";
    if (rank === 2) return "bg-gradient-to-r from-gray-300 to-gray-500 text-white";
    if (rank === 3) return "bg-gradient-to-r from-orange-400 to-orange-600 text-white";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          {title || "Leaderboard"}
        </CardTitle>
        <CardDescription>
          {description || "Top creators ranked by performance and contribution"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {entries.map((entry) => (
            <div
              key={entry.address}
              className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
            >
              {/* Rank Badge */}
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${getRankColor(
                  entry.rank
                )}`}
              >
                {entry.rank}
              </div>

              {/* User Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm">
                    {entry.displayName || `User ${entry.address.slice(0, 6)}`}
                  </h3>
                  {entry.trending && getTrendingIcon(entry.trending)}
                </div>
                <p className="text-xs text-gray-600 font-mono">{entry.address}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-600">
                  <span>{entry.disputesCreated} disputes</span>
                  <span className="text-green-600">{entry.successRate.toFixed(1)}% success</span>
                  <span>{entry.badges.length} badges</span>
                </div>
              </div>

              {/* Stats */}
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end">
                  <Award className="w-4 h-4 text-orange-500" />
                  <span className="font-bold text-lg">{entry.score}</span>
                </div>
                <p className="text-xs text-gray-600 mt-1">{entry.totalRewards} ADJ</p>
                <p className="text-xs text-gray-500">
                  ${(entry.totalRewards * 2.5).toFixed(0)} USD
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
