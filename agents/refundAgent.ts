/** @format */

import { groq } from "@/lib/groq";
import { SYSTEM_PROMPT } from "./systemPrompt";

import { getOrder } from "@/tools/getOrder";
import { getCustomer } from "@/tools/getCustomer";
import { getRefundPolicy } from "@/tools/getRefundPolicy";
import { validateRefund } from "@/tools/validateRefund";

export async function refundAgent(userMessage: string) {
  const match = userMessage.match(/ORD\d+/i);

  if (!match) {
    return {
      success: false,
      reply: "Please provide a valid Order ID (example: ORD1001).",
      logs: [],
    };
  }

  const orderId = match[0].toUpperCase();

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
