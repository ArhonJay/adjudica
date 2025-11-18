"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MonitoringCard } from "@/components/sentinel/MonitoringCard";
import { AlertList } from "@/components/sentinel/AlertList";
import { MonitorConfigPanel } from "@/components/sentinel/MonitorConfig";
import { DisputeTrigger } from "@/components/sentinel/DisputeTrigger";
import { getSentinelStats, saveSentinelMonitor } from "@/lib/storage/localStorage";
import { MOCK_MONITORS, MOCK_ALERTS } from "@/lib/constants/mockData";
import { SentinelStats, Alert } from "@/types/sentinel";
import { Activity, Shield, AlertTriangle, Zap } from "lucide-react";

export default function SentinelPage() {
  const [stats, setStats] = useState<SentinelStats | null>(null);
  const [monitors, setMonitors] = useState(MOCK_MONITORS);
  const [alerts, setAlerts] = useState(MOCK_ALERTS);

  useEffect(() => {
    const sentinelStats = getSentinelStats();
    setStats(sentinelStats);
  }, []);

  const handleToggleMonitor = (monitorId: string) => {
    setMonitors((prev) =>
      prev.map((m) => {
        if (m.id === monitorId) {
          const updated = {
            ...m,
            status: m.status === "active" ? ("paused" as const) : ("active" as const),
            lastChecked: new Date(),
          };
          saveSentinelMonitor(updated);
          return updated;
        }
        return m;
      })
    );
  };

  const handleAlertTriggered = (alert: Alert) => {
    setAlerts((prev) => [alert, ...prev]);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Status */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Sentinel Monitoring</h1>
            <p className="text-gray-600">
              AI-powered 24/7 market surveillance and automated dispute detection
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 border-2 border-green-300 rounded-lg">
            <Activity className="w-5 h-5 text-green-700 animate-pulse" />
            <span className="font-semibold text-green-700">ACTIVE 24/7</span>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-100 rounded">
                <Shield className="w-5 h-5 text-blue-700" />
              </div>
              <div className="text-sm text-gray-600">Active Monitors</div>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats?.activeMonitors || 0}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              of {stats?.totalMonitors || 0} total
            </div>
          </Card>

          <Card className="bg-white border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-orange-100 rounded">
                <AlertTriangle className="w-5 h-5 text-orange-700" />
              </div>
              <div className="text-sm text-gray-600">Total Alerts</div>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats?.totalAlerts || 0}
            </div>
            <div className="text-xs text-red-600 mt-1">
              {stats?.criticalAlerts || 0} critical
            </div>
          </Card>

          <Card className="bg-white border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-purple-100 rounded">
                <Zap className="w-5 h-5 text-purple-700" />
              </div>
              <div className="text-sm text-gray-600">Auto-Disputes</div>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats?.autoDisputesCreated || 0}
            </div>
            <div className="text-xs text-gray-500 mt-1">automatically created</div>
          </Card>

          <Card className="bg-white border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-100 rounded">
                <Activity className="w-5 h-5 text-green-700" />
              </div>
              <div className="text-sm text-gray-600">System Uptime</div>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {stats?.uptime || 99.9}%
            </div>
            <div className="text-xs text-green-600 mt-1">operational</div>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="monitors" className="space-y-6">
          <TabsList className="bg-gray-100 border border-gray-200">
            <TabsTrigger value="monitors" className="data-[state=active]:bg-white">
              Active Monitors
            </TabsTrigger>
            <TabsTrigger value="alerts" className="data-[state=active]:bg-white">
              Alerts
            </TabsTrigger>
            <TabsTrigger value="auto-dispute" className="data-[state=active]:bg-white">
              Auto-Dispute
            </TabsTrigger>
            <TabsTrigger value="config" className="data-[state=active]:bg-white">
              Configuration
            </TabsTrigger>
          </TabsList>

          <TabsContent value="monitors" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {monitors.map((monitor) => (
                <MonitoringCard
                  key={monitor.id}
                  monitor={monitor}
                  onToggleStatus={handleToggleMonitor}
                  onConfigure={(id) => console.log("Configure", id)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="alerts">
            <AlertList
              alerts={alerts}
              onReview={(id) => console.log("Review alert", id)}
              onDismiss={(id) => console.log("Dismiss alert", id)}
            />
          </TabsContent>

          <TabsContent value="auto-dispute">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DisputeTrigger onTrigger={handleAlertTriggered} />
              
              <Card className="bg-white border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Event-Based Triggers
                </h3>
                <div className="space-y-3">
                  {[
                    { event: "Price Anomaly", enabled: true, threshold: "10%" },
                    { event: "Resolution Discrepancy", enabled: true, threshold: "N/A" },
                    { event: "Data Source Failure", enabled: false, threshold: "15min" },
                    { event: "Volume Spike", enabled: true, threshold: "50%" },
                    { event: "Manipulation Pattern", enabled: true, threshold: "AI 85%+" },
                  ].map((trigger, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded"
                    >
                      <div>
                        <div className="font-medium text-gray-900">{trigger.event}</div>
                        <div className="text-xs text-gray-600">
                          Threshold: {trigger.threshold}
                        </div>
                      </div>
                      <Badge
                        className={
                          trigger.enabled
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }
                      >
                        {trigger.enabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="config">
            <MonitorConfigPanel />
          </TabsContent>
        </Tabs>

        {/* Info Footer */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 p-6 mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            How Sentinel Protects Your Markets
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="font-medium text-gray-900 mb-2">Continuous Monitoring</div>
              <p className="text-sm text-gray-600">
                AI monitors all active markets 24/7, analyzing price movements, trading patterns,
                and data sources in real-time.
              </p>
            </div>
            <div>
              <div className="font-medium text-gray-900 mb-2">Instant Detection</div>
              <p className="text-sm text-gray-600">
                Advanced algorithms detect anomalies and potential issues within seconds,
                triggering alerts before problems escalate.
              </p>
            </div>
            <div>
              <div className="font-medium text-gray-900 mb-2">Automated Response</div>
              <p className="text-sm text-gray-600">
                Critical issues trigger automatic dispute creation with evidence collection and
                bond posting, ensuring rapid resolution.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
