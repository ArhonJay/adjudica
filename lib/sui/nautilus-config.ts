/**
 * Nautilus Configuration for Off-Chain Computation
 * 
 * Nautilus is used for secure off-chain dispute resolution calculations
 * using Trusted Execution Environments (TEEs) on AWS Nitro Enclaves.
 */

export interface NautilusConfig {
  // TEE Enclave endpoint
  enclaveEndpoint: string;
  // Enclave identifier for verification
  enclaveId: string;
  // Whether to enable attestation verification
  enableAttestation: boolean;
  // Timeout for computation requests (ms)
  computationTimeout: number;
}

// Default Nautilus configuration
export const nautilusConfig: NautilusConfig = {
  enclaveEndpoint: process.env.NEXT_PUBLIC_NAUTILUS_ENDPOINT || 'https://nautilus-enclave.example.com',
  enclaveId: process.env.NEXT_PUBLIC_NAUTILUS_ENCLAVE_ID || '',
  enableAttestation: process.env.NODE_ENV === 'production',
  computationTimeout: 30000, // 30 seconds
};

/**
 * Dispute Resolution Computation Types
 */
export enum ComputationType {
  DISPUTE_ANALYSIS = 'dispute_analysis',
  EVIDENCE_VERIFICATION = 'evidence_verification',
  OUTCOME_CALCULATION = 'outcome_calculation',
  CONSENSUS_AGGREGATION = 'consensus_aggregation',
}

/**
 * Computation Request Interface
 */
export interface ComputationRequest {
  type: ComputationType;
  data: unknown;
  metadata?: Record<string, unknown>;
}

/**
 * Computation Result Interface
 */
export interface ComputationResult<T = unknown> {
  success: boolean;
  result?: T;
  error?: string;
  attestation?: string; // TEE attestation proof
  timestamp: number;
}

/**
 * Validate Nautilus configuration
 */
export function validateNautilusConfig(): boolean {
  if (!nautilusConfig.enclaveEndpoint) {
    console.warn('Nautilus enclave endpoint not configured');
    return false;
  }
  
  if (nautilusConfig.enableAttestation && !nautilusConfig.enclaveId) {
    console.warn('Nautilus enclave ID required for attestation');
    return false;
  }
  
  return true;
}
