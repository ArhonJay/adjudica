"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

interface EvidenceFile {
  id: string;
  name: string;
  url: string;
  description: string;
}

interface EvidenceUploadProps {
  onSubmit?: (evidence: EvidenceFile[]) => void;
}

export function EvidenceUpload({ onSubmit }: EvidenceUploadProps) {
  const [evidenceList, setEvidenceList] = useState<EvidenceFile[]>([]);
  const [currentEvidence, setCurrentEvidence] = useState({
    name: "",
    url: "",
    description: "",
  });

  const handleAddEvidence = () => {
    if (!currentEvidence.name.trim() || !currentEvidence.url.trim()) {
      alert("Please fill in evidence name and URL");
      return;
    }

    const newEvidence: EvidenceFile = {
      id: `evidence_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...currentEvidence,
    };

    setEvidenceList([...evidenceList, newEvidence]);
    setCurrentEvidence({ name: "", url: "", description: "" });
  };

  const handleRemoveEvidence = (id: string) => {
    setEvidenceList(evidenceList.filter((e) => e.id !== id));
  };

  const handleSubmitAll = () => {
    if (evidenceList.length === 0) {
      alert("Please add at least one piece of evidence");
      return;
    }

    if (onSubmit) {
      onSubmit(evidenceList);
    }

    alert("Evidence submitted successfully!");
    setEvidenceList([]);
  };

  return (
    <Card className="bg-white border border-gray-200 p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Submit Evidence</h3>
          <p className="text-sm text-gray-600">
            Upload supporting evidence for dispute resolution
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="evidence-name" className="text-gray-900">
              Evidence Name
            </Label>
            <Input
              id="evidence-name"
              value={currentEvidence.name}
              onChange={(e) =>
                setCurrentEvidence({ ...currentEvidence, name: e.target.value })
              }
              placeholder="e.g., Price Screenshot, API Response, etc."
              className="bg-white border-gray-300 text-gray-900"
            />
          </div>

          <div>
            <Label htmlFor="evidence-url" className="text-gray-900">
              Evidence URL
            </Label>
            <Input
              id="evidence-url"
              type="url"
              value={currentEvidence.url}
              onChange={(e) =>
                setCurrentEvidence({ ...currentEvidence, url: e.target.value })
              }
              placeholder="https://... or ipfs://..."
              className="bg-white border-gray-300 text-gray-900"
            />
            <p className="text-xs text-gray-500 mt-1">
              IPFS hash, image URL, or document link
            </p>
          </div>

          <div>
            <Label htmlFor="evidence-description" className="text-gray-900">
              Description (Optional)
            </Label>
            <Textarea
              id="evidence-description"
              value={currentEvidence.description}
              onChange={(e) =>
                setCurrentEvidence({ ...currentEvidence, description: e.target.value })
              }
              placeholder="Explain the significance of this evidence..."
              className="bg-white border-gray-300 text-gray-900"
              rows={3}
            />
          </div>

          <Button
            onClick={handleAddEvidence}
            variant="outline"
            className="w-full border-gray-300 text-gray-900 hover:bg-gray-50 hover:text-gray-900"
          >
            Add Evidence
          </Button>
        </div>

        {evidenceList.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-gray-900">Added Evidence ({evidenceList.length})</Label>
            </div>

            <div className="space-y-2">
              {evidenceList.map((evidence) => (
                <div
                  key={evidence.id}
                  className="p-3 bg-gray-50 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 mb-1">
                        {evidence.name}
                      </div>
                      <a
                        href={evidence.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline break-all"
                      >
                        {evidence.url}
                      </a>
                      {evidence.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {evidence.description}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleRemoveEvidence(evidence.id)}
                      className="text-gray-400 hover:text-red-600 shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Button
              onClick={handleSubmitAll}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Submit All Evidence
            </Button>
          </div>
        )}

        {evidenceList.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">
            No evidence added yet. Add supporting materials above.
          </div>
        )}
      </div>
    </Card>
  );
}
