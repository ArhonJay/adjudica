export interface UserProfile {
  address: string;
  displayName?: string;
  joinedAt: Date;
  lastActive: Date;
  bio?: string;
  
  // Dispute Creator Stats
  disputesCreated: number;
  disputesWon: number;
  disputesLost: number;
  creatorReputation: number;
  
  // Juror Stats
  jurorReputation: number;
  totalVotes: number;
  correctVotes: number;
  votingAccuracy: number;
  
  // Financial Stats
  totalRewardsEarned: number;
  currentStake: number;
  
  // Achievements
  badges: UserBadge[];
}

export interface UserBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface DisputeHistory {
  id: string;
  disputeId: string;
  marketTitle: string;
  role: 'creator' | 'juror' | 'voter';
  action: string;
  outcome: 'won' | 'lost' | 'pending';
  reward?: number;
  timestamp: Date;
}

export interface ReputationBreakdown {
  category: string;
  score: number;
  maxScore: number;
  description: string;
}
