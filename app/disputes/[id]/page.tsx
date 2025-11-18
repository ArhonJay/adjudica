"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { MOCK_DISPUTES } from "@/lib/constants/mockData";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function DisputeDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const dispute = MOCK_DISPUTES.find((d) => d.id === id);

  if (!dispute) {
    notFound();
  }

  const statusColors = {
    pending: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    under_review: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    voting: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    resolved: "bg-green-500/20 text-green-300 border-green-500/30",
    rejected: "bg-red-500/20 text-red-300 border-red-500/30",
    escalated: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  };

  const typeLabels = {
    resolution_criteria: "resolution criteria",
    market_manipulation: "market manipulation",
    incorrect_resolution: "incorrect resolution",
    data_source_error: "data source error",
    ambiguous_outcome: "ambiguous outcome",
    other: "other",
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const totalVotes = dispute.votes.reduce((sum, vote) => sum + vote.weight, 0);
  const agreeVotes = dispute.votes
    .filter((v) => v.option === "agree")
    .reduce((sum, vote) => sum + vote.weight, 0);
  const disagreeVotes = dispute.votes
    .filter((v) => v.option === "disagree")
    .reduce((sum, vote) => sum + vote.weight, 0);
  const agreePercentage = totalVotes > 0 ? Math.round((agreeVotes / totalVotes) * 100) : 0;

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/disputes">
            <Button
              variant="outline"
              className="border-gray-300 text-gray-900 hover:bg-gray-100"
            >
              back
            </Button>
          </Link>
          <Badge className={statusColors[dispute.status]}>
            {dispute.status.replace("_", " ")}
          </Badge>
        </div>

        <Card className="bg-gray-50 border-gray-200 p-6">
          <div className="space-y-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{dispute.title}</h1>
              <p className="text-gray-600 text-sm">dispute id: {dispute.id}</p>
            </div>

            <Separator className="bg-gray-200" />

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 mb-1">type</p>
                <p className="text-gray-900">{typeLabels[dispute.type]}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">stake amount</p>
                <p className="text-gray-900">{dispute.stakeAmount} USDC</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">bond required</p>
                <p className="text-gray-900">{dispute.bondRequired} USDC</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">created</p>
                <p className="text-gray-900">{formatDate(dispute.createdAt)}</p>
              </div>
            </div>

            <Separator className="bg-gray-200" />

            <div>
              <p className="text-gray-600 mb-1">creator</p>
              <p className="text-gray-900 font-mono text-sm">{dispute.creatorAddress}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gray-50 border-gray-200 p-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Related Market</h2>
              <Link
                href={dispute.marketUrl}
                target="_blank"
                className="text-purple-300 hover:text-purple-200 underline"
              >
                {dispute.marketTitle}
              </Link>
              <p className="text-gray-500 text-sm mt-1">market id: {dispute.marketId}</p>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="details" className="w-full">
          <TabsList className="bg-gray-100 border border-gray-200">
            <TabsTrigger
              value="details"
              className="data-[state=active]:bg-white data-[state=active]:text-gray-900 text-gray-600"
            >
              details
            </TabsTrigger>
            <TabsTrigger
              value="evidence"
              className="data-[state=active]:bg-white data-[state=active]:text-gray-900 text-gray-600"
            >
              evidence ({dispute.evidence.length})
            </TabsTrigger>
            <TabsTrigger
              value="votes"
              className="data-[state=active]:bg-white data-[state=active]:text-gray-900 text-gray-600"
            >
              votes ({dispute.votes.length})
            </TabsTrigger>
            {dispute.aiAnalysis && (
              <TabsTrigger
                value="ai"
                className="data-[state=active]:bg-white data-[state=active]:text-gray-900 text-gray-600"
              >
                ai analysis
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="details" className="mt-6 space-y-4">
            <Card className="bg-gray-50 border-gray-200 p-6">
              <h3 className="text-gray-900 font-semibold mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">{dispute.description}</p>
            </Card>

            {dispute.resolution && (
              <Card className="bg-gray-50 border-gray-200 p-6">
                <h3 className="text-white font-semibold mb-3">Resolution</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">outcome</span>
                    <span
                      className={`font-medium ${
                        dispute.resolution.outcome === "upheld"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {dispute.resolution.outcome}
                    </span>
                  </div>
                  <Separator className="bg-gray-200" />
                  <div>
                    <p className="text-gray-600 mb-2 text-sm">reasoning</p>
                    <p className="text-gray-900">{dispute.resolution.reasoning}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-400">resolved at</p>
                    <p className="text-white">{formatDate(dispute.resolution.resolvedAt)}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-400">resolved by</p>
                    <p className="text-white font-mono">{dispute.resolution.resolvedBy}</p>
                  </div>
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="evidence" className="mt-6 space-y-4">
            {dispute.evidence.map((evidence) => (
              <Card key={evidence.id} className="bg-gray-50 border-gray-200 p-5">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                      {evidence.type}
                    </Badge>
                    <p className="text-gray-500 text-xs">{formatDate(evidence.submittedAt)}</p>
                  </div>
                  {evidence.description && (
                    <p className="text-gray-400 text-sm">{evidence.description}</p>
                  )}
                  <div className="bg-[#2F1942]/50 border border-purple-500/10 rounded p-3">
                    {evidence.type === "link" ? (
                      <a
                        href={evidence.content}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-300 hover:text-purple-200 underline break-all"
                      >
                        {evidence.content}
                      </a>
                    ) : (
                      <p className="text-white text-sm break-all">{evidence.content}</p>
                    )}
                  </div>
                  <p className="text-gray-500 text-xs">
                    submitted by{" "}
                    <span className="font-mono text-gray-400">{evidence.submittedBy}</span>
                  </p>
                </div>
              </Card>
            ))}
            {dispute.evidence.length === 0 && (
              <p className="text-center text-gray-400 py-8">no evidence submitted</p>
            )}
          </TabsContent>

          <TabsContent value="votes" className="mt-6 space-y-4">
            {dispute.status === "voting" && (
              <Card className="bg-gray-50 border-gray-200 p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-white font-semibold">Voting Progress</h3>
                    <p className="text-gray-400 text-sm">
                      {dispute.votes.length} vote{dispute.votes.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">agree</span>
                      <span className="text-white">
                        {agreePercentage}% ({agreeVotes} weight)
                      </span>
                    </div>
                    <div className="w-full bg-[#2F1942]/50 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-green-500 to-green-400 h-3 rounded-full transition-all"
                        style={{ width: `${agreePercentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">disagree</span>
                      <span className="text-white">
                        {100 - agreePercentage}% ({disagreeVotes} weight)
                      </span>
                    </div>
                    <div className="w-full bg-[#2F1942]/50 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-red-500 to-red-400 h-3 rounded-full transition-all"
                        style={{ width: `${100 - agreePercentage}%` }}
                      />
                    </div>
                  </div>
                  {dispute.votingEndsAt && (
                    <div className="mt-4 pt-4 border-t border-purple-500/20">
                      <p className="text-gray-400 text-sm">
                        voting ends at{" "}
                        <span className="text-white">{formatDate(dispute.votingEndsAt)}</span>
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {dispute.votes.map((vote) => (
              <Card key={vote.id} className="bg-gray-50 border-gray-200 p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge
                      className={`${
                        vote.option === "agree"
                          ? "bg-green-500/20 text-green-300 border-green-500/30"
                          : vote.option === "disagree"
                          ? "bg-red-500/20 text-red-300 border-red-500/30"
                          : "bg-gray-500/20 text-gray-300 border-gray-500/30"
                      }`}
                    >
                      {vote.option}
                    </Badge>
                    <p className="text-gray-400 text-sm">weight {vote.weight}</p>
                  </div>
                  <p className="text-gray-500 text-xs">
                    voter{" "}
                    <span className="font-mono text-gray-400">{vote.voterAddress}</span>
                  </p>
                  {vote.reasoning && (
                    <p className="text-white text-sm mt-2">{vote.reasoning}</p>
                  )}
                  <p className="text-gray-500 text-xs">{formatDate(vote.timestamp)}</p>
                </div>
              </Card>
            ))}
            {dispute.votes.length === 0 && (
              <p className="text-center text-gray-400 py-8">no votes yet</p>
            )}
          </TabsContent>

          {dispute.aiAnalysis && (
            <TabsContent value="ai" className="mt-6">
              <Card className="bg-gray-50 border-gray-200 p-6">
                <div className="space-y-4">
                  <h3 className="text-white font-semibold text-lg">AI Analysis</h3>
                  <Separator className="bg-purple-500/20" />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">confidence</p>
                      <p className="text-white font-medium text-2xl">
                        {dispute.aiAnalysis.confidence}%
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">recommendation</p>
                      <p
                        className={`font-medium text-2xl ${
                          dispute.aiAnalysis.recommendation === "support"
                            ? "text-green-400"
                            : dispute.aiAnalysis.recommendation === "reject"
                            ? "text-red-400"
                            : "text-yellow-400"
                        }`}
                      >
                        {dispute.aiAnalysis.recommendation}
                      </p>
                    </div>
                  </div>
                  <Separator className="bg-purple-500/20" />
                  <div>
                    <p className="text-gray-400 text-sm mb-2">reasoning</p>
                    <p className="text-white leading-relaxed">{dispute.aiAnalysis.reasoning}</p>
                  </div>
                  <Separator className="bg-purple-500/20" />
                  <div className="text-sm space-y-1">
                    <p className="text-gray-400">
                      model used <span className="text-white">{dispute.aiAnalysis.modelUsed}</span>
                    </p>
                    <p className="text-gray-400">
                      analyzed at <span className="text-white">{formatDate(dispute.aiAnalysis.analyzedAt)}</span>
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          )}
        </Tabs>

        {dispute.status === "voting" && (
          <Card className="bg-gray-50 border-gray-200 p-6">
            <div className="space-y-4">
              <h3 className="text-white font-semibold">Cast Your Vote</h3>
              <div className="flex gap-3">
                <Button className="flex-1 bg-green-500/20 border border-green-500/30 text-green-300 hover:bg-green-500/30">
                  agree
                </Button>
                <Button className="flex-1 bg-red-500/20 border border-red-500/30 text-red-300 hover:bg-red-500/30">
                  disagree
                </Button>
                <Button className="flex-1 bg-gray-500/20 border border-gray-500/30 text-gray-300 hover:bg-gray-500/30">
                  abstain
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
