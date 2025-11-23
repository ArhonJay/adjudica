"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@/hooks/useWallet";
import { Award, TrendingUp, Target, Trophy, CheckCircle, User, Calendar, Coins } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WalletInfo } from "@/components/wallet/WalletInfo";
import { getUserProfile, getUserBadges, getUserRewards, getWorthinessScore } from "@/lib/storage/localStorage";
import type { UserProfile, UserBadge } from "@/types/profile";
import type { UserRewards, WorthinessScore } from "@/types/rewards";

const badgeIconMap: Record<string, React.ElementType> = {
  Trophy,
  Target,
  CheckCircle,
  Award,
};

export default function ProfilePage() {
  const { address, isConnected } = useWallet();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [badges, setBadges] = useState<UserBadge[]>([]);
  const [rewards, setRewards] = useState<UserRewards | null>(null);
  const [worthiness, setWorthiness] = useState<WorthinessScore | null>(null);

  useEffect(() => {
    if (isConnected && address) {
      setProfile(getUserProfile(address));
      setBadges(getUserBadges(address));
      setRewards(getUserRewards(address));
      setWorthiness(getWorthinessScore(address));
    }
  }, [address, isConnected]);

  if (!isConnected) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>Connect Your Wallet</CardTitle>
            <CardDescription>
              Please connect your wallet to view your profile
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-8 px-6 space-y-8 max-w-7xl mx-auto">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{profile?.displayName || "Anonymous User"}</h1>
              <p className="text-gray-600 text-sm font-mono mt-1">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </p>
              <div className="flex items-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">
                    Joined {profile?.joinedAt ? new Date(profile.joinedAt).toLocaleDateString() : "N/A"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-orange-500" />
                  <span className="font-semibold">{profile?.creatorReputation || 0} Reputation</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Rewards</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {profile?.totalRewardsEarned || 0} ADJ
              </p>
              <p className="text-sm text-gray-600 mt-1">
                ${((profile?.totalRewardsEarned || 0) * 2.5).toFixed(2)} USD
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Disputes Created</p>
            <p className="text-3xl font-bold mt-2">{profile?.disputesCreated || 0}</p>
            <p className="text-xs text-green-600 mt-1">
              {profile?.disputesWon || 0} Won
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Total Votes</p>
            <p className="text-3xl font-bold mt-2">{profile?.totalVotes || 0}</p>
            <p className="text-xs text-blue-600 mt-1">
              {profile?.votingAccuracy || 0}% Accuracy
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Juror Reputation</p>
            <p className="text-3xl font-bold mt-2">{profile?.jurorReputation || 0}</p>
            <p className="text-xs text-purple-600 mt-1">
              {profile?.currentStake || 0} USDC Staked
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Badges Earned</p>
            <p className="text-3xl font-bold mt-2">{badges.length}</p>
            <p className="text-xs text-orange-600 mt-1">
              {badges.filter(b => b.rarity === "legendary" || b.rarity === "epic").length} Rare+
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="badges">Badges</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="worthiness">Worthiness</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Creator Statistics</CardTitle>
                <CardDescription>Your performance as a dispute creator</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Disputes</span>
                    <span className="font-semibold">{profile?.disputesCreated || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Disputes Won</span>
                    <span className="font-semibold text-green-600">{profile?.disputesWon || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Disputes Lost</span>
                    <span className="font-semibold text-red-600">{profile?.disputesLost || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Creator Reputation</span>
                    <span className="font-semibold">{profile?.creatorReputation || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Juror Statistics</CardTitle>
                <CardDescription>Your performance as a juror</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Votes</span>
                    <span className="font-semibold">{profile?.totalVotes || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Correct Votes</span>
                    <span className="font-semibold text-green-600">{profile?.correctVotes || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Voting Accuracy</span>
                    <span className="font-semibold">{profile?.votingAccuracy || 0}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Current Stake</span>
                    <span className="font-semibold">{profile?.currentStake || 0} USDC</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="badges" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Badges</CardTitle>
              <CardDescription>Achievements earned through your participation</CardDescription>
            </CardHeader>
            <CardContent>
              {badges.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No badges earned yet</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {badges.map((badge) => {
                    const Icon = badgeIconMap[badge.icon] || Award;
                    const rarityColor = {
                      common: "bg-gray-100 text-gray-700",
                      rare: "bg-blue-100 text-blue-700",
                      epic: "bg-purple-100 text-purple-700",
                      legendary: "bg-orange-100 text-orange-700",
                    }[badge.rarity];

                    return (
                      <div
                        key={badge.id}
                        className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-3 rounded-lg ${rarityColor}`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm">{badge.name}</h3>
                            <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className={`text-xs px-2 py-1 rounded ${rarityColor}`}>
                                {badge.rarity}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rewards" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coins className="w-5 h-5" />
                Rewards Breakdown
              </CardTitle>
              <CardDescription>Your earnings by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Earned</p>
                      <p className="text-3xl font-bold text-green-600 mt-1">
                        {rewards?.lifetimeValueUSD.toFixed(2) || "0.00"} USD
                      </p>
                    </div>
                    <TrendingUp className="w-12 h-12 text-green-600" />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <p className="text-xs text-gray-600">Dispute Rewards</p>
                    <p className="text-xl font-bold mt-1">{rewards?.disputeRewards || 0} ADJ</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <p className="text-xs text-gray-600">Juror Rewards</p>
                    <p className="text-xl font-bold mt-1">{rewards?.jurorRewards || 0} ADJ</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <p className="text-xs text-gray-600">Creator Rewards</p>
                    <p className="text-xl font-bold mt-1">{rewards?.creatorRewards || 0} ADJ</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <p className="text-xs text-gray-600">Sentinel Rewards</p>
                    <p className="text-xl font-bold mt-1">{rewards?.sentinelRewards || 0} ADJ</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="worthiness" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Worthiness Score</CardTitle>
              <CardDescription>Your contribution quality evaluated by AI</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
                  <p className="text-sm text-gray-600">Overall Score</p>
                  <p className="text-6xl font-bold text-purple-600 mt-2">{worthiness?.overall || 0}</p>
                  <p className="text-sm text-gray-600 mt-2">out of 100</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 border border-gray-200 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Dispute Quality</p>
                    <p className="text-2xl font-bold mt-2">{worthiness?.disputeQuality || 0}</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Community Impact</p>
                    <p className="text-2xl font-bold mt-2">{worthiness?.communityImpact || 0}</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Accuracy</p>
                    <p className="text-2xl font-bold mt-2">{worthiness?.accuracy || 0}</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Participation</p>
                    <p className="text-2xl font-bold mt-2">{worthiness?.participation || 0}</p>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700 mb-2">AI Evaluation</p>
                  <p className="text-sm text-gray-700">{worthiness?.aiEvaluation || "No evaluation available yet."}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Last updated: {worthiness?.lastUpdated ? new Date(worthiness.lastUpdated).toLocaleDateString() : "N/A"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
