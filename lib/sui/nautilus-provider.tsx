"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import {
  nautilusConfig,
  validateNautilusConfig,
  ComputationType,
  ComputationRequest,
  ComputationResult,
} from './nautilus-config';

interface NautilusContextType {
  isConnected: boolean;
  isProcessing: boolean;
  lastResult: ComputationResult | null;
  submitComputation: <T>(request: ComputationRequest) => Promise<ComputationResult<T>>;
  verifyAttestation: (attestation: string) => Promise<boolean>;
}

const NautilusContext = createContext<NautilusContextType | undefined>(undefined);

export function NautilusProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastResult, setLastResult] = useState<ComputationResult | null>(null);

  // Initialize connection to Nautilus enclave
  React.useEffect(() => {
    const initNautilus = async () => {
      const isValid = validateNautilusConfig();
      setIsConnected(isValid);
      
      if (!isValid) {
        console.warn('Nautilus configuration is invalid. Off-chain computation disabled.');
      }
    };

    initNautilus();
  }, []);

  /**
   * Submit computation request to Nautilus TEE
   */
  const submitComputation = useCallback(async <T,>(
    request: ComputationRequest
  ): Promise<ComputationResult<T>> => {
    if (!isConnected) {
      return {
        success: false,
        error: 'Nautilus not connected',
        timestamp: Date.now(),
      };
    }

    setIsProcessing(true);

    try {
      // Make request to Nautilus enclave
      const response = await fetch(`${nautilusConfig.enclaveEndpoint}/compute`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(nautilusConfig.computationTimeout),
      });

      if (!response.ok) {
        throw new Error(`Nautilus computation failed: ${response.statusText}`);
      }

      const result: ComputationResult<T> = await response.json();
      
      // Verify attestation if enabled
      if (nautilusConfig.enableAttestation && result.attestation) {
        const isValid = await verifyAttestation(result.attestation);
        if (!isValid) {
          throw new Error('TEE attestation verification failed');
        }
      }

      setLastResult(result);
      return result;
    } catch (error) {
      const errorResult: ComputationResult<T> = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: Date.now(),
      };
      
      setLastResult(errorResult);
      return errorResult;
    } finally {
      setIsProcessing(false);
    }
  }, [isConnected]);

  /**
   * Verify TEE attestation
   */
  const verifyAttestation = useCallback(async (attestation: string): Promise<boolean> => {
    try {
      const response = await fetch(`${nautilusConfig.enclaveEndpoint}/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          attestation,
          enclaveId: nautilusConfig.enclaveId,
        }),
      });

      if (!response.ok) {
        return false;
      }

      const { valid } = await response.json();
      return valid === true;
    } catch (error) {
      console.error('Attestation verification failed:', error);
      return false;
    }
  }, []);

  return (
    <NautilusContext.Provider
      value={{
        isConnected,
        isProcessing,
        lastResult,
        submitComputation,
        verifyAttestation,
      }}
    >
      {children}
    </NautilusContext.Provider>
  );
}

export function useNautilusContext() {
  const context = useContext(NautilusContext);
  if (context === undefined) {
    throw new Error('useNautilusContext must be used within a NautilusProvider');
  }
  return context;
}
