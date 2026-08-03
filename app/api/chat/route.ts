/** @format */

import { NextRequest, NextResponse } from "next/server";
import { refundAgent } from "@/agents/refundAgent";
import { error } from "console";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { message } = body;

    if (!message) {
      return NextResponse.json(
        {
          error: "Message is required.",
        },
        { status: 400 },
      );
    }

    const result = await refundAgent(message);
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}
