"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DisputeType, Evidence } from "@/types/dispute";
import { DISPUTE_TYPES } from "@/lib/constants/mockData";
import { ModelSelector } from "@/components/ai/ModelSelector";
import { useAIModel } from "@/hooks/useAIModel";

interface DisputeFormProps {
  marketId?: string;
  marketTitle?: string;
  marketUrl?: string;
  onSubmit?: (data: DisputeFormData) => void;
  onCancel?: () => void;
}

export interface DisputeFormData {
  marketId: string;
  marketTitle: string;
  marketUrl: string;
  title: string;
  description: string;
  type: DisputeType;
  stakeAmount: number;
  evidence: Evidence[];
}

export function DisputeForm({
  marketId = "",
  marketTitle = "",
  marketUrl = "",
  onSubmit,
  onCancel,
}: DisputeFormProps) {
  const [formData, setFormData] = useState<DisputeFormData>({
    marketId,
    marketTitle,
    marketUrl,
    title: "",
    description: "",
    type: "resolution_criteria",
    stakeAmount: 1000,
    evidence: [],
  });

  const [evidenceInput, setEvidenceInput] = useState({
    type: "text" as "text" | "link" | "image" | "document",
    content: "",
    description: "",
  });

  const { model } = useAIModel();
  const [analyzing, setAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{
    confidence: number;
    recommendation: string;
    reasoning: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  const addEvidence = () => {
    if (!evidenceInput.content.trim()) return;

    const newEvidence: Evidence = {
      id: `e-${Date.now()}`,
      type: evidenceInput.type,
      content: evidenceInput.content,
      description: evidenceInput.description,
      submittedAt: Date.now(),
      submittedBy: "0x0000...0000", // Will be replaced with actual wallet address
    };

    setFormData((prev) => ({
      ...prev,
      evidence: [...prev.evidence, newEvidence],
    }));

    setEvidenceInput({
      type: "text",
      content: "",
      description: "",
    });
  };

  const removeEvidence = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      evidence: prev.evidence.filter((e) => e.id !== id),
    }));
  };

  const bondRequired = formData.stakeAmount * 2;
  const totalRequired = formData.stakeAmount + bondRequired;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="marketId" className="text-white">
            Market ID
          </Label>
          <Input
            id="marketId"
            value={formData.marketId}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, marketId: e.target.value }))
            }
            className="bg-[#2F1942]/50 border-purple-500/30 text-white"
            placeholder="Enter market ID"
            required
          />
        </div>

        <div>
          <Label htmlFor="marketTitle" className="text-white">
            Market Title
          </Label>
          <Input
            id="marketTitle"
            value={formData.marketTitle}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, marketTitle: e.target.value }))
            }
            className="bg-[#2F1942]/50 border-purple-500/30 text-white"
            placeholder="Enter market title"
            required
          />
        </div>

        <div>
          <Label htmlFor="marketUrl" className="text-white">
            Market URL
          </Label>
          <Input
            id="marketUrl"
            value={formData.marketUrl}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, marketUrl: e.target.value }))
            }
            className="bg-[#2F1942]/50 border-purple-500/30 text-white"
            placeholder="https://polymarket.com/event/..."
            required
          />
        </div>

        <Separator className="bg-purple-500/20" />

        <div>
          <Label htmlFor="title" className="text-white">
            Dispute Title
          </Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title: e.target.value }))
            }
            className="bg-[#2F1942]/50 border-purple-500/30 text-white"
            placeholder="Brief summary of the dispute"
            required
          />
        </div>

        <div>
          <Label htmlFor="description" className="text-white">
            Description
          </Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setFormData((prev) => ({ ...prev, description: e.target.value }))
            }
            className="bg-[#2F1942]/50 border-purple-500/30 text-white min-h-[120px]"
            placeholder="Detailed explanation of why this market should be disputed..."
            required
          />
        </div>

        <div>
          <Label htmlFor="type" className="text-white">
            Dispute Type
          </Label>
          <Select
            value={formData.type}
            onValueChange={(value) =>
              setFormData((prev) => ({ ...prev, type: value as DisputeType }))
            }
          >
            <SelectTrigger className="bg-[#2F1942]/50 border-purple-500/30 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#2F1942] border-purple-500/30">
              {DISPUTE_TYPES.filter((t) => t.value !== "all").map((type) => (
                <SelectItem
                  key={type.value}
                  value={type.value}
                  className="text-white hover:bg-purple-500/20"
                >
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator className="bg-purple-500/20" />

        <div>
          <Label className="text-white text-base mb-3 block">Evidence</Label>
          <div className="space-y-3">
            <Select
              value={evidenceInput.type}
              onValueChange={(value) =>
                setEvidenceInput((prev) => ({
                  ...prev,
                  type: value as "text" | "link" | "image" | "document",
                }))
              }
            >
              <SelectTrigger className="bg-[#2F1942]/50 border-purple-500/30 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#2F1942] border-purple-500/30">
                <SelectItem
                  value="text"
                  className="text-white hover:bg-purple-500/20"
                >
                  text
                </SelectItem>
                <SelectItem
                  value="link"
                  className="text-white hover:bg-purple-500/20"
                >
                  link
                </SelectItem>
                <SelectItem
                  value="document"
                  className="text-white hover:bg-purple-500/20"
                >
                  document
                </SelectItem>
                <SelectItem
                  value="image"
                  className="text-white hover:bg-purple-500/20"
                >
                  image
                </SelectItem>
              </SelectContent>
            </Select>

            <Textarea
              value={evidenceInput.content}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setEvidenceInput((prev) => ({ ...prev, content: e.target.value }))
              }
              className="bg-[#2F1942]/50 border-purple-500/30 text-white"
              placeholder={
                evidenceInput.type === "text"
                  ? "Enter evidence text..."
                  : evidenceInput.type === "link"
                  ? "Enter URL..."
                  : evidenceInput.type === "image"
                  ? "Enter image URL..."
                  : "Enter document URL..."
              }
            />

            <Input
              value={evidenceInput.description}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEvidenceInput((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              className="bg-[#2F1942]/50 border-purple-500/30 text-white"
              placeholder="Evidence description (optional)"
            />

            <Button
              type="button"
              onClick={addEvidence}
              variant="outline"
              className="w-full border-purple-500/30 text-white hover:bg-purple-500/20"
            >
              add evidence
            </Button>
          </div>

          {formData.evidence.length > 0 && (
            <div className="mt-4 space-y-2">
              {formData.evidence.map((evidence) => (
                <Card
                  key={evidence.id}
                  className="bg-[#2F1942]/30 border-purple-500/20 p-3"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="text-xs text-purple-300 mb-1">
                        {evidence.type}
                      </p>
                      <p className="text-white text-sm break-all">
                        {evidence.content.length > 100
                          ? evidence.content.substring(0, 100) + "..."
                          : evidence.content}
                      </p>
                      {evidence.description && (
                        <p className="text-gray-400 text-xs mt-1">
                          {evidence.description}
                        </p>
                      )}
                    </div>
                    <Button
                      type="button"
                      onClick={() => removeEvidence(evidence.id)}
                      variant="ghost"
                      size="sm"
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10 ml-2"
                    >
                      remove
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <Separator className="bg-purple-500/20" />

        <div>
          <Label htmlFor="stakeAmount" className="text-white">
            Stake Amount
          </Label>
          <Input
            id="stakeAmount"
            type="number"
            value={formData.stakeAmount}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setFormData((prev) => ({
                ...prev,
                stakeAmount: Number(e.target.value),
              }))
            }
            className="bg-[#2F1942]/50 border-purple-500/30 text-white"
            min={100}
            step={100}
            required
          />
          <div className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>stake</span>
              <span className="text-white">{formData.stakeAmount} USDC</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>bond required</span>
              <span className="text-white">{bondRequired} USDC</span>
            </div>
            <Separator className="bg-purple-500/20 my-2" />
            <div className="flex justify-between font-medium">
              <span className="text-white">total</span>
              <span className="text-purple-300">{totalRequired} USDC</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        {onCancel && (
          <Button
            type="button"
            onClick={onCancel}
            variant="outline"
            className="flex-1 border-purple-500/30 text-white hover:bg-purple-500/20"
          >
            cancel
          </Button>
        )}
        <Button
          type="submit"
          className="flex-1 bg-gradient-to-r from-[#B46B83] to-[#8C4E82] hover:opacity-90"
        >
          submit dispute
        </Button>
      </div>
    </form>
  );
}
