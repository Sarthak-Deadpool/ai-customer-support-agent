"use client";

import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot } from "lucide-react";
import { ChatMessage as Message, ChatResponse } from "@/types/chat";

interface ChatWindowProps {
    setResponse: React.Dispatch<React.SetStateAction<ChatResponse | null>>;
}

export default function ChatWindow({ setResponse }: ChatWindowProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: crypto.randomUUID(),
            role: "assistant",
            content: `Hello!
I'm your AI Customer Support Agent.
I can help you with:

1. Processing refund requests
2. Checking refund eligibility
3. Explaining refund policies

How can I help you today?`
        },
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    async function sendMessage() {
        if (!input.trim() || loading) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: "user",
            content: input,
        };

        setMessages((prev) => [...prev, userMessage]);

        const currentInput = input;

        setInput("");

        setLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: currentInput,
                }),
            });

            const data: ChatResponse = await response.json();

            setResponse(data);

            const aiMessage: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                content: data.reply,
            };

            setMessages((prev) => [...prev, aiMessage]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    role: "assistant",
                    content:
                        "Something went wrong. Please try again.",
                },
            ]);
        }

        setLoading(false);
    }

    return (
        <Card className="chat-card flex h-[82vh] flex-col overflow-hidden rounded-2xl border shadow-xl">
            <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-blue-600" />
                    Customer Support Chat
                </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 overflow-hidden p-0">
                <ScrollArea className="h-full p-5">
                    <div className="space-y-4">
                        {messages.map((message) => (
                            <ChatMessage
                                key={message.id}
                                role={message.role}
                                content={message.content}
                            />
                        ))}

                        {loading && (
                            <ChatMessage
                                role="assistant"
                                content="AI is analyzing refund policy..."
                            />
                        )}

                        <div ref={bottomRef} />
                    </div>
                </ScrollArea>
            </CardContent>

            <div className="border-t bg-white p-4">
                <ChatInput
                    value={input}
                    onChange={setInput}
                    onSend={sendMessage}
                    loading={loading}
                />
            </div>

        </Card >
    );
}