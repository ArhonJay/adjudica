"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@/hooks/useWallet";
import {
  BarChart3,
  TrendingUp,
  Award,
  AlertCircle,
  Activity,
  Store,
  MessageSquare,
  Shield,
  Vote,
  Plus,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getDashboardStats,
  getUserActivity,
  getQuickActions,
  getSentinelStats,
} from "@/lib/storage/localStorage";
import type { DashboardStats, UserActivity, QuickAction } from "@/types/dashboard";
import type { SentinelStats } from "@/types/sentinel";

const iconMap: Record<string, React.ElementType> = {
  MessageSquare,
  Vote,
  Store,
  Shield,
};

export default function DashboardPage() {
  const { address, isConnected } = useWallet();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [quickActions, setQuickActions] = useState<QuickAction[]>([]);
  const [sentinelStats, setSentinelStats] = useState<SentinelStats | null>(null);

  useEffect(() => {
    if (isConnected && address) {
      setStats(getDashboardStats(address));
      setActivities(getUserActivity(address));
      setQuickActions(getQuickActions());
      setSentinelStats(getSentinelStats());
    }
  }, [address, isConnected]);

  if (!isConnected) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>Connect Your Wallet</CardTitle>
            <CardDescription>
              Please connect your wallet to view your dashboard
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Disputes",
      value: stats?.totalDisputes || 0,
      icon: MessageSquare,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Active Disputes",
      value: stats?.activeDisputes || 0,
      icon: Activity,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Total Votes",
      value: stats?.totalVotes || 0,
      icon: Vote,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Juror Reputation",
      value: stats?.jurorReputation || 0,
      icon: Award,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Total Rewards",
      value: `${stats?.totalRewards || 0} ADJ`,
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Sentinel Alerts",
      value: sentinelStats?.totalAlerts || 0,
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, {address?.slice(0, 6)}...{address?.slice(-4)}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{card.title}</p>
                    <p className="text-2xl font-bold mt-2">{card.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${card.bgColor}`}>
                    <Icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>Get started with common tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = iconMap[action.icon] || MessageSquare;
              return (
                <a
                  key={action.id}
                  href={action.href}
                  className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  <div className={`p-2 rounded-lg bg-${action.color}-50`}>
                    <Icon className={`w-5 h-5 text-${action.color}-600`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{action.title}</h3>
                    <p className="text-xs text-gray-600 mt-1">{action.description}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tabs: Activity & Sentinel */}
      <Tabs defaultValue="activity" className="space-y-4">
        <TabsList>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="sentinel">Sentinel Summary</TabsTrigger>
        </TabsList>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest actions and events</CardDescription>
            </CardHeader>
            <CardContent>
              {activities.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No recent activity</p>
              ) : (
                <div className="space-y-4">
                  {activities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg"
                    >
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Activity className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{activity.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span>{new Date(activity.timestamp).toLocaleString()}</span>
                          {activity.amount && (
                            <span className="font-semibold text-green-600">
                              +{activity.amount} ADJ
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sentinel">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Sentinel Summary
              </CardTitle>
              <CardDescription>AI-powered monitoring system status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-gray-600">Active Monitors</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">
                    {sentinelStats?.activeMonitors || 0}
                  </p>
                </div>
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <p className="text-sm text-gray-600">Total Alerts</p>
                  <p className="text-2xl font-bold text-orange-600 mt-1">
                    {sentinelStats?.totalAlerts || 0}
                  </p>
                </div>
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-gray-600">Critical Alerts</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">
                    {sentinelStats?.criticalAlerts || 0}
                  </p>
                </div>
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <p className="text-sm text-gray-600">Auto-Disputes</p>
                  <p className="text-2xl font-bold text-purple-600 mt-1">
                    {sentinelStats?.autoDisputesCreated || 0}
                  </p>
                </div>
              </div>
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">System Uptime</p>
                    <p className="text-lg font-bold text-blue-600 mt-1">
                      {sentinelStats?.uptime || 99.9}%
                    </p>
                  </div>
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
