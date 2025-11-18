import { Market, SavedMarket, MarketAnalysisResult } from "@/types/market";
import { Dispute, Evidence, Vote } from "@/types/dispute";
import { JurorProfile, JurorVote, VotingStats } from "@/types/juror";
import { SentinelMonitor, Alert, SentinelStats } from "@/types/sentinel";
import { DashboardStats, UserActivity, QuickAction } from "@/types/dashboard";
import { UserProfile, UserBadge } from "@/types/profile";
import { UserRewards, LeaderboardEntry, WorthinessScore } from "@/types/rewards";

const STORAGE_KEYS = {
  SAVED_MARKETS: "adjudica_saved_markets",
  MARKET_ANALYSES: "adjudica_market_analyses",
  MARKET_NOTES: "adjudica_market_notes",
  DISPUTES: "adjudica_disputes",
  DISPUTE_VOTES: "adjudica_dispute_votes",
  JUROR_PROFILE: "adjudica_juror_profile",
  JUROR_VOTES: "adjudica_juror_votes",
  SENTINEL_MONITORS: "adjudica_sentinel_monitors",
  SENTINEL_ALERTS: "adjudica_sentinel_alerts",
} as const;

// Saved Markets
export function getSavedMarkets(): SavedMarket[] {
  if (typeof window === "undefined") return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SAVED_MARKETS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading saved markets:", error);
    return [];
  }
}

export function saveMarket(market: Market, notes?: string, tags?: string[]): void {
  if (typeof window === "undefined") return;
  
  try {
    const savedMarkets = getSavedMarkets();
    const existingIndex = savedMarkets.findIndex((m) => m.id === market.id);
    
    const savedMarket: SavedMarket = {
      ...market,
      savedAt: Date.now(),
      notes,
      tags,
      analyzed: false,
    };
    
    if (existingIndex >= 0) {
      savedMarkets[existingIndex] = savedMarket;
    } else {
      savedMarkets.push(savedMarket);
    }
    
    localStorage.setItem(STORAGE_KEYS.SAVED_MARKETS, JSON.stringify(savedMarkets));
  } catch (error) {
    console.error("Error saving market:", error);
  }
}

export function removeSavedMarket(marketId: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const savedMarkets = getSavedMarkets();
    const filtered = savedMarkets.filter((m) => m.id !== marketId);
    localStorage.setItem(STORAGE_KEYS.SAVED_MARKETS, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error removing saved market:", error);
  }
}

export function isMarketSaved(marketId: string): boolean {
  const savedMarkets = getSavedMarkets();
  return savedMarkets.some((m) => m.id === marketId);
}

export function updateMarketNotes(marketId: string, notes: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const savedMarkets = getSavedMarkets();
    const market = savedMarkets.find((m) => m.id === marketId);
    
    if (market) {
      market.notes = notes;
      localStorage.setItem(STORAGE_KEYS.SAVED_MARKETS, JSON.stringify(savedMarkets));
    }
  } catch (error) {
    console.error("Error updating market notes:", error);
  }
}

export function updateMarketTags(marketId: string, tags: string[]): void {
  if (typeof window === "undefined") return;
  
  try {
    const savedMarkets = getSavedMarkets();
    const market = savedMarkets.find((m) => m.id === marketId);
    
    if (market) {
      market.tags = tags;
      localStorage.setItem(STORAGE_KEYS.SAVED_MARKETS, JSON.stringify(savedMarkets));
    }
  } catch (error) {
    console.error("Error updating market tags:", error);
  }
}

// Market Analyses
export function getMarketAnalyses(marketId: string): MarketAnalysisResult[] {
  if (typeof window === "undefined") return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MARKET_ANALYSES);
    const allAnalyses: MarketAnalysisResult[] = data ? JSON.parse(data) : [];
    return allAnalyses.filter((a) => a.marketId === marketId);
  } catch (error) {
    console.error("Error reading market analyses:", error);
    return [];
  }
}

export function saveMarketAnalysis(analysis: MarketAnalysisResult): void {
  if (typeof window === "undefined") return;
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MARKET_ANALYSES);
    const allAnalyses: MarketAnalysisResult[] = data ? JSON.parse(data) : [];
    allAnalyses.push(analysis);
    localStorage.setItem(STORAGE_KEYS.MARKET_ANALYSES, JSON.stringify(allAnalyses));
    
    // Update the saved market to mark as analyzed
    const savedMarkets = getSavedMarkets();
    const market = savedMarkets.find((m) => m.id === analysis.marketId);
    if (market) {
      market.analyzed = true;
      if (!market.analysisResults) {
        market.analysisResults = [];
      }
      market.analysisResults.push(analysis);
      localStorage.setItem(STORAGE_KEYS.SAVED_MARKETS, JSON.stringify(savedMarkets));
    }
  } catch (error) {
    console.error("Error saving market analysis:", error);
  }
}

export function deleteMarketAnalysis(analysisId: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MARKET_ANALYSES);
    const allAnalyses: MarketAnalysisResult[] = data ? JSON.parse(data) : [];
    const filtered = allAnalyses.filter((a) => a.analysisId !== analysisId);
    localStorage.setItem(STORAGE_KEYS.MARKET_ANALYSES, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error deleting market analysis:", error);
  }
}

// Utility functions
export function clearAllStorage(): void {
  if (typeof window === "undefined") return;
  
  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
}

export function exportData(): string {
  if (typeof window === "undefined") return "{}";
  
  const data = {
    savedMarkets: getSavedMarkets(),
    analyses: localStorage.getItem(STORAGE_KEYS.MARKET_ANALYSES),
  };
  
  return JSON.stringify(data, null, 2);
}

export function importData(jsonData: string): boolean {
  if (typeof window === "undefined") return false;
  
  try {
    const data = JSON.parse(jsonData);
    
    if (data.savedMarkets) {
      localStorage.setItem(STORAGE_KEYS.SAVED_MARKETS, JSON.stringify(data.savedMarkets));
    }
    
    if (data.analyses) {
      localStorage.setItem(STORAGE_KEYS.MARKET_ANALYSES, data.analyses);
    }
    
    return true;
  } catch (error) {
    console.error("Error importing data:", error);
    return false;
  }
}

// Disputes
export function getSavedDisputes(): Dispute[] {
  if (typeof window === "undefined") return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DISPUTES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading disputes:", error);
    return [];
  }
}

export function saveDispute(dispute: Dispute): void {
  if (typeof window === "undefined") return;
  
  try {
    const disputes = getSavedDisputes();
    const existingIndex = disputes.findIndex((d) => d.id === dispute.id);
    
    if (existingIndex >= 0) {
      disputes[existingIndex] = dispute;
    } else {
      disputes.push(dispute);
    }
    
    localStorage.setItem(STORAGE_KEYS.DISPUTES, JSON.stringify(disputes));
  } catch (error) {
    console.error("Error saving dispute:", error);
  }
}

export function removeDispute(disputeId: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const disputes = getSavedDisputes();
    const filtered = disputes.filter((d) => d.id !== disputeId);
    localStorage.setItem(STORAGE_KEYS.DISPUTES, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error removing dispute:", error);
  }
}

export function getDisputesByMarket(marketId: string): Dispute[] {
  const disputes = getSavedDisputes();
  return disputes.filter((d) => d.marketId === marketId);
}

export function getDisputesByStatus(status: string): Dispute[] {
  const disputes = getSavedDisputes();
  return status === "all" ? disputes : disputes.filter((d) => d.status === status);
}

export function getDisputesByType(type: string): Dispute[] {
  const disputes = getSavedDisputes();
  return type === "all" ? disputes : disputes.filter((d) => d.type === type);
}

// Dispute Evidence
export function addEvidence(disputeId: string, evidence: Evidence): void {
  if (typeof window === "undefined") return;
  
  try {
    const disputes = getSavedDisputes();
    const dispute = disputes.find((d) => d.id === disputeId);
    
    if (dispute) {
      dispute.evidence.push(evidence);
      dispute.updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEYS.DISPUTES, JSON.stringify(disputes));
    }
  } catch (error) {
    console.error("Error adding evidence:", error);
  }
}

export function removeEvidence(disputeId: string, evidenceId: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const disputes = getSavedDisputes();
    const dispute = disputes.find((d) => d.id === disputeId);
    
    if (dispute) {
      dispute.evidence = dispute.evidence.filter((e) => e.id !== evidenceId);
      dispute.updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEYS.DISPUTES, JSON.stringify(disputes));
    }
  } catch (error) {
    console.error("Error removing evidence:", error);
  }
}

// Dispute Votes
export function addVote(disputeId: string, vote: Vote): void {
  if (typeof window === "undefined") return;
  
  try {
    const disputes = getSavedDisputes();
    const dispute = disputes.find((d) => d.id === disputeId);
    
    if (dispute) {
      // Remove existing vote from this voter if any
      dispute.votes = dispute.votes.filter((v) => v.voterAddress !== vote.voterAddress);
      dispute.votes.push(vote);
      dispute.updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEYS.DISPUTES, JSON.stringify(disputes));
    }
  } catch (error) {
    console.error("Error adding vote:", error);
  }
}

export function getVotesByDispute(disputeId: string): Vote[] {
  const disputes = getSavedDisputes();
  const dispute = disputes.find((d) => d.id === disputeId);
  return dispute?.votes || [];
}

export function getUserVote(disputeId: string, userAddress: string): Vote | undefined {
  const disputes = getSavedDisputes();
  const dispute = disputes.find((d) => d.id === disputeId);
  return dispute?.votes.find((v) => v.voterAddress === userAddress);
}

// Juror Profile Management
export function getJurorProfile(address: string): JurorProfile | null {
  if (typeof window === "undefined") return null;
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.JUROR_PROFILE);
    if (!data) return null;
    
    const profiles: Record<string, JurorProfile> = JSON.parse(data);
    return profiles[address] || null;
  } catch (error) {
    console.error("Error reading juror profile:", error);
    return null;
  }
}

export function saveJurorProfile(profile: JurorProfile): void {
  if (typeof window === "undefined") return;
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.JUROR_PROFILE);
    const profiles: Record<string, JurorProfile> = data ? JSON.parse(data) : {};
    
    profiles[profile.address] = profile;
    localStorage.setItem(STORAGE_KEYS.JUROR_PROFILE, JSON.stringify(profiles));
  } catch (error) {
    console.error("Error saving juror profile:", error);
  }
}

export function updateJurorStake(address: string, amount: number, lockDuration: number): void {
  if (typeof window === "undefined") return;
  
  try {
    const profile = getJurorProfile(address);
    if (!profile) {
      console.error("Juror profile not found");
      return;
    }
    
    profile.stake.amount += amount;
    profile.stake.totalStaked += amount;
    profile.stake.lockedUntil = new Date(Date.now() + lockDuration * 24 * 60 * 60 * 1000);
    profile.lastActiveAt = new Date();
    
    saveJurorProfile(profile);
  } catch (error) {
    console.error("Error updating juror stake:", error);
  }
}

// Juror Voting
export function getJurorVotes(jurorAddress: string): JurorVote[] {
  if (typeof window === "undefined") return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.JUROR_VOTES);
    if (!data) return [];
    
    const allVotes: JurorVote[] = JSON.parse(data);
    return allVotes.filter((v) => v.jurorAddress === jurorAddress);
  } catch (error) {
    console.error("Error reading juror votes:", error);
    return [];
  }
}

export function saveJurorVote(vote: JurorVote): void {
  if (typeof window === "undefined") return;
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.JUROR_VOTES);
    const votes: JurorVote[] = data ? JSON.parse(data) : [];
    
    // Check if vote already exists
    const existingIndex = votes.findIndex(
      (v) => v.disputeId === vote.disputeId && v.jurorAddress === vote.jurorAddress
    );
    
    if (existingIndex >= 0) {
      votes[existingIndex] = vote;
    } else {
      votes.push(vote);
    }
    
    localStorage.setItem(STORAGE_KEYS.JUROR_VOTES, JSON.stringify(votes));
    
    // Update juror profile
    const profile = getJurorProfile(vote.jurorAddress);
    if (profile) {
      profile.totalVotes += 1;
      profile.lastActiveAt = new Date();
      saveJurorProfile(profile);
    }
  } catch (error) {
    console.error("Error saving juror vote:", error);
  }
}

export function getVotingStats(jurorAddress: string): VotingStats {
  if (typeof window === "undefined") {
    return {
      totalDisputes: 0,
      activeDisputes: 0,
      resolvedDisputes: 0,
      pendingRewards: 0,
      earnedRewards: 0,
    };
  }
  
  try {
    const votes = getJurorVotes(jurorAddress);
    const disputes = getSavedDisputes();
    
    const votedDisputeIds = new Set(votes.map((v) => v.disputeId));
    const votedDisputes = disputes.filter((d) => votedDisputeIds.has(d.id));
    
    const activeDisputes = votedDisputes.filter(
      (d) => d.status === "voting" || d.status === "under_review"
    ).length;
    
    const resolvedDisputes = votedDisputes.filter(
      (d) => d.status === "resolved" || d.status === "rejected"
    ).length;
    
    // Mock reward calculation
    const profile = getJurorProfile(jurorAddress);
    const earnedRewards = profile ? profile.correctVotes * 10 : 0;
    const pendingRewards = activeDisputes * 5;
    
    return {
      totalDisputes: votedDisputes.length,
      activeDisputes,
      resolvedDisputes,
      pendingRewards,
      earnedRewards,
    };
  } catch (error) {
    console.error("Error calculating voting stats:", error);
    return {
      totalDisputes: 0,
      activeDisputes: 0,
      resolvedDisputes: 0,
      pendingRewards: 0,
      earnedRewards: 0,
    };
  }
}

// Sentinel Monitoring
export function getSentinelMonitors(): SentinelMonitor[] {
  if (typeof window === "undefined") return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SENTINEL_MONITORS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading sentinel monitors:", error);
    return [];
  }
}

export function saveSentinelMonitor(monitor: SentinelMonitor): void {
  if (typeof window === "undefined") return;
  
  try {
    const monitors = getSentinelMonitors();
    const existingIndex = monitors.findIndex((m) => m.id === monitor.id);
    
    if (existingIndex >= 0) {
      monitors[existingIndex] = monitor;
    } else {
      monitors.push(monitor);
    }
    
    localStorage.setItem(STORAGE_KEYS.SENTINEL_MONITORS, JSON.stringify(monitors));
  } catch (error) {
    console.error("Error saving sentinel monitor:", error);
  }
}

export function removeSentinelMonitor(monitorId: string): void {
  if (typeof window === "undefined") return;
  
  try {
    const monitors = getSentinelMonitors();
    const filtered = monitors.filter((m) => m.id !== monitorId);
    localStorage.setItem(STORAGE_KEYS.SENTINEL_MONITORS, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error removing sentinel monitor:", error);
  }
}

export function getMonitorsByStatus(status: string): SentinelMonitor[] {
  const monitors = getSentinelMonitors();
  if (status === "all") return monitors;
  return monitors.filter((m) => m.status === status);
}

// Sentinel Alerts
export function getSentinelAlerts(): Alert[] {
  if (typeof window === "undefined") return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SENTINEL_ALERTS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading sentinel alerts:", error);
    return [];
  }
}

export function saveSentinelAlert(alert: Alert): void {
  if (typeof window === "undefined") return;
  
  try {
    const alerts = getSentinelAlerts();
    const existingIndex = alerts.findIndex((a) => a.id === alert.id);
    
    if (existingIndex >= 0) {
      alerts[existingIndex] = alert;
    } else {
      alerts.push(alert);
    }
    
    localStorage.setItem(STORAGE_KEYS.SENTINEL_ALERTS, JSON.stringify(alerts));
  } catch (error) {
    console.error("Error saving sentinel alert:", error);
  }
}

export function getAlertsBySeverity(severity: string): Alert[] {
  const alerts = getSentinelAlerts();
  if (severity === "all") return alerts;
  return alerts.filter((a) => a.event.severity === severity);
}

export function getAlertsByStatus(status: string): Alert[] {
  const alerts = getSentinelAlerts();
  if (status === "all") return alerts;
  return alerts.filter((a) => a.status === status);
}

export function getSentinelStats(): SentinelStats {
  if (typeof window === "undefined") {
    return {
      totalMonitors: 0,
      activeMonitors: 0,
      totalAlerts: 0,
      criticalAlerts: 0,
      autoDisputesCreated: 0,
      uptime: 99.9,
    };
  }
  
  try {
    const monitors = getSentinelMonitors();
    const alerts = getSentinelAlerts();
    
    const activeMonitors = monitors.filter((m) => m.status === "active").length;
    const criticalAlerts = alerts.filter((a) => a.event.severity === "critical").length;
    const autoDisputesCreated = alerts.filter(
      (a) => a.event.autoDisputeTriggered
    ).length;
    
    return {
      totalMonitors: monitors.length,
      activeMonitors,
      totalAlerts: alerts.length,
      criticalAlerts,
      autoDisputesCreated,
      uptime: 99.9,
    };
  } catch (error) {
    console.error("Error calculating sentinel stats:", error);
    return {
      totalMonitors: 0,
      activeMonitors: 0,
      totalAlerts: 0,
      criticalAlerts: 0,
      autoDisputesCreated: 0,
      uptime: 99.9,
    };
  }
}

// ===== Dashboard Functions =====
export function getDashboardStats(address?: string): DashboardStats {
  if (typeof window === "undefined") {
    return {
      totalDisputes: 0,
      activeDisputes: 0,
      resolvedDisputes: 0,
      totalVotes: 0,
      pendingVotes: 0,
      totalRewards: 0,
      pendingRewards: 0,
      jurorReputation: 0,
      creatorScore: 0,
    };
  }

  try {
    const disputes = getSavedDisputes();
    const sentinelStats = getSentinelStats();
    const savedMarkets = getSavedMarkets();
    
    // Calculate user-specific stats if address provided
    let userDisputes = disputes;
    let totalVotes = 0;
    let jurorReputation = 85; // Default
    let creatorScore = 80; // Default
    let totalRewards = 0;

    if (address) {
      // Filter disputes created by this user
      userDisputes = disputes.filter((d: Dispute) => d.creatorAddress.toLowerCase() === address.toLowerCase());
      
      // Count votes (in real app, would track in separate votes storage)
      totalVotes = disputes.filter((d: Dispute) => d.votes && d.votes.length > 0).length;
      
      // Get juror info if exists
      const juror = getJurorProfile(address);
      if (juror) {
        jurorReputation = juror.reputation;
        totalRewards = 0; // Would calculate from vote history
      }
    }

    const activeDisputes = userDisputes.filter((d: Dispute) => d.status === "voting" || d.status === "under_review").length;
    const resolvedDisputes = userDisputes.filter((d: Dispute) => d.status === "resolved").length;
    const pendingVotes = activeDisputes; // Simplification

    return {
      totalDisputes: userDisputes.length,
      activeDisputes,
      resolvedDisputes,
      totalVotes,
      pendingVotes,
      totalRewards,
      pendingRewards: Math.round(totalRewards * 0.15),
      jurorReputation,
      creatorScore,
    };
  } catch (error) {
    console.error("Error calculating dashboard stats:", error);
    return {
      totalDisputes: 0,
      activeDisputes: 0,
      resolvedDisputes: 0,
      totalVotes: 0,
      pendingVotes: 0,
      totalRewards: 0,
      pendingRewards: 0,
      jurorReputation: 0,
      creatorScore: 0,
    };
  }
}

export function getUserActivity(address?: string): UserActivity[] {
  if (typeof window === "undefined") return [];
  
  try {
    // In real app, would filter by address
    // For now, return mock data
    const { MOCK_USER_ACTIVITY } = require("@/lib/constants/mockData");
    return MOCK_USER_ACTIVITY;
  } catch (error) {
    console.error("Error getting user activity:", error);
    return [];
  }
}

export function getQuickActions(): QuickAction[] {
  if (typeof window === "undefined") return [];
  
  try {
    const { MOCK_QUICK_ACTIONS } = require("@/lib/constants/mockData");
    return MOCK_QUICK_ACTIONS;
  } catch (error) {
    console.error("Error getting quick actions:", error);
    return [];
  }
}

// ===== Profile Functions =====
export function getUserProfile(address: string): UserProfile | null {
  if (typeof window === "undefined") return null;
  
  try {
    const stats = getDashboardStats(address);
    const disputes = getSavedDisputes().filter(
      (d: Dispute) => d.creatorAddress.toLowerCase() === address.toLowerCase()
    );
    const juror = getJurorProfile(address);

    return {
      address,
      displayName: `User ${address.slice(0, 6)}`,
      joinedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 90 days ago
      lastActive: new Date(),
      creatorReputation: stats.creatorScore,
      jurorReputation: stats.jurorReputation,
      totalRewardsEarned: stats.totalRewards,
      disputesCreated: disputes.length,
      disputesWon: disputes.filter((d: Dispute) => d.status === "resolved").length,
      disputesLost: 0,
      totalVotes: stats.totalVotes,
      correctVotes: juror ? juror.correctVotes : 0,
      votingAccuracy: juror ? juror.accuracy : 0,
      currentStake: juror ? juror.stake.amount : 0,
      badges: [],
    };
  } catch (error) {
    console.error("Error getting user profile:", error);
    return null;
  }
}

export function getUserBadges(address: string): UserBadge[] {
  if (typeof window === "undefined") return [];
  
  try {
    const profile = getUserProfile(address);
    if (!profile) return [];

    const badges: UserBadge[] = [];

    // Award badges based on achievements
    if (profile.disputesCreated >= 50) {
      badges.push({
        id: "dispute_master",
        name: "Dispute Master",
        description: "Created 50+ disputes",
        icon: "Trophy",
        rarity: "epic",
        earnedAt: new Date(),
      });
    }
    
    if (profile.disputesWon >= 30) {
      badges.push({
        id: "truth_seeker",
        name: "Truth Seeker",
        description: "Won 30+ disputes",
        icon: "Target",
        rarity: "rare",
        earnedAt: new Date(),
      });
    }

    if (profile.votingAccuracy >= 90) {
      badges.push({
        id: "accurate_juror",
        name: "Accurate Juror",
        description: "90%+ voting accuracy",
        icon: "CheckCircle",
        rarity: "legendary",
        earnedAt: new Date(),
      });
    }

    return badges;
  } catch (error) {
    console.error("Error getting user badges:", error);
    return [];
  }
}

// ===== Rewards Functions =====
export function getUserRewards(address: string): UserRewards {
  if (typeof window === "undefined") {
    return {
      address,
      totalEarned: [],
      pendingRewards: [],
      claimableRewards: [],
      lifetimeValueUSD: 0,
      disputeRewards: 0,
      jurorRewards: 0,
      creatorRewards: 0,
      sentinelRewards: 0,
    };
  }

  try {
    const profile = getUserProfile(address);
    if (!profile) {
      return {
        address,
        totalEarned: [],
        pendingRewards: [],
        claimableRewards: [],
        lifetimeValueUSD: 0,
        disputeRewards: 0,
        jurorRewards: 0,
        creatorRewards: 0,
        sentinelRewards: 0,
      };
    }

    const totalTokens = profile.totalRewardsEarned;
    const tokenValue = totalTokens * 2.5; // $2.50 per token

    const adjToken = {
      symbol: "ADJ",
      name: "Adjudica",
      amount: totalTokens,
      valueUSD: tokenValue,
    };

    const pendingToken = {
      symbol: "ADJ",
      name: "Adjudica",
      amount: Math.round(totalTokens * 0.15),
      valueUSD: Math.round(totalTokens * 0.15) * 2.5,
    };

    return {
      address,
      totalEarned: [adjToken],
      pendingRewards: [pendingToken],
      claimableRewards: [],
      lifetimeValueUSD: tokenValue,
      disputeRewards: Math.round(totalTokens * 0.4),
      jurorRewards: Math.round(totalTokens * 0.3),
      creatorRewards: Math.round(totalTokens * 0.2),
      sentinelRewards: Math.round(totalTokens * 0.1),
    };
  } catch (error) {
    console.error("Error getting user rewards:", error);
    return {
      address,
      totalEarned: [],
      pendingRewards: [],
      claimableRewards: [],
      lifetimeValueUSD: 0,
      disputeRewards: 0,
      jurorRewards: 0,
      creatorRewards: 0,
      sentinelRewards: 0,
    };
  }
}

export function getLeaderboard(): LeaderboardEntry[] {
  if (typeof window === "undefined") return [];
  
  try {
    const { MOCK_LEADERBOARD } = require("@/lib/constants/mockData");
    return MOCK_LEADERBOARD;
  } catch (error) {
    console.error("Error getting leaderboard:", error);
    return [];
  }
}

export function getWorthinessScore(address: string): WorthinessScore {
  if (typeof window === "undefined") {
    return {
      overall: 0,
      disputeQuality: 0,
      communityImpact: 0,
      accuracy: 0,
      participation: 0,
      aiEvaluation: "",
      lastUpdated: new Date(),
    };
  }

  try {
    const { MOCK_WORTHINESS_SCORE } = require("@/lib/constants/mockData");
    // In real app, would calculate per user
    return MOCK_WORTHINESS_SCORE;
  } catch (error) {
    console.error("Error getting worthiness score:", error);
    return {
      overall: 0,
      disputeQuality: 0,
      communityImpact: 0,
      accuracy: 0,
      participation: 0,
      aiEvaluation: "",
      lastUpdated: new Date(),
    };
  }
}
