export interface DashboardStats {
  totalDisputes: number;
  activeDisputes: number;
  resolvedDisputes: number;
  totalVotes: number;
  pendingVotes: number;
  totalRewards: number;
  pendingRewards: number;
  jurorReputation: number;
  creatorScore: number;
}

export interface UserActivity {
  id: string;
  type: 'dispute_created' | 'vote_cast' | 'reward_earned' | 'stake_added' | 'alert_triggered';
  title: string;
  description: string;
  timestamp: Date;
  amount?: number;
  disputeId?: string;
  metadata?: Record<string, any>;
}

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
}

export interface SentinelSummary {
  activeMonitors: number;
  alertsToday: number;
  criticalAlerts: number;
  autoDisputesCreated: number;
  lastActivity: Date;
}
