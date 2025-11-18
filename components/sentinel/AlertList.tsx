"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert } from "@/types/sentinel";
import { AlertTriangle, CheckCircle, Clock, ExternalLink, Eye, X } from "lucide-react";

interface AlertListProps {
  alerts: Alert[];
  onReview?: (alertId: string) => void;
  onDismiss?: (alertId: string) => void;
}

export function AlertList({ alerts, onReview, onDismiss }: AlertListProps) {
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-300";
      case "high":
        return "bg-orange-100 text-orange-700 border-orange-300";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "low":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "info":
        return "bg-gray-100 text-gray-700 border-gray-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-700";
      case "reviewing":
        return "bg-yellow-100 text-yellow-700";
      case "resolved":
        return "bg-green-100 text-green-700";
      case "dismissed":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getEventTypeLabel = (type: string) => {
    return type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const timeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  if (alerts.length === 0) {
    return (
      <Card className="bg-white border border-gray-200 p-8">
        <div className="text-center">
          <CheckCircle className="w-12 h-12 mx-auto text-green-600 mb-3" />
          <p className="text-gray-900 font-medium mb-1">All Clear</p>
          <p className="text-sm text-gray-600">No active alerts detected</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => {
        const isExpanded = expandedAlert === alert.id;
        
        return (
          <Card
            key={alert.id}
            className={`bg-white border-2 transition-all ${
              isExpanded ? "border-purple-300" : "border-gray-200"
            }`}
          >
            <div className="p-4">
              {/* Alert Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <AlertTriangle
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      alert.event.severity === "critical" || alert.event.severity === "high"
                        ? "text-red-600"
                        : "text-orange-600"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge className={getSeverityColor(alert.event.severity)}>
                        {alert.event.severity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className="border-gray-300 text-gray-700">
                        {getEventTypeLabel(alert.event.type)}
                      </Badge>
                      <Badge className={getStatusColor(alert.status)}>
                        {alert.status}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {alert.event.marketTitle}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {alert.event.description}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpandedAlert(isExpanded ? null : alert.id)}
                  className="text-gray-600 hover:text-gray-900"
                >
                  {isExpanded ? <X className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>

              {/* Quick Info */}
              <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {timeAgo(alert.event.detectedAt)}
                </div>
                <div>AI Confidence: {alert.event.aiConfidence}%</div>
                {alert.event.autoDisputeTriggered && (
                  <Badge className="bg-purple-100 text-purple-700 border-purple-300">
                    Auto-Dispute Created
                  </Badge>
                )}
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="pt-3 border-t border-gray-200 space-y-3">
                  {/* Evidence */}
                  {alert.event.evidenceUrls.length > 0 && (
                    <div>
                      <div className="text-sm font-medium text-gray-900 mb-2">
                        Evidence ({alert.event.evidenceUrls.length})
                      </div>
                      <div className="space-y-1">
                        {alert.event.evidenceUrls.map((url, index) => (
                          <a
                            key={index}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 hover:underline"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            {url}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bond Info */}
                  {alert.event.bondAmount && (
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                      <div className="text-sm text-purple-900">
                        <span className="font-medium">Bond Posted:</span> $
                        {alert.event.bondAmount.toLocaleString()}
                      </div>
                    </div>
                  )}

                  {/* Actions Taken */}
                  {alert.actions.length > 0 && (
                    <div>
                      <div className="text-sm font-medium text-gray-900 mb-2">
                        Actions Taken ({alert.actions.length})
                      </div>
                      <div className="space-y-2">
                        {alert.actions.map((action) => (
                          <div
                            key={action.id}
                            className="text-sm p-2 bg-gray-50 border border-gray-200 rounded"
                          >
                            <div className="flex justify-between mb-1">
                              <span className="font-medium text-gray-900">
                                {getEventTypeLabel(action.type)}
                              </span>
                              <span className="text-gray-600">
                                {timeAgo(action.timestamp)}
                              </span>
                            </div>
                            <div className="text-gray-600">{action.details}</div>
                            {action.disputeId && (
                              <div className="text-blue-600 mt-1">
                                Dispute ID: {action.disputeId}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {alert.status === "new" && (
                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        onClick={() => onReview?.(alert.id)}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                      >
                        Review Alert
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDismiss?.(alert.id)}
                        className="flex-1 border-gray-300 text-gray-900 hover:bg-gray-50 hover:text-gray-900"
                      >
                        Dismiss
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
