interface ChatMessageProps {
    role: "user" | "assistant";
    content: string;
}

export default function ChatMessage({
    role,
    content,
}: ChatMessageProps) {
    const isUser = role === "user";

    return (
        <div
            className={`flex w-full ${isUser ? "justify-end" : "justify-start"
                }`}
        >
            <div
                className={`max-w-[80%] rounded-2xl px-5 py-4 shadow-md whitespace-pre-wrap ${isUser
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-gray-200"
                    }`}
            >
                <div className="mb-2 text-xs font-semibold opacity-70">
                    {isUser ? "You" : "AI Agent"}
                </div>

                <p className="leading-7">{content}</p>
            </div>
        </div>
    );
}