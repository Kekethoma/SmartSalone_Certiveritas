"use client"

import { useState, useEffect } from "react"
import { Conversation } from "@/types/chat"
import { chatService } from "@/lib/chat-service"
import { ConversationList } from "./conversation-list"
import { ChatWindow } from "./chat-window"
import { Card } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"

interface ChatLayoutProps {
    user: {
        id: string
        role: string
    }
}

export function ChatLayout({ user }: ChatLayoutProps) {
    const [conversations, setConversations] = useState<Conversation[]>([])
    const [selectedId, setSelectedId] = useState<string | undefined>()
    const supabase = createClient()

    useEffect(() => {
        const loadConversations = async () => {
            const data = await chatService.getConversations(user.id, user.role as "employer" | "candidate")
            setConversations(data)
            if (data.length > 0 && !selectedId) {
                setSelectedId(data[0].id)
            }
        }
        loadConversations()

        // Subscribe to new conversations or updates
        const channel = supabase
            .channel("conversations_list")
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "conversations",
                    filter: `${user.role === "employer" ? "employer_id" : "candidate_id"}=eq.${user.id}`,
                },
                () => {
                    loadConversations()
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [user.id, user.role, selectedId, supabase])

    const selectedConversation = conversations.find((c) => c.id === selectedId)

    return (
        <div className="h-[calc(100vh-200px)] flex flex-col md:flex-row gap-4">
            {/* Sidebar - Conversation List */}
            <Card className="w-full md:w-80 flex flex-col overflow-hidden">
                <ConversationList
                    conversations={conversations}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                    role={user.role as "employer" | "candidate"}
                />
            </Card>

            {/* Main Chat Area */}
            <Card className="flex-1 flex flex-col overflow-hidden">
                {selectedConversation ? (
                    <ChatWindow conversation={selectedConversation} currentUser={user} />
                ) : (
                    <div className="flex-1 flex items-center justify-center text-muted-foreground">
                        Select a conversation to start chatting
                    </div>
                )}
            </Card>
        </div>
    )
}
