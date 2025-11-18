export type MonitorStatus = 'active' | 'paused' | 'inactive' | 'error';

export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type MonitoringEventType = 
  | 'price_anomaly'
  | 'resolution_discrepancy'
  | 'manipulation_detected'
  | 'data_source_failure'
  | 'unusual_volume'
  | 'criteria_violation';

export interface MonitoringEvent {
  id: string;
  type: MonitoringEventType;
  marketId: string;
  marketTitle: string;
  detectedAt: Date;
  severity: AlertSeverity;
  description: string;
  aiConfidence: number; // 0-100
  evidenceUrls: string[];
  autoDisputeTriggered: boolean;
  bondAmount?: number;
}

export interface Alert {
  id: string;
  event: MonitoringEvent;
  status: 'new' | 'reviewing' | 'resolved' | 'dismissed';
  createdAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  actions: AlertAction[];
}

export interface AlertAction {
  id: string;
  type: 'dispute_created' | 'notification_sent' | 'manual_review' | 'dismissed';
  timestamp: Date;
  details: string;
  disputeId?: string;
}

export interface SentinelMonitor {
  id: string;
  marketId: string;
  marketTitle: string;
  status: MonitorStatus;
  monitoringStarted: Date;
  lastChecked: Date;
  checkInterval: number; // minutes
  config: MonitorConfig;
  eventsDetected: number;
  alertsTriggered: number;
}

export interface MonitorConfig {
  priceAnomalyThreshold: number; // percentage
  volumeAnomalyThreshold: number; // percentage
  dataSourceChecks: boolean;
  resolutionCriteriaMonitoring: boolean;
  autoDisputeEnabled: boolean;
  autoBondAmount: number;
  notificationEnabled: boolean;
}

export interface SentinelStats {
  totalMonitors: number;
  activeMonitors: number;
  totalAlerts: number;
  criticalAlerts: number;
  autoDisputesCreated: number;
  uptime: number; // percentage
}
