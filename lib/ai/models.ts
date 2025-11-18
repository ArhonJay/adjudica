export interface AIModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  maxTokens: number;
  supportsStreaming: boolean;
  endpoint?: string;
}

export const AI_MODELS: Record<string, AIModel> = {
  'deepseek-v3': {
    id: 'deepseek-v3',
    name: 'DeepSeek V3',
    provider: 'DeepSeek',
    description: 'Advanced reasoning and analysis model with strong logical capabilities',
    maxTokens: 8192,
    supportsStreaming: true,
    endpoint: 'https://models.inference.ai.azure.com',
  },
  'grok-3': {
    id: 'grok-3',
    name: 'Grok 3',
    provider: 'xAI',
    description: 'Real-time data analysis with up-to-date information',
    maxTokens: 131072,
    supportsStreaming: true,
    endpoint: 'https://models.inference.ai.azure.com',
  },
  'gpt-4o': {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    description: 'Latest GPT model with enhanced reasoning and multimodal capabilities',
    maxTokens: 16384,
    supportsStreaming: true,
    endpoint: 'https://models.inference.ai.azure.com',
  },
};

export const DEFAULT_MODEL = 'gpt-4o';

export type AIModelId = keyof typeof AI_MODELS;

export function getModelById(id: string): AIModel | undefined {
  return AI_MODELS[id as AIModelId];
}

export function getAllModels(): AIModel[] {
  return Object.values(AI_MODELS);
}
