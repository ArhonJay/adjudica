"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MonitorConfig } from "@/types/sentinel";
import { Settings } from "lucide-react";

interface MonitorConfigProps {
  initialConfig?: MonitorConfig;
  onSave?: (config: MonitorConfig) => void;
}

export function MonitorConfigPanel({ initialConfig, onSave }: MonitorConfigProps) {
  const [config, setConfig] = useState<MonitorConfig>(
    initialConfig || {
      priceAnomalyThreshold: 10,
      volumeAnomalyThreshold: 50,
      dataSourceChecks: true,
      resolutionCriteriaMonitoring: true,
      autoDisputeEnabled: false,
      autoBondAmount: 500,
      notificationEnabled: true,
    }
  );

  const handleSave = () => {
    if (onSave) {
      onSave(config);
    }
    alert("Configuration saved successfully!");
  };

  return (
    <Card className="bg-white border border-gray-200 p-6">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-gray-700" />
          <h3 className="text-lg font-semibold text-gray-900">Monitoring Configuration</h3>
        </div>

        <div className="space-y-4">
          {/* Price Anomaly Threshold */}
          <div>
            <Label htmlFor="price-threshold" className="text-gray-900">
              Price Anomaly Threshold (%)
            </Label>
            <Input
              id="price-threshold"
              type="number"
              value={config.priceAnomalyThreshold}
              onChange={(e) =>
                setConfig({ ...config, priceAnomalyThreshold: parseFloat(e.target.value) })
              }
              className="bg-white border-gray-300 text-gray-900"
              min="1"
              max="100"
            />
            <p className="text-xs text-gray-500 mt-1">
              Trigger alert when price changes by this percentage
            </p>
          </div>

          {/* Volume Anomaly Threshold */}
          <div>
            <Label htmlFor="volume-threshold" className="text-gray-900">
              Volume Anomaly Threshold (%)
            </Label>
            <Input
              id="volume-threshold"
              type="number"
              value={config.volumeAnomalyThreshold}
              onChange={(e) =>
                setConfig({ ...config, volumeAnomalyThreshold: parseFloat(e.target.value) })
              }
              className="bg-white border-gray-300 text-gray-900"
              min="1"
              max="500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Trigger alert when volume increases by this percentage
            </p>
          </div>

          {/* Data Source Checks */}
          <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded">
            <div>
              <div className="font-medium text-gray-900">Data Source Monitoring</div>
              <p className="text-xs text-gray-600">Monitor data source availability and integrity</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setConfig({ ...config, dataSourceChecks: !config.dataSourceChecks })}
              className={
                config.dataSourceChecks
                  ? "bg-green-100 text-green-700 border-green-300 hover:bg-green-200"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100"
              }
            >
              {config.dataSourceChecks ? "Enabled" : "Disabled"}
            </Button>
          </div>

          {/* Resolution Criteria Monitoring */}
          <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded">
            <div>
              <div className="font-medium text-gray-900">Resolution Criteria Monitoring</div>
              <p className="text-xs text-gray-600">Verify market resolution follows stated criteria</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setConfig({
                  ...config,
                  resolutionCriteriaMonitoring: !config.resolutionCriteriaMonitoring,
                })
              }
              className={
                config.resolutionCriteriaMonitoring
                  ? "bg-green-100 text-green-700 border-green-300 hover:bg-green-200"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100"
              }
            >
              {config.resolutionCriteriaMonitoring ? "Enabled" : "Disabled"}
            </Button>
          </div>

          {/* Auto-Dispute */}
          <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-purple-900">Auto-Dispute Creation</div>
                <p className="text-xs text-purple-700">
                  Automatically create disputes when critical issues detected
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setConfig({ ...config, autoDisputeEnabled: !config.autoDisputeEnabled })
                }
                className={
                  config.autoDisputeEnabled
                    ? "bg-purple-100 text-purple-700 border-purple-300 hover:bg-purple-200 hover:text-purple-700"
                    : "border-purple-300 text-purple-700 hover:bg-purple-100 hover:text-purple-700"
                }
              >
                {config.autoDisputeEnabled ? "Enabled" : "Disabled"}
              </Button>
            </div>

            {config.autoDisputeEnabled && (
              <div>
                <Label htmlFor="bond-amount" className="text-purple-900">
                  Auto-Bond Amount (USD)
                </Label>
                <Input
                  id="bond-amount"
                  type="number"
                  value={config.autoBondAmount}
                  onChange={(e) =>
                    setConfig({ ...config, autoBondAmount: parseFloat(e.target.value) })
                  }
                  className="bg-white border-purple-300 text-gray-900"
                  min="100"
                  step="100"
                />
                <p className="text-xs text-purple-700 mt-1">
                  Bond amount for automatically created disputes
                </p>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded">
            <div>
              <div className="font-medium text-gray-900">Alert Notifications</div>
              <p className="text-xs text-gray-600">Receive notifications for detected issues</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setConfig({ ...config, notificationEnabled: !config.notificationEnabled })
              }
              className={
                config.notificationEnabled
                  ? "bg-green-100 text-green-700 border-green-300 hover:bg-green-200 hover:text-green-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-gray-700"
              }
            >
              {config.notificationEnabled ? "Enabled" : "Disabled"}
            </Button>
          </div>

          {/* Save Button */}
          <Button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
          >
            Save Configuration
          </Button>
        </div>
      </div>
    </Card>
  );
}
