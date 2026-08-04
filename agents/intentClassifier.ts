/** @format */

import { groq } from "@/lib/groq";

export type Intent = "GREETING" | "HELP" | "REFUND" | "POLICY" | "UNKNOWN";

export async function classifyIntent(message: string): Promise<Intent> {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0,

    messages: [
      {
        role: "system",
        content: `You are an intent classifier.

Classify the user's message into ONLY one category.

GREETING
HELP
REFUND
POLICY
UNKNOWN

Return ONLY the category name.

Examples:

Hi → GREETING

Hello → GREETING

What can you do → HELP

How does refund work → POLICY

Can I refund a gift card → POLICY

Refund ORD1005 → REFUND

I want my money back → REFUND

Who won the world cup → UNKNOWN`,
      },
      {
        role: "user",
        content: message,
      },
    ],
  });

  return completion.choices[0].message.content?.trim() as Intent;
}
