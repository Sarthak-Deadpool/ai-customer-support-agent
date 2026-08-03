import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChatInputProps {
    value: string;
    onChange: (value: string) => void;
    onSend: () => void;
    loading: boolean;
}

export default function ChatInput({
    value,
    onChange,
    onSend,
    loading,
}: ChatInputProps) {
    return (
        <div className="flex items-center gap-3 rounded-xl border bg-white p-3 shadow-sm">
            <Input
                value={value}
                placeholder="Ask for a refund... e.g. 'Refund ORD1001'"
                className="border-0 shadow-none focus-visible:ring-0 text-base"
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" && !loading) {
                        onSend();
                    }
                }}
            />

            <Button
                onClick={onSend}
                disabled={loading || !value.trim()}
                className="flex items-center gap-2"
            >
                {loading ? (
                    <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Thinking...
                    </>
                ) : (
                    <>
                        <SendHorizontal size={18} />
                        Send
                    </>
                )}
            </Button>
        </div>
    );
}