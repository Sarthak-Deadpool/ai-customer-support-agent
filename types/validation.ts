/** @format */

export interface ValidationCheck {
  rule: string;
  passed: boolean;
  message: string;
}

export interface ValidationResult {
  approved: boolean;
  finalReason: string;
  checks: ValidationCheck[];
}
