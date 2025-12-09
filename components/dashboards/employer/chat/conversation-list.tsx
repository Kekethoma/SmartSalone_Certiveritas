"use client"

import { Conversation } from "@/types/chat"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"
import { cn } from "@/lib/utils"

interface ConversationListProps {
    conversations: Conversation[]
    selectedId?: string
    onSelect: (id: string) => void
    role: "employer" | "candidate"
}

export function ConversationList({
    conversations,
    selectedId,
    onSelect,
    role,
}: ConversationListProps) {
    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b">
                <h2 className="font-semibold text-lg">Messages</h2>
            </div>
            <div className="flex-1 overflow-y-auto">
                {conversations.length === 0 ? (
                    <div className="p-4 text-center text-muted-foreground text-sm">
                        No conversations yet.
                    </div>
                ) : (
                    conversations.map((conv) => {
                        const otherParty = role === "employer" ? conv.candidate : conv.employer
                        const otherName = otherParty?.full_name || "Unknown User"
                        const subtitle = conv.job?.title || "General Inquiry"

                        return (
                            <div
                                key={conv.id}
                                onClick={() => onSelect(conv.id)}
                                className={cn(
                                    "p-4 flex items-start gap-3 cursor-pointer transition-colors hover:bg-muted/50",
                                    selectedId === conv.id && "bg-muted"
                                )}
                            >
                                <Avatar>
                                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${otherName}`} />
                                    <AvatarFallback>{otherName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 overflow-hidden">
                                    <div className="flex justify-between items-start">
                                        <span className="font-medium truncate">{otherName}</span>
                                        {conv.last_message_at && (
                                            <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                                                {formatDistanceToNow(new Date(conv.last_message_at), { addSuffix: true })}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground truncate">{subtitle}</p>
                                </div>
                            </div>
                        )
                    })
                )}
            </div>
        </div>
    )
}
