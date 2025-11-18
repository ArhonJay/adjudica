export type JurorStatus = 'active' | 'inactive' | 'suspended';

export type VoteDecision = 'approve' | 'reject' | 'abstain';

export interface JurorStake {
  amount: number;
  lockedUntil: Date;
  totalStaked: number;
}

export interface JurorVote {
  id: string;
  disputeId: string;
  jurorAddress: string;
  decision: VoteDecision;
  reasoning: string;
  weight: number; // Based on stake amount
  timestamp: Date;
  evidence?: string[]; // URLs or IPFS hashes
}

export interface JurorProfile {
  address: string;
  status: JurorStatus;
  stake: JurorStake;
  reputation: number; // 0-100 score
  totalVotes: number;
  correctVotes: number; // Votes that aligned with final resolution
  accuracy: number; // Percentage of correct votes
  joinedAt: Date;
  lastActiveAt: Date;
}

export interface VotingStats {
  totalDisputes: number;
  activeDisputes: number;
  resolvedDisputes: number;
  pendingRewards: number;
  earnedRewards: number;
}
