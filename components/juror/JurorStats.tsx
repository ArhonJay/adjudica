"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getJurorProfile, getVotingStats } from "@/lib/storage/localStorage";
import { JurorProfile, VotingStats } from "@/types/juror";
import { useWallet } from "@/hooks/useWallet";

export function JurorStats() {
  const { address } = useWallet();
  const [profile, setProfile] = useState<JurorProfile | null>(null);
  const [stats, setStats] = useState<VotingStats | null>(null);

  useEffect(() => {
    if (!address) return;

    const jurorProfile = getJurorProfile(address);
    const votingStats = getVotingStats(address);

    setProfile(jurorProfile);
    setStats(votingStats);
  }, [address]);

  if (!profile || !stats) {
    return (
      <Card className="bg-white border border-gray-200 p-6">
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">No juror profile found</p>
          <p className="text-sm text-gray-500">
            Stake tokens to become a juror and start voting
          </p>
        </div>
      </Card>
    );
  }

  const getReputationColor = (reputation: number) => {
    if (reputation >= 90) return "text-green-700 bg-green-100";
    if (reputation >= 75) return "text-blue-700 bg-blue-100";
    if (reputation >= 50) return "text-yellow-700 bg-yellow-100";
    return "text-red-700 bg-red-100";
  };

  const getReputationLabel = (reputation: number) => {
    if (reputation >= 90) return "Excellent";
    if (reputation >= 75) return "Good";
    if (reputation >= 50) return "Fair";
    return "Needs Improvement";
  };

  return (
    <Card className="bg-white border border-gray-200 p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Juror Statistics</h3>
          <p className="text-sm text-gray-600">Your performance and reputation metrics</p>
        </div>

        {/* Reputation Score */}
        <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Reputation Score</span>
            <Badge className={getReputationColor(profile.reputation)}>
              {getReputationLabel(profile.reputation)}
            </Badge>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-gray-900">{profile.reputation}</span>
            <span className="text-lg text-gray-600">/ 100</span>
          </div>
          <div className="mt-3 bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${profile.reputation}%` }}
            />
          </div>
        </div>

        {/* Voting Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Total Votes</div>
            <div className="text-2xl font-bold text-gray-900">{profile.totalVotes}</div>
          </div>

          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Correct Votes</div>
            <div className="text-2xl font-bold text-green-700">{profile.correctVotes}</div>
          </div>

          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Accuracy</div>
            <div className="text-2xl font-bold text-blue-700">{profile.accuracy.toFixed(1)}%</div>
          </div>

          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Active Disputes</div>
            <div className="text-2xl font-bold text-purple-700">{stats.activeDisputes}</div>
          </div>
        </div>

        {/* Rewards Section */}
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Earned Rewards</span>
            <span className="font-semibold text-green-700">
              ${stats.earnedRewards.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Pending Rewards</span>
            <span className="font-semibold text-blue-700">
              ${stats.pendingRewards.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-gray-200">
            <span className="text-sm font-medium text-gray-900">Total Expected</span>
            <span className="font-bold text-gray-900">
              ${(stats.earnedRewards + stats.pendingRewards).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Joined</span>
            <span className="text-gray-900">
              {new Date(profile.joinedAt).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Last Active</span>
            <span className="text-gray-900">
              {new Date(profile.lastActiveAt).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Status</span>
            <Badge
              className={
                profile.status === "active"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-700"
              }
            >
              {profile.status}
            </Badge>
          </div>
        </div>

        {/* Performance Insights */}
        {profile.totalVotes > 0 && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded text-sm">
            <div className="font-medium text-blue-900 mb-1">Performance Insight</div>
            <div className="text-blue-700">
              {profile.accuracy >= 90
                ? "Excellent! Your voting accuracy is exceptional."
                : profile.accuracy >= 75
                ? "Good work! Keep maintaining your high accuracy."
                : profile.accuracy >= 50
                ? "Room for improvement. Review evidence carefully before voting."
                : "Focus on quality over quantity. Take time to analyze disputes thoroughly."}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
