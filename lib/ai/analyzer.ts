import { AIModel } from "./models";

export interface MarketData {
  url: string;
  title: string;
  description?: string;
  endDate?: string;
  volume?: string;
  currentPrice?: string;
}

export interface DisputeAnalysis {
  marketData: MarketData;
  analysisText: string;
  potentialDisputes: string[];
  evidenceSources: string[];
  confidence: number;
  reasoning: string;
  timestamp: number;
}

const GITHUB_MODELS_ENDPOINT = "https://models.inference.ai.azure.com/chat/completions";

export async function analyzeMarket(
  marketData: MarketData,
  model: AIModel
): Promise<DisputeAnalysis> {
  const prompt = createAnalysisPrompt(marketData);

  try {
    const response = await fetch(GITHUB_MODELS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}`,
      },
      body: JSON.stringify({
        model: model.id,
        messages: [
          {
            role: "system",
            content: "You are an expert dispute analyst for prediction markets. Analyze the provided market data and identify potential disputes, evidence requirements, and provide detailed reasoning. IMPORTANT: Write your response in plain text without any markdown formatting. Do not use asterisks, hashtags, underscores, or any other special formatting characters. Use only plain words, numbers, colons, and hyphens for lists.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: model.maxTokens,
      }),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    const data = await response.json();
    const analysisText = data.choices[0].message.content;

    return parseAnalysisResponse(analysisText, marketData);
  } catch (error) {
    console.error("Error analyzing market:", error);
    throw error;
  }
}

function createAnalysisPrompt(marketData: MarketData): string {
  return `
Analyze this Polymarket prediction market for potential disputes:

Market Details:
- Title: ${marketData.title}
- Description: ${marketData.description || "Not provided"}
- End Date: ${marketData.endDate || "Unknown"}
- Current Price: ${marketData.currentPrice || "Unknown"}
- Trading Volume: ${marketData.volume || "Unknown"}
- URL: ${marketData.url}

Analysis Requirements:
1. Identify potential dispute scenarios
2. Assess the quality of resolution criteria
3. Suggest evidence sources needed for disputes
4. Rate confidence in potential dispute outcomes (0-100%)
5. Provide detailed reasoning for your analysis

Response Format:
Please structure your response with:
- Executive Summary
- Potential Disputes (numbered list)
- Evidence Sources Required (numbered list)
- Confidence Score
- Detailed Reasoning

Be thorough and consider edge cases, ambiguous resolution criteria, and data availability issues.

IMPORTANT: Write your entire response using only plain text. Do not use any markdown formatting symbols like asterisks, underscores, hashtags, or backticks. Just use regular words and numbers.
`.trim();
}

function parseAnalysisResponse(
  analysisText: string,
  marketData: MarketData
): DisputeAnalysis {
  // Basic parsing - in production, you'd want more sophisticated parsing
  const potentialDisputes: string[] = [];
  const evidenceSources: string[] = [];
  
  // Extract potential disputes
  const disputesMatch = analysisText.match(/Potential Disputes:?\s*([\s\S]*?)(?=Evidence Sources|Confidence|$)/i);
  if (disputesMatch) {
    const lines = disputesMatch[1].split('\n').filter(line => line.trim());
    potentialDisputes.push(...lines.filter(line => /^\d+\./.test(line.trim())));
  }

  // Extract evidence sources
  const evidenceMatch = analysisText.match(/Evidence Sources:?\s*([\s\S]*?)(?=Confidence|Detailed Reasoning|$)/i);
  if (evidenceMatch) {
    const lines = evidenceMatch[1].split('\n').filter(line => line.trim());
    evidenceSources.push(...lines.filter(line => /^\d+\./.test(line.trim())));
  }

  // Extract confidence score
  const confidenceMatch = analysisText.match(/Confidence(?:\s+Score)?:?\s*(\d+)%?/i);
  const confidence = confidenceMatch ? parseInt(confidenceMatch[1]) : 50;

  // Extract reasoning
  const reasoningMatch = analysisText.match(/Detailed Reasoning:?\s*([\s\S]*?)$/i);
  const reasoning = reasoningMatch ? reasoningMatch[1].trim() : analysisText;

  return {
    marketData,
    analysisText,
    potentialDisputes,
    evidenceSources,
    confidence,
    reasoning,
    timestamp: Date.now(),
  };
}

export async function fetchMarketData(url: string): Promise<MarketData> {
  // For MVP, we'll use manual input
  // In production, you'd implement web scraping or use Polymarket's API
  return {
    url,
    title: "Market title will be extracted",
    description: "Paste or enter market details manually",
  };
}
