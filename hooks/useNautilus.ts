"use client";

import { useCallback } from 'react';
import { useNautilusContext } from '@/lib/sui/nautilus-provider';
import {
  ComputationType,
  ComputationRequest,
  ComputationResult,
} from '@/lib/sui/nautilus-config';

/**
 * Hook for interacting with Nautilus off-chain computation
 */
export function useNautilus() {
  const {
    isConnected,
    isProcessing,
    lastResult,
    submitComputation,
    verifyAttestation,
  } = useNautilusContext();

  /**
   * Submit dispute analysis computation
   */
  const analyzeDispute = useCallback(async (disputeData: {
    disputeId: string;
    evidence: unknown[];
    metadata?: Record<string, unknown>;
  }): Promise<ComputationResult> => {
    const request: ComputationRequest = {
      type: ComputationType.DISPUTE_ANALYSIS,
      data: disputeData,
      metadata: {
        timestamp: Date.now(),
        ...disputeData.metadata,
      },
    };

    return submitComputation(request);
  }, [submitComputation]);

  /**
   * Verify evidence authenticity
   */
  const verifyEvidence = useCallback(async (evidenceData: {
    evidenceId: string;
    content: unknown;
    signature?: string;
  }): Promise<ComputationResult> => {
    const request: ComputationRequest = {
      type: ComputationType.EVIDENCE_VERIFICATION,
      data: evidenceData,
    };

    return submitComputation(request);
  }, [submitComputation]);

  /**
   * Calculate dispute outcome
   */
  const calculateOutcome = useCallback(async (outcomeData: {
    disputeId: string;
    votes: unknown[];
    weights?: number[];
  }): Promise<ComputationResult> => {
    const request: ComputationRequest = {
      type: ComputationType.OUTCOME_CALCULATION,
      data: outcomeData,
    };

    return submitComputation(request);
  }, [submitComputation]);

  /**
   * Aggregate consensus from multiple sources
   */
  const aggregateConsensus = useCallback(async (consensusData: {
    disputeId: string;
    sources: unknown[];
    algorithm?: string;
  }): Promise<ComputationResult> => {
    const request: ComputationRequest = {
      type: ComputationType.CONSENSUS_AGGREGATION,
      data: consensusData,
    };

    return submitComputation(request);
  }, [submitComputation]);

  return {
    // Connection status
    isConnected,
    isProcessing,
    lastResult,
    
    // Computation methods
    analyzeDispute,
    verifyEvidence,
    calculateOutcome,
    aggregateConsensus,
    
    // Utility methods
    submitComputation,
    verifyAttestation,
  };
}
