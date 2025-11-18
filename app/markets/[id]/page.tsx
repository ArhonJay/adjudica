"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  ExternalLink,
  TrendingUp,
  Clock,
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Calendar,
  DollarSign,
} from "lucide-react";
import { MOCK_MARKETS } from "@/lib/constants/mockData";
import { Market } from "@/types/market";
import { isMarketSaved, saveMarket, removeSavedMarket } from "@/lib/storage/localStorage";

export default function MarketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const marketId = params?.id as string;

  const [market, setMarket] = useState<Market | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const foundMarket = MOCK_MARKETS.find((m) => m.id === marketId);
    if (foundMarket) {
      setMarket(foundMarket);
      setIsSaved(isMarketSaved(foundMarket.id));
    }
  }, [marketId]);

  if (!market) {
    return (
      <div className="py-8 px-6 max-w-7xl mx-auto">
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">Market not found</p>
          <Link href="/markets">
            <Button className="mt-4" variant="outline">
              Back to Markets
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSaveToggle = () => {
    if (isSaved) {
      removeSavedMarket(market.id);
      setIsSaved(false);
    } else {
      saveMarket(market);
      setIsSaved(true);
    }
  };

  const getStatusColor = (status: Market["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "closed":
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      case "disputed":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "resolved":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    }
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `$${(volume / 1000000).toFixed(2)}M`;
    }
    if (volume >= 1000) {
      return `$${(volume / 1000).toFixed(0)}K`;
    }
    return `$${volume}`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const daysUntilClose = Math.ceil(
    (market.closeDate - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="py-8 px-6 space-y-8 max-w-7xl mx-auto">
      {/* Back button */}
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {/* Header Card */}
      <Card className="p-8 bg-gradient-to-br from-[#2F1942] to-[#5F2F7B] border-[#B46B83]/30 shadow-lg">
        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white mb-4">
                {market.title}
              </h1>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className={getStatusColor(market.status)}>
                  {market.status.toUpperCase()}
                </Badge>
                <Badge className="bg-[#B46B83]/20 text-[#B46B83] border-[#B46B83]/30">
                  {market.category}
                </Badge>
                {market.disputeCount > 0 && (
                  <Badge className="bg-red-500/20 text-red-400 border-red-500/30 flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    {market.disputeCount} Disputes
                  </Badge>
                )}
              </div>
              <p className="text-gray-300 leading-relaxed">{market.description}</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleSaveToggle}
                className="border-[#B46B83]/30 hover:bg-[#B46B83]/20"
              >
                {isSaved ? (
                  <BookmarkCheck className="h-5 w-5 text-[#B46B83]" />
                ) : (
                  <Bookmark className="h-5 w-5" />
                )}
              </Button>
              <Button
                variant="outline"
                size="icon"
                asChild
                className="border-[#B46B83]/30 hover:bg-[#B46B83]/20"
              >
                <a
                  href={market.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View on Polymarket"
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#2F1942]/50 rounded-lg p-4 border border-[#8C4E82]/20">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-[#B46B83]" />
                <span className="text-xs text-gray-400">Total Volume</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatVolume(market.totalVolume)}
              </div>
            </div>
            <div className="bg-[#2F1942]/50 rounded-lg p-4 border border-[#8C4E82]/20">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-[#B46B83]" />
                <span className="text-xs text-gray-400">Liquidity</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatVolume(market.totalLiquidity)}
              </div>
            </div>
            <div className="bg-[#2F1942]/50 rounded-lg p-4 border border-[#8C4E82]/20">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-[#B46B83]" />
                <span className="text-xs text-gray-400">Created</span>
              </div>
              <div className="text-sm font-bold text-white">
                {formatDate(market.createdAt)}
              </div>
            </div>
            <div className="bg-[#2F1942]/50 rounded-lg p-4 border border-[#8C4E82]/20">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-[#B46B83]" />
                <span className="text-xs text-gray-400">
                  {market.status === "active" ? "Closes in" : "Closed"}
                </span>
              </div>
              <div className="text-sm font-bold text-white">
                {market.status === "active"
                  ? `${daysUntilClose} days`
                  : formatDate(market.closeDate)}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Market Options */}
      <Card className="p-8 bg-[#2F1942]/60 border-[#B46B83]/30">
        <h2 className="text-2xl font-bold text-white mb-6">Market Options</h2>
        <div className="space-y-4">
          {market.options.map((option) => (
            <div
              key={option.id}
              className="p-6 bg-[#2F1942]/50 rounded-lg border border-[#8C4E82]/20"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">{option.name}</h3>
                <div className="text-3xl font-bold text-[#B46B83]">
                  {option.price}¢
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Volume</span>
                <span className="text-white font-medium">
                  {formatVolume(option.volume)}
                </span>
              </div>
              <div className="mt-3 bg-[#2F1942]/50 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-[#B46B83] to-[#8C4E82] h-2 rounded-full"
                  style={{ width: `${option.price}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="analysis" className="space-y-6">
        <TabsList className="bg-[#2F1942]/60 border border-[#B46B83]/30">
          <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
          <TabsTrigger value="resolution">Resolution Details</TabsTrigger>
          <TabsTrigger value="disputes">Disputes</TabsTrigger>
        </TabsList>

        <TabsContent value="analysis">
          <Card className="p-8 bg-[#2F1942]/60 border-[#B46B83]/30">
            <div className="text-center py-12">
              <Sparkles className="h-12 w-12 text-[#B46B83] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                No AI Analysis Yet
              </h3>
              <p className="text-gray-400 mb-6">
                Analyze this market to identify potential disputes
              </p>
              <Link href={`/?market=${market.id}`}>
                <Button className="bg-gradient-to-r from-[#B46B83] to-[#8C4E82] hover:from-[#8C4E82] hover:to-[#5F2F7B]">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analyze Market
                </Button>
              </Link>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="resolution">
          <Card className="p-8 bg-[#2F1942]/60 border-[#B46B83]/30">
            {market.status === "resolved" && market.resolution ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Resolution
                  </h3>
                  <p className="text-gray-300">{market.resolution}</p>
                </div>
                {market.resolutionSource && (
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Source
                    </h3>
                    <a
                      href={market.resolutionSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B46B83] hover:text-white flex items-center gap-2"
                    >
                      {market.resolutionSource}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                )}
                {market.resolvedDate && (
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Resolved Date
                    </h3>
                    <p className="text-gray-300">{formatDate(market.resolvedDate)}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <Clock className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">
                  This market has not been resolved yet
                </p>
              </div>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="disputes">
          <Card className="p-8 bg-[#2F1942]/60 border-[#B46B83]/30">
            {market.disputeCount > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="h-6 w-6 text-yellow-400" />
                  <h3 className="text-xl font-semibold text-white">
                    {market.disputeCount} Active Dispute{market.disputeCount !== 1 ? "s" : ""}
                  </h3>
                </div>
                <p className="text-gray-400">
                  Dispute details would appear here in a full implementation
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400">No disputes for this market</p>
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
