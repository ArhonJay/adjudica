export type MarketStatus = "active" | "closed" | "disputed" | "resolved";

export type MarketCategory = 
  | "politics"
  | "crypto"
  | "sports"
  | "entertainment"
  | "science"
  | "business"
  | "other";

export interface MarketOption {
  id: string;
  name: string;
  price: number; // 0-100 representing probability percentage
  volume: number;
}

export interface Market {
  id: string;
  title: string;
  description: string;
  category: MarketCategory;
  status: MarketStatus;
  options: MarketOption[];
  totalVolume: number;
  totalLiquidity: number;
  createdAt: number;
  closeDate: number;
  resolvedDate?: number;
  resolution?: string;
  resolutionSource?: string;
  imageUrl?: string;
  url: string; // Polymarket URL
  disputeCount: number;
  creatorAddress: string;
}

export interface MarketFilters {
  category?: MarketCategory;
  status?: MarketStatus;
  searchQuery?: string;
  sortBy?: "volume" | "created" | "closing" | "liquidity";
  sortOrder?: "asc" | "desc";
}

export interface MarketAnalysisResult {
  marketId: string;
  analysisId: string;
  confidence: number;
  potentialDisputes: string[];
  evidenceSources: string[];
  reasoning: string;
  analyzedAt: number;
  modelUsed: string;
}

export interface SavedMarket extends Market {
  savedAt: number;
  notes?: string;
  tags?: string[];
  analyzed?: boolean;
  analysisResults?: MarketAnalysisResult[];
}
