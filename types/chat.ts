/** @format */

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponse {
  success: boolean;
  reply: string;
  logs: string[];
  validation?: {
    approved: boolean;
    finalReason: string;
    checks: {
      rule: string;
      passed: boolean;
      message: string;
    }[];
  };
}
