/** @format */

import { groq } from "@/lib/groq";
import { SYSTEM_PROMPT } from "./systemPrompt";

import { getOrder } from "@/tools/getOrder";
import { getCustomer } from "@/tools/getCustomer";
import { getRefundPolicy } from "@/tools/getRefundPolicy";
import { validateRefund } from "@/tools/validateRefund";

import { classifyIntent } from "./intentClassifier";
import { conversationAgent } from "./conversationAgent";

export async function refundAgent(userMessage: string) {
  const logs: string[] = [];

  const log = (message: string) => {
    logs.push(
      `${new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })} • ${message}`,
    );
  };

  const intent = await classifyIntent(userMessage);

  switch (intent) {
    case "GREETING":
      log("Greeting detected");
      return {
        success: true,
        reply: await conversationAgent(userMessage),
        logs,
      };

    case "HELP":
      log("Help request detected");
      return {
        success: true,
        reply: await conversationAgent(userMessage),
        logs,
      };

    case "POLICY":
      const policy = getRefundPolicy();

      const completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: `Answer ONLY using this refund policy.

${policy}
`,
          },
          {
            role: "user",
            content: userMessage,
          },
        ],
      });
      log("Policy request");
      return {
        success: true,
        reply: completion.choices[0].message.content,
        logs,
      };
    case "UNKNOWN":
      log("Unknow request");
      return {
        success: true,
        reply: await conversationAgent(userMessage),
        logs,
      };
    case "REFUND":
      log("Refund request");
      break;
  }

  const match = userMessage.match(/ORD\d+/i);

  if (!match) {
    return {
      success: false,
      reply:
        "I'd be happy to help with your refund. Please provide your Order ID (e.g. ORD1001).",
      logs,
    };
  }

  const orderId = match[0].toUpperCase();

  log(`Searching order: ${orderId}`);

  const order = getOrder(orderId);

  if (!order) {
    log("Order not found");

    return {
      success: false,
      reply: `I couldn't find an order with ID ${orderId}`,
      logs,
    };
  }

  log("Order Found");

  const customer = getCustomer(order.customerId);

  if (!customer) {
    log("Customer not found.");

    return {
      success: false,
      reply: "Customer record not found.",
      logs,
    };
  }

  log(`Customer found: ${customer.name}`);

  const policy = getRefundPolicy();

  log("Refund policy loaded.");
  log("Starting refund validation.");

  const validation = validateRefund(order);

  log(validation.approved ? "Refund approved" : "Refund denied");

  log("Generating AI response");

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: `Customer Name: ${customer.name}
            
            Order: ${JSON.stringify(order, null, 2)}

            Refund Policy: ${policy}

            Validation Result: ${JSON.stringify(validation, null, 2)}

            Generate a polite customer support response.
            Do not change the validation result.  
            `,
      },
    ],
  });

  log("AI response generated");

  return {
    success: true,
    reply: completion.choices[0].message.content,
    logs,
    validation,
  };
}
