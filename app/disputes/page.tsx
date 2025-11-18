"use client";

import { useState, useMemo } from "react";
import { DisputeCard } from "@/components/disputes/DisputeCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MOCK_DISPUTES, DISPUTE_TYPES, DISPUTE_STATUSES } from "@/lib/constants/mockData";
import Link from "next/link";

export default function DisputesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "stake">("newest");

  const filteredDisputes = useMemo(() => {
    let filtered = [...MOCK_DISPUTES];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (dispute) =>
          dispute.title.toLowerCase().includes(query) ||
          dispute.description.toLowerCase().includes(query) ||
          dispute.marketTitle.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((dispute) => dispute.status === statusFilter);
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((dispute) => dispute.type === typeFilter);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.createdAt - a.createdAt;
        case "oldest":
          return a.createdAt - b.createdAt;
        case "stake":
          return b.stakeAmount - a.stakeAmount;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, statusFilter, typeFilter, sortBy]);

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Disputes</h1>
            <p className="text-gray-600">
              Browse and manage market disputes
            </p>
          </div>
          <Link href="/disputes/create">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              create dispute
            </Button>
          </Link>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-4">
          <Input
            placeholder="search disputes by title, description, or market"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-white border-gray-300 text-gray-900">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200">
                  {DISPUTE_STATUSES.map((status) => (
                    <SelectItem
                      key={status.value}
                      value={status.value}
                      className="text-gray-900 hover:bg-gray-100"
                    >
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="bg-white border-gray-300 text-gray-900">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200">
                  {DISPUTE_TYPES.map((type) => (
                    <SelectItem
                      key={type.value}
                      value={type.value}
                      className="text-gray-900 hover:bg-gray-100"
                    >
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
                <SelectTrigger className="bg-white border-gray-300 text-gray-900">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200">
                  <SelectItem value="newest" className="text-gray-900 hover:bg-gray-100">
                    newest first
                  </SelectItem>
                  <SelectItem value="oldest" className="text-gray-900 hover:bg-gray-100">
                    oldest first
                  </SelectItem>
                  <SelectItem value="stake" className="text-gray-900 hover:bg-gray-100">
                    highest stake
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">
              {filteredDisputes.length} dispute{filteredDisputes.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredDisputes.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
              <p className="text-gray-600 text-lg">no disputes found</p>
              <p className="text-gray-500 text-sm mt-2">
                try adjusting your search or filters
              </p>
            </div>
          ) : (
            filteredDisputes.map((dispute) => (
              <DisputeCard key={dispute.id} dispute={dispute} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
