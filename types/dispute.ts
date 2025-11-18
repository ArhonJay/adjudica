export type DisputeStatus = 
  | "pending" 
  | "under_review" 
  | "voting" 
  | "resolved" 
  | "rejected" 
  | "escalated";

export type DisputeType = 
  | "resolution_criteria" 
  | "market_manipulation" 
  | "incorrect_resolution" 
  | "data_source_error" 
  | "ambiguous_outcome" 
  | "other";

export type VoteOption = "agree" | "disagree" | "abstain";

export interface Evidence {
  id: string;
  type: "link" | "text" | "image" | "document";
  content: string;
  description?: string;
  submittedAt: number;
  submittedBy: string;
}

export interface Vote {
  id: string;
  voterAddress: string;
  option: VoteOption;
  weight: number;
  timestamp: number;
  reasoning?: string;
}

export interface Dispute {
  id: string;
  marketId: string;
  marketTitle: string;
  marketUrl: string;
  
  title: string;
  description: string;
  type: DisputeType;
  status: DisputeStatus;
  
  creatorAddress: string;
  createdAt: number;
  updatedAt: number;
  
  stakeAmount: number;
  bondRequired: number;
  
  evidence: Evidence[];
  
  votes: Vote[];
  votingEndsAt?: number;
  
  aiAnalysis?: {
    confidence: number;
    recommendation: "support" | "reject" | "uncertain";
    reasoning: string;
    analyzedAt: number;
    modelUsed: string;
  };
  
  resolution?: {
    outcome: "upheld" | "rejected";
    reasoning: string;
    resolvedAt: number;
    resolvedBy: string;
  };
}

export interface DisputeFilters {
  status?: DisputeStatus;
  type?: DisputeType;
  marketId?: string;
  searchQuery?: string;
  sortBy?: "created" | "updated" | "stake" | "votes";
  sortOrder?: "asc" | "desc";
}

export interface CreateDisputeInput {
  marketId: string;
  marketTitle: string;
  marketUrl: string;
  title: string;
  description: string;
  type: DisputeType;
  stakeAmount: number;
  evidence: Omit<Evidence, "id" | "submittedAt" | "submittedBy">[];
}

export interface SavedDispute extends Dispute {
  savedAt: number;
  notes?: string;
}
