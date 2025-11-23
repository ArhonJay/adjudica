"use client";

import { VotingPanel } from "@/components/juror/VotingPanel";
import { StakingPanel } from "@/components/juror/StakingPanel";
import { EvidenceUpload } from "@/components/juror/EvidenceUpload";
import { JurorStats } from "@/components/juror/JurorStats";
import { useWallet } from "@/hooks/useWallet";

export default function JurorPage() {
  const { address, isConnected } = useWallet();

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Juror Dashboard</h1>
            <p className="text-gray-600 mb-8">
              Connect your wallet to participate as a juror
            </p>
            <div className="p-8 bg-gray-50 border border-gray-200 rounded-lg inline-block">
              <p className="text-gray-700">Please connect your wallet to continue</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Juror Dashboard</h1>
          <p className="text-gray-600">
            Participate in dispute resolution by voting, staking, and submitting evidence
          </p>
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <JurorStats />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <StakingPanel />
            <EvidenceUpload />
          </div>

          {/* Right Column */}
          <div>
            <VotingPanel />
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">How Juror System Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="font-medium text-gray-900 mb-2">1. Stake Tokens</div>
              <p className="text-sm text-gray-600">
                Lock your tokens to become an active juror. Higher stakes = more voting power.
              </p>
            </div>
            <div>
              <div className="font-medium text-gray-900 mb-2">2. Vote on Disputes</div>
              <p className="text-sm text-gray-600">
                Review evidence and cast votes on active disputes. Your reputation increases with correct votes.
              </p>
            </div>
            <div>
              <div className="font-medium text-gray-900 mb-2">3. Earn Rewards</div>
              <p className="text-sm text-gray-600">
                Earn rewards for accurate voting. Rewards are distributed after dispute resolution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
