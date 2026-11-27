export interface ValidationResult {
  valid: boolean;
  code: string;
  chain: string;
  message: string;
}
export function detectAddressPoisoning(candidate: string, trusted: string): boolean;
export function validateCryptoAddress(chain: string, address: string, memo?: string, trustedAddress?: string): ValidationResult;
