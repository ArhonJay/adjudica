"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Market } from "@/types/market";
import { isMarketSaved, saveMarket, removeSavedMarket } from "@/lib/storage/localStorage";

interface MarketCardProps {
  market: Market;
}

export function MarketCard({ market }: MarketCardProps) {
  const [isSaved, setIsSaved] = useState(isMarketSaved(market.id));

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
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getCategoryColor = (category: Market["category"]) => {
    const colors: Record<Market["category"], string> = {
      politics: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      crypto: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      sports: "bg-green-500/20 text-green-400 border-green-500/30",
      entertainment: "bg-pink-500/20 text-pink-400 border-pink-500/30",
      science: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      business: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      other: "bg-gray-500/20 text-gray-400 border-gray-500/30",
    };
    return colors[category];
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `$${(volume / 1000000).toFixed(1)}M`;
    }
    if (volume >= 1000) {
      return `$${(volume / 1000).toFixed(0)}K`;
    }
    return `$${volume}`;
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const daysUntilClose = Math.ceil(
    (market.closeDate - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <Card className="p-5 bg-gradient-to-br from-[#2F1942] to-[#5F2F7B] border-[#B46B83]/30 hover:border-[#B46B83]/50 transition-colors">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <Link href={`/markets/${market.id}`} className="flex-1">
            <h3 className="text-base font-semibold text-white hover:text-[#B46B83] transition-colors line-clamp-2">
              {market.title}
            </h3>
          </Link>
          <button
            onClick={handleSaveToggle}
            className="flex-shrink-0 text-xs px-2 py-1 rounded hover:bg-[#B46B83]/20 transition-colors"
          >
            {isSaved ? (
              <span className="text-[#B46B83]">Saved</span>
            ) : (
              <span className="text-gray-400">Save</span>
            )}
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 text-xs">
          <span className={`px-2 py-0.5 rounded ${getStatusColor(market.status)}`}>
            {market.status}
          </span>
          <span className={`px-2 py-0.5 rounded ${getCategoryColor(market.category)}`}>
            {market.category}
          </span>
          {market.disputeCount > 0 && (
            <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30">
              {market.disputeCount} disputes
            </span>
          )}
        </div>

        {/* Options/Prices */}
        <div className="space-y-2">
          {market.options.map((option) => (
            <div
              key={option.id}
              className="flex items-center justify-between p-3 bg-[#2F1942]/50 rounded border border-[#8C4E82]/20"
            >
              <span className="text-sm text-gray-300">{option.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-base font-semibold text-white">
                  {option.price}¢
                </span>
                <span className="text-xs text-gray-400">
                  {formatVolume(option.volume)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#8C4E82]/20 text-sm">
          <div>
            <div className="text-xs text-gray-400 mb-1">Volume</div>
            <div className="font-semibold text-white">
              {formatVolume(market.totalVolume)}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-400 mb-1">
              {market.status === "active" ? "Closes in" : "Closed"}
            </div>
            <div className="font-semibold text-white">
              {market.status === "active"
                ? `${daysUntilClose} days`
                : formatDate(market.closeDate)}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Link href={`/markets/${market.id}`} className="flex-1">
            <Button className="w-full bg-gradient-to-r from-[#B46B83] to-[#8C4E82] hover:from-[#8C4E82] hover:to-[#5F2F7B] text-sm">
              View Details
            </Button>
          </Link>
          <a
            href={market.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded border border-[#B46B83]/30 hover:bg-[#B46B83]/20 transition-colors text-sm text-white"
          >
            Open
          </a>
        </div>
      </div>
    </Card>
  );
}
