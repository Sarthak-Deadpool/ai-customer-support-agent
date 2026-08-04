"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { BrainCircuit } from "lucide-react";
import { ChatResponse } from "@/types/chat";

interface ReasoningLogsProps {
    response: ChatResponse | null;
}

export default function ReasoningLogs({
    response,
}: ReasoningLogsProps) {
    return (
        <Card className="h-[82vh] flex-col shadow-xl">
            <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-violet-600" />
                    Agent Dashboard
                </CardTitle>
            </CardHeader>

            <CardContent className="p-4">
                <ScrollArea className="h-[68vh] pr-2">
                    {!response ? (
                        <p className="text-sm text-gray-500">
                            Submit a refund request to view the agent reasoning.
                        </p>
                    ) : (
                        <div className="space-y-5">
                            {/* Decision */}
                            <div>
                                {response.validation && (
                                    <div>
                                        <h3 className="mb-2 font-semibold">
                                            Final Decision
                                        </h3>

                                        <Badge
                                            className={
                                                response.validation.approved
                                                    ? "bg-green-600"
                                                    : "bg-red-600"
                                            }
                                        >
                                            {response.validation.approved
                                                ? "APPROVED"
                                                : "DENIED"}
                                        </Badge>
                                    </div>
                                )}
                            </div>

                            {/* Logs */}
                            <div>
                                <h3 className="mb-3 font-semibold">
                                    Agent Reasoning Logs
                                </h3>

                                <div className="space-y-2">
                                    {response.logs.map((log, index) => (
                                        <div
                                            key={index}
                                            className="rounded-md border bg-slate-50 p-3 text-sm"
                                        >
                                            {log}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Validation */}
                            {response.validation && (
                                <div>
                                    <h3 className="mb-3 font-semibold">
                                        Validation Checks
                                    </h3>

                                    <div className="space-y-3">
                                        {response.validation.checks.map(
                                            (check, index) => (
                                                <div
                                                    key={index}
                                                    className="rounded-lg border p-3"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <p className="font-medium">
                                                            {check.rule}
                                                        </p>

                                                        <Badge
                                                            className={
                                                                check.passed
                                                                    ? "bg-green-600"
                                                                    : "bg-red-600"
                                                            }
                                                        >
                                                            {check.passed
                                                                ? "Passed"
                                                                : "Failed"}
                                                        </Badge>
                                                    </div>

                                                    <p className="mt-2 text-sm text-gray-600">
                                                        {check.message}
                                                    </p>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </ScrollArea>
            </CardContent>
        </Card>
    );
}