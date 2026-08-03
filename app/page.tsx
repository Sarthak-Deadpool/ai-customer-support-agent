"use client";

import { useState } from "react";
import ChatWindow from "@/components/chat/ChatWindow";
import ReasoningLogs from "@/components/dashboard/ReasoningLogs";
import { ChatResponse } from "@/types/chat";

export default function Home() {
  const [response, setResponse] =
    useState<ChatResponse | null>(null);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mb-4">
        <h1 className="gradient-title text-3xl font-extrabold">
          AI Customer Support Agent
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChatWindow setResponse={setResponse} />
        </div>

        <ReasoningLogs response={response} />
      </div>
    </main>
  );
}