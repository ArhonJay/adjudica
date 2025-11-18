export interface RewardToken {
  symbol: string;
  name: string;
  amount: number;
  valueUSD: number;
  icon?: string;
}

export interface UserRewards {
  address: string;
  totalEarned: RewardToken[];
  pendingRewards: RewardToken[];
  claimableRewards: RewardToken[];
  lifetimeValueUSD: number;
  
  // Breakdown by source
  disputeRewards: number;
  jurorRewards: number;
  creatorRewards: number;
  sentinelRewards: number;
}

export interface WorthinessScore {
  overall: number; // 0-100
  disputeQuality: number;
  communityImpact: number;
  accuracy: number;
  participation: number;
  aiEvaluation: string;
  lastUpdated: Date;
}

export interface LeaderboardEntry {
  rank: number;
  address: string;
  displayName?: string;
  score: number;
  totalRewards: number;
  disputesCreated: number;
  successRate: number;
  badges: string[];
  trending: 'up' | 'down' | 'stable';
}

export interface RewardDistribution {
  eventType: string;
  amount: number;
  token: string;
  timestamp: Date;
  reason: string;
  disputeId?: string;
}
