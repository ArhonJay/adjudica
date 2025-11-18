"use client";

import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAllModels } from "@/lib/ai/models";
import { useAIModel } from "@/hooks/useAIModel";

export function ModelSelector() {
  const { selectedModel, setSelectedModel } = useAIModel();
  const models = getAllModels();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-white">AI Model:</span>
      <Select value={selectedModel} onValueChange={setSelectedModel}>
        <SelectTrigger className="w-[200px] bg-[#2F1942]/60 border-[#B46B83]/40 text-white">
          <SelectValue placeholder="Select model" />
        </SelectTrigger>
        <SelectContent className="bg-[#2F1942] border-[#B46B83]/40">
          {models.map((model) => (
            <SelectItem key={model.id} value={model.id} className="text-white focus:bg-[#5F2F7B] focus:text-white">
              <div className="font-medium text-white">{model.name}</div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
