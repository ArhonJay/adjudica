import { AIModel } from "./models";
import { Dispute } from "@/types/dispute";

export interface DisputeAnalysisInput {
  marketId: string;
  marketTitle: string;
  marketUrl: string;
  disputeTitle: string;
  disputeDescription: string;
  disputeType: string;
  evidence: Array<{
    type: string;
    content: string;
    description?: string;
  }>;
}

export interface DisputeAIAnalysis {
  confidence: number;
  recommendation: "support" | "reject" | "uncertain";
  reasoning: string;
  suggestedEvidence?: string[];
  potentialIssues?: string[];
}

const GITHUB_MODELS_ENDPOINT = "https://models.inference.ai.azure.com/chat/completions";

export async function analyzeMarketForDispute(
  input: DisputeAnalysisInput,
  model: AIModel
): Promise<DisputeAIAnalysis> {
  const prompt = `Analyze the following dispute claim for a prediction market:

Market: ${input.marketTitle}
Market URL: ${input.marketUrl}

Dispute Type: ${input.disputeType}
Dispute Title: ${input.disputeTitle}

Description:
${input.disputeDescription}

Evidence Provided:
${input.evidence.map((e, i) => `${i + 1}. [${e.type}] ${e.content}${e.description ? ` - ${e.description}` : ''}`).join('\n')}

Task: Evaluate this dispute claim and provide:
1. Your confidence level (0-100) in the validity of this dispute
2. Your recommendation (support, reject, or uncertain)
3. Detailed reasoning for your recommendation
4. Suggested additional evidence that would strengthen or weaken the claim
5. Potential issues or considerations

Format your response as plain text without markdown. Use simple labels followed by colons.`;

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
            content: "You are an expert dispute analyst for prediction markets. Evaluate dispute claims objectively and provide clear, actionable analysis. Write in plain text without markdown formatting. Do not use asterisks, hashtags, underscores, or special formatting characters.",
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
    const analysisText = data.choices[0]?.message?.content || "";

    return parseDisputeAnalysis(analysisText);
  } catch (error) {
    console.error("Error analyzing dispute:", error);
    throw error;
  }
}

function parseDisputeAnalysis(text: string): DisputeAIAnalysis {
  const lines = text.split('\n').filter(line => line.trim());
  
  let confidence = 50;
  let recommendation: "support" | "reject" | "uncertain" = "uncertain";
  let reasoning = "";
  const suggestedEvidence: string[] = [];
  const potentialIssues: string[] = [];

  let currentSection = "";

  for (const line of lines) {
    const lower = line.toLowerCase();
    
    if (lower.includes("confidence") && lower.includes(":")) {
      const match = line.match(/(\d+)/);
      if (match) {
        confidence = parseInt(match[1]);
      }
    } else if (lower.includes("recommendation") && lower.includes(":")) {
      if (lower.includes("support")) recommendation = "support";
      else if (lower.includes("reject")) recommendation = "reject";
      else recommendation = "uncertain";
    } else if (lower.includes("reasoning") && lower.includes(":")) {
      currentSection = "reasoning";
      const colonIndex = line.indexOf(":");
      if (colonIndex >= 0) {
        reasoning += line.substring(colonIndex + 1).trim() + " ";
      }
    } else if (lower.includes("suggested") || lower.includes("additional evidence")) {
      currentSection = "evidence";
    } else if (lower.includes("potential issues") || lower.includes("considerations")) {
      currentSection = "issues";
    } else {
      if (currentSection === "reasoning") {
        reasoning += line.trim() + " ";
      } else if (currentSection === "evidence") {
        const cleaned = line.replace(/^[\d\.\-\:]+\s*/, '').trim();
        if (cleaned) suggestedEvidence.push(cleaned);
      } else if (currentSection === "issues") {
        const cleaned = line.replace(/^[\d\.\-\:]+\s*/, '').trim();
        if (cleaned) potentialIssues.push(cleaned);
      }
    }
  }

  return {
    confidence: Math.min(100, Math.max(0, confidence)),
    recommendation,
    reasoning: reasoning.trim() || text.substring(0, 500),
    suggestedEvidence: suggestedEvidence.length > 0 ? suggestedEvidence : undefined,
    potentialIssues: potentialIssues.length > 0 ? potentialIssues : undefined,
  };
}
