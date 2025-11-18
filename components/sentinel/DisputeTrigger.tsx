"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, MonitoringEventType, AlertSeverity } from "@/types/sentinel";
import { Zap, CheckCircle, FileText } from "lucide-react";

interface DisputeTriggerProps {
  onTrigger?: (alert: Alert) => void;
}

export function DisputeTrigger({ onTrigger }: DisputeTriggerProps) {
  const [isTriggering, setIsTriggering] = useState(false);
  const [lastTriggered, setLastTriggered] = useState<Alert | null>(null);

  const simulateTrigger = () => {
    setIsTriggering(true);

    // Simulate AI detection delay
    setTimeout(() => {
      const mockAlert: Alert = {
        id: `alert_sim_${Date.now()}`,
        event: {
          id: `event_sim_${Date.now()}`,
          type: "price_anomaly" as MonitoringEventType,
          marketId: "1",
          marketTitle: "Will Bitcoin close above $100,000 on December 31, 2025?",
          detectedAt: new Date(),
          severity: "high" as AlertSeverity,
          description:
            "AI detected unusual price movement: 18% spike in 5 minutes. Market manipulation suspected based on trading pattern analysis.",
          aiConfidence: 92,
          evidenceUrls: [
            "https://example.com/price-analysis-ai.png",
            "https://example.com/trade-pattern-detection.json",
          ],
          autoDisputeTriggered: true,
          bondAmount: 750,
        },
        status: "new",
        createdAt: new Date(),
        actions: [
          {
            id: `action_sim_${Date.now()}`,
            type: "dispute_created",
            timestamp: new Date(),
            details: "Auto-dispute created with $750 bond based on AI analysis",
            disputeId: `dispute_auto_sim_${Date.now()}`,
          },
          {
            id: `action_sim_notify_${Date.now()}`,
            type: "notification_sent",
            timestamp: new Date(),
            details: "Alert notification sent to system administrators",
          },
        ],
      };

      setLastTriggered(mockAlert);
      if (onTrigger) {
        onTrigger(mockAlert);
      }
      setIsTriggering(false);
    }, 2000);
  };

  return (
    <Card className="bg-white border border-gray-200 p-6">
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Auto-Dispute Simulation</h3>
          </div>
          <p className="text-sm text-gray-600">
            Simulate event-based dispute trigger with AI-generated evidence
          </p>
        </div>

        {/* Simulation Info */}
        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg space-y-2">
          <div className="font-medium text-purple-900">How It Works:</div>
          <ul className="text-sm text-purple-700 space-y-1 list-disc list-inside">
            <li>AI continuously monitors market for anomalies</li>
            <li>Critical issues trigger automatic dispute creation</li>
            <li>Bond is automatically posted from treasury</li>
            <li>Evidence is collected and attached to dispute</li>
            <li>Notification sent to relevant parties</li>
          </ul>
        </div>

        {/* Trigger Button */}
        <Button
          onClick={simulateTrigger}
          disabled={isTriggering}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
        >
          {isTriggering ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Detecting & Processing...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 mr-2" />
              Simulate Auto-Dispute Trigger
            </>
          )}
        </Button>

        {/* Last Triggered Result */}
        {lastTriggered && (
          <div className="p-4 bg-green-50 border-2 border-green-300 rounded-lg space-y-3">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">Dispute Successfully Triggered!</span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Badge className="bg-orange-100 text-orange-700 border-orange-300">
                  {lastTriggered.event.severity.toUpperCase()}
                </Badge>
                <Badge className="bg-blue-100 text-blue-700 border-blue-300">
                  {lastTriggered.event.type.replace(/_/g, " ")}
                </Badge>
              </div>

              <div className="p-3 bg-white border border-green-200 rounded">
                <div className="font-medium text-gray-900 mb-1">AI Analysis</div>
                <p className="text-gray-700">{lastTriggered.event.description}</p>
                <div className="mt-2 text-xs text-gray-600">
                  AI Confidence: {lastTriggered.event.aiConfidence}%
                </div>
              </div>

              <div className="p-3 bg-white border border-green-200 rounded">
                <div className="font-medium text-gray-900 mb-1">Bond Posted</div>
                <p className="text-gray-700">
                  ${lastTriggered.event.bondAmount?.toLocaleString()} automatically deposited
                </p>
              </div>

              <div className="p-3 bg-white border border-green-200 rounded">
                <div className="font-medium text-gray-900 mb-2">
                  Evidence Collected ({lastTriggered.event.evidenceUrls.length})
                </div>
                <div className="space-y-1">
                  {lastTriggered.event.evidenceUrls.map((url, index) => (
                    <div key={index} className="flex items-center gap-2 text-blue-600">
                      <FileText className="w-3.5 h-3.5" />
                      <span className="text-xs truncate">{url}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-white border border-green-200 rounded">
                <div className="font-medium text-gray-900 mb-1">Actions Taken</div>
                <ul className="space-y-1 text-gray-700">
                  {lastTriggered.actions.map((action) => (
                    <li key={action.id} className="text-xs">
                      • {action.details}
                    </li>
                  ))}
                </ul>
              </div>

              {lastTriggered.actions.find((a) => a.disputeId) && (
                <div className="pt-2 border-t border-green-200">
                  <div className="text-xs text-green-700">
                    Dispute ID:{" "}
                    <span className="font-mono">
                      {lastTriggered.actions.find((a) => a.disputeId)?.disputeId}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Note */}
        <p className="text-xs text-gray-500 text-center">
          This is a simulation for demonstration purposes. In production, disputes are triggered
          automatically by AI monitoring.
        </p>
      </div>
    </Card>
  );
}
