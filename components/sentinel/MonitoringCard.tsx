"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SentinelMonitor } from "@/types/sentinel";
import { Activity, Pause, Play, Settings } from "lucide-react";

interface MonitoringCardProps {
  monitor: SentinelMonitor;
  onToggleStatus?: (monitorId: string) => void;
  onConfigure?: (monitorId: string) => void;
}

export function MonitoringCard({ monitor, onToggleStatus, onConfigure }: MonitoringCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "paused":
        return "bg-yellow-100 text-yellow-700";
      case "inactive":
        return "bg-gray-100 text-gray-700";
      case "error":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const timeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <Card className="bg-white border border-gray-200 p-5">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
              {monitor.marketTitle}
            </h3>
            <p className="text-sm text-gray-600">
              Market ID: {monitor.marketId}
            </p>
          </div>
          <Badge className={getStatusColor(monitor.status)}>
            {monitor.status}
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
            <div className="text-xs text-gray-600 mb-1">Events Detected</div>
            <div className="text-lg font-bold text-gray-900">{monitor.eventsDetected}</div>
          </div>
          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
            <div className="text-xs text-gray-600 mb-1">Alerts Triggered</div>
            <div className="text-lg font-bold text-orange-700">{monitor.alertsTriggered}</div>
          </div>
        </div>

        {/* Monitoring Info */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Check Interval</span>
            <span className="text-gray-900 font-medium">{monitor.checkInterval} min</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Last Checked</span>
            <span className="text-gray-900 font-medium">{timeAgo(monitor.lastChecked)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Auto-Dispute</span>
            <Badge
              variant="outline"
              className={
                monitor.config.autoDisputeEnabled
                  ? "border-green-300 text-green-700 bg-green-50"
                  : "border-gray-300 text-gray-700 bg-gray-50"
              }
            >
              {monitor.config.autoDisputeEnabled ? "Enabled" : "Disabled"}
            </Badge>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t border-gray-200">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggleStatus?.(monitor.id)}
            className="flex-1 border-gray-300 text-gray-900 hover:bg-gray-50 hover:text-gray-900"
          >
            {monitor.status === "active" ? (
              <>
                <Pause className="w-3.5 h-3.5 mr-1.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 mr-1.5" />
                Resume
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onConfigure?.(monitor.id)}
            className="flex-1 border-gray-300 text-gray-900 hover:bg-gray-50 hover:text-gray-900"
          >
            <Settings className="w-3.5 h-3.5 mr-1.5" />
            Configure
          </Button>
        </div>

        {/* Status Indicator */}
        {monitor.status === "active" && (
          <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 px-3 py-2 rounded border border-green-200">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>Actively monitoring market 24/7</span>
          </div>
        )}
      </div>
    </Card>
  );
}
