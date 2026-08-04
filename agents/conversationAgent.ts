/** @format */

import { groq } from "@/lib/groq";
import { CONVERSATION_PROMPT } from "./conversationPrompt";

export async function conversationAgent(message: string) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    temperature: 0.7,

    messages: [
      {
        role: "system",
        content: CONVERSATION_PROMPT,
      },
      {
        role: "user",
        content: message,
      },
    ],
  });
  return completion.choices[0].message.content;
}
