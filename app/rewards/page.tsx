"use client";

import { useState, useEffect } from "react";
import { Trophy, TrendingUp, Award, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Leaderboard } from "@/components/rewards/Leaderboard";
import { getLeaderboard } from "@/lib/storage/localStorage";
import type { LeaderboardEntry } from "@/types/rewards";

export default function RewardsPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    setLeaderboard(getLeaderboard());
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Creator Rewards</h1>
        <p className="text-gray-600 mt-1">
          Top contributors recognized for their quality disputes and community impact
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Creators</p>
                <p className="text-2xl font-bold mt-2">{leaderboard.length}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Rewards Distributed</p>
                <p className="text-2xl font-bold mt-2">
                  {leaderboard.reduce((sum, entry) => sum + entry.totalRewards, 0)} ADJ
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Success Rate</p>
                <p className="text-2xl font-bold mt-2">
                  {leaderboard.length > 0
                    ? (
                        leaderboard.reduce((sum, entry) => sum + entry.successRate, 0) /
                        leaderboard.length
                      ).toFixed(1)
                    : 0}
                  %
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Time</TabsTrigger>
          <TabsTrigger value="month">This Month</TabsTrigger>
          <TabsTrigger value="week">This Week</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Leaderboard entries={leaderboard} />
        </TabsContent>

        <TabsContent value="month">
          <Leaderboard
            entries={leaderboard}
            title="Monthly Leaderboard"
            description="Top creators this month"
          />
        </TabsContent>

        <TabsContent value="week">
          <Leaderboard
            entries={leaderboard}
            title="Weekly Leaderboard"
            description="Top creators this week"
          />
        </TabsContent>
      </Tabs>

      {/* Worthiness AI Info */}
      <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-purple-600" />
            How Rankings Work
          </CardTitle>
          <CardDescription>AI-powered evaluation system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-700">
            <p>
              Creator rankings are determined by our AI-powered <strong>Worthiness Score</strong>,
              which evaluates multiple factors:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Dispute Quality (35%)</strong>: Evidence completeness, clarity of arguments,
                research depth
              </li>
              <li>
                <strong>Community Impact (25%)</strong>: Number of users affected, market significance
              </li>
              <li>
                <strong>Accuracy (25%)</strong>: Historical success rate, alignment with final resolutions
              </li>
              <li>
                <strong>Participation (15%)</strong>: Consistency, engagement, contribution frequency
              </li>
            </ul>
            <p className="text-purple-700 font-medium mt-4">
              Higher scores lead to increased reward multipliers and greater voting weight in governance.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
