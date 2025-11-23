"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getSavedDisputes } from "@/lib/storage/localStorage";
import { saveJurorVote, getJurorProfile } from "@/lib/storage/localStorage";
import { Dispute } from "@/types/dispute";
import { VoteDecision, JurorVote } from "@/types/juror";
import { useWallet } from "@/hooks/useWallet";

export function VotingPanel() {
  const { address } = useWallet();
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [selectedDispute, setSelectedDispute] = useState<string>("");
  const [decision, setDecision] = useState<VoteDecision>("approve");
  const [reasoning, setReasoning] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Load voting-stage disputes
    const allDisputes = getSavedDisputes();
    const votingDisputes = allDisputes.filter((d) => d.status === "voting");
    setDisputes(votingDisputes);
  }, []);

  const selectedDisputeData = disputes.find((d) => d.id === selectedDispute);

  const handleSubmitVote = () => {
    if (!address || !selectedDispute || !reasoning.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const profile = getJurorProfile(address);
      const voteWeight = profile ? profile.stake.amount / 1000 : 1;

      const vote: JurorVote = {
        id: `vote_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        disputeId: selectedDispute,
        jurorAddress: address,
        decision,
        reasoning,
        weight: voteWeight,
        timestamp: new Date(),
      };

      saveJurorVote(vote);

      alert("Vote submitted successfully!");
      setSelectedDispute("");
      setDecision("approve");
      setReasoning("");
    } catch (error) {
      console.error("Error submitting vote:", error);
      alert("Failed to submit vote");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="bg-white border border-gray-200 p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Cast Your Vote</h3>
          <p className="text-sm text-gray-600">
            Review disputes and submit your decision with reasoning
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="dispute-select" className="text-gray-900">
              Select Dispute
            </Label>
            <Select value={selectedDispute} onValueChange={setSelectedDispute}>
              <SelectTrigger id="dispute-select" className="bg-white border-gray-300 text-gray-900">
                <SelectValue placeholder="Choose a dispute..." />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300">
                {disputes.length === 0 ? (
                  <div className="p-4 text-sm text-gray-600">No disputes available for voting</div>
                ) : (
                  disputes.map((dispute) => (
                    <SelectItem key={dispute.id} value={dispute.id} className="text-gray-900">
                      {dispute.title.substring(0, 60)}...
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {selectedDisputeData && (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg space-y-2">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 mb-1">
                    {selectedDisputeData.title}
                  </h4>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {selectedDisputeData.description}
                  </p>
                </div>
                <Badge variant="outline" className="border-blue-300 text-blue-700 bg-blue-50 shrink-0">
                  {selectedDisputeData.type.replace(/_/g, " ")}
                </Badge>
              </div>
              <div className="flex gap-4 text-sm text-gray-600">
                <span>Stake: ${selectedDisputeData.stakeAmount.toLocaleString()}</span>
                <span>•</span>
                <span>Evidence: {selectedDisputeData.evidence.length}</span>
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="decision-select" className="text-gray-900">
              Your Decision
            </Label>
            <Select
              value={decision}
              onValueChange={(value) => setDecision(value as VoteDecision)}
            >
              <SelectTrigger id="decision-select" className="bg-white border-gray-300 text-gray-900">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300">
                <SelectItem value="approve" className="text-green-700">
                  Approve Dispute
                </SelectItem>
                <SelectItem value="reject" className="text-red-700">
                  Reject Dispute
                </SelectItem>
                <SelectItem value="abstain" className="text-gray-700">
                  Abstain
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="reasoning" className="text-gray-900">
              Reasoning
            </Label>
            <Textarea
              id="reasoning"
              value={reasoning}
              onChange={(e) => setReasoning(e.target.value)}
              placeholder="Explain your decision..."
              className="bg-white border-gray-300 text-gray-900 min-h-[120px]"
              rows={5}
            />
            <p className="text-xs text-gray-500 mt-1">
              Provide clear reasoning for your decision to help the community understand your vote
            </p>
          </div>

          <Button
            onClick={handleSubmitVote}
            disabled={!selectedDispute || !reasoning.trim() || isSubmitting}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
          >
            {isSubmitting ? "Submitting..." : "Submit Vote"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
