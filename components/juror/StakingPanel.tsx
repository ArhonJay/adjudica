"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getJurorProfile, saveJurorProfile, updateJurorStake } from "@/lib/storage/localStorage";
import { JurorProfile, JurorStatus } from "@/types/juror";
import { useWallet } from "@/hooks/useWallet";
import { MOCK_JURORS } from "@/lib/constants/mockData";

export function StakingPanel() {
  const { address } = useWallet();
  const [profile, setProfile] = useState<JurorProfile | null>(null);
  const [stakeAmount, setStakeAmount] = useState("");
  const [lockDuration, setLockDuration] = useState("90");
  const [isStaking, setIsStaking] = useState(false);

  useEffect(() => {
    if (!address) return;

    // Load or create juror profile
    let jurorProfile = getJurorProfile(address);
    
    if (!jurorProfile) {
      // Create new profile
      jurorProfile = {
        address,
        status: "inactive" as JurorStatus,
        stake: {
          amount: 0,
          lockedUntil: new Date(),
          totalStaked: 0,
        },
        reputation: 0,
        totalVotes: 0,
        correctVotes: 0,
        accuracy: 0,
        joinedAt: new Date(),
        lastActiveAt: new Date(),
      };
      saveJurorProfile(jurorProfile);
    }

    setProfile(jurorProfile);
  }, [address]);

  const handleStake = () => {
    if (!address || !stakeAmount || parseFloat(stakeAmount) <= 0) {
      alert("Please enter a valid stake amount");
      return;
    }

    setIsStaking(true);

    try {
      const amount = parseFloat(stakeAmount);
      const duration = parseInt(lockDuration);

      updateJurorStake(address, amount, duration);

      // Reload profile
      const updatedProfile = getJurorProfile(address);
      if (updatedProfile) {
        updatedProfile.status = "active";
        saveJurorProfile(updatedProfile);
        setProfile(updatedProfile);
      }

      alert("Stake successful!");
      setStakeAmount("");
    } catch (error) {
      console.error("Error staking:", error);
      alert("Failed to stake");
    } finally {
      setIsStaking(false);
    }
  };

  const calculateVoteWeight = (amount: number) => {
    return (amount / 1000).toFixed(2);
  };

  return (
    <Card className="bg-white border border-gray-200 p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Stake Tokens</h3>
          <p className="text-sm text-gray-600">
            Stake tokens to participate as a juror and earn rewards
          </p>
        </div>

        {profile && (
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Current Stake</span>
              <span className="font-semibold text-gray-900">
                ${profile.stake.amount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Staked</span>
              <span className="font-semibold text-gray-900">
                ${profile.stake.totalStaked.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Vote Weight</span>
              <span className="font-semibold text-gray-900">
                {calculateVoteWeight(profile.stake.amount)}x
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Status</span>
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  profile.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {profile.status}
              </span>
            </div>
            {profile.stake.amount > 0 && (
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="text-sm text-gray-600">Locked Until</span>
                <span className="text-sm text-gray-900">
                  {new Date(profile.stake.lockedUntil).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <Label htmlFor="stake-amount" className="text-gray-900">
              Stake Amount (USD)
            </Label>
            <Input
              id="stake-amount"
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              placeholder="Enter amount..."
              className="bg-white border-gray-300 text-gray-900"
              min="0"
              step="100"
            />
            <p className="text-xs text-gray-500 mt-1">
              Minimum: $1,000 • Vote weight = stake / 1,000
            </p>
          </div>

          <div>
            <Label htmlFor="lock-duration" className="text-gray-900">
              Lock Duration
            </Label>
            <Select value={lockDuration} onValueChange={setLockDuration}>
              <SelectTrigger id="lock-duration" className="bg-white border-gray-300 text-gray-900">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300">
                <SelectItem value="30" className="text-gray-900">30 Days (1.0x bonus)</SelectItem>
                <SelectItem value="90" className="text-gray-900">90 Days (1.2x bonus)</SelectItem>
                <SelectItem value="180" className="text-gray-900">180 Days (1.5x bonus)</SelectItem>
                <SelectItem value="365" className="text-gray-900">365 Days (2.0x bonus)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {stakeAmount && parseFloat(stakeAmount) > 0 && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded text-sm">
              <div className="flex justify-between mb-1">
                <span className="text-blue-700">Your Vote Weight</span>
                <span className="font-semibold text-blue-900">
                  {calculateVoteWeight(parseFloat(stakeAmount))}x
                </span>
              </div>
              <div className="text-xs text-blue-600">
                Higher stakes = more voting power
              </div>
            </div>
          )}

          <Button
            onClick={handleStake}
            disabled={!stakeAmount || parseFloat(stakeAmount) <= 0 || isStaking}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
          >
            {isStaking ? "Staking..." : "Stake Tokens"}
          </Button>

          <p className="text-xs text-gray-500 text-center">
            Note: This is a mock staking interface for demonstration purposes
          </p>
        </div>
      </div>
    </Card>
  );
}
