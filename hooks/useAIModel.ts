"use client";

import { useState, useEffect } from "react";
import { DEFAULT_MODEL, getModelById, type AIModel } from "@/lib/ai/models";

const STORAGE_KEY = "adjudica_selected_model";

export function useAIModel() {
  const [selectedModel, setSelectedModelState] = useState<string>(DEFAULT_MODEL);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setSelectedModelState(stored);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage when changed
  const setSelectedModel = (modelId: string) => {
    setSelectedModelState(modelId);
    localStorage.setItem(STORAGE_KEY, modelId);
  };

  const model = getModelById(selectedModel);

  return {
    selectedModel,
    setSelectedModel,
    model,
    isLoaded,
  };
}
