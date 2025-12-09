"use client"

import { useState, useEffect, useRef } from "react"
import { Message, Conversation } from "@/types/chat"
import { chatService } from "@/lib/chat-service"
import { createClient } from "@/lib/supabase/client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Phone, Video, MoreVertical } from "lucide-react"
import { format } from "date-fns"

interface ChatWindowProps {
    conversation: Conversation
    currentUser: { id: string; role: string }
}

export function ChatWindow({ conversation, currentUser }: ChatWindowProps) {
    const [messages, setMessages] = useState<Message[]>([])
    const [newMessage, setNewMessage] = useState("")
    const [sending, setSending] = useState(false)
    const scrollRef = useRef<HTMLDivElement>(null)
    const supabase = createClient()

    const otherParty = currentUser.role === "employer" ? conversation.candidate : conversation.employer
    const otherName = otherParty?.full_name || "Unknown User"

    // Fetch initial messages
    useEffect(() => {
        const loadMessages = async () => {
            const data = await chatService.getMessages(conversation.id)
            setMessages(data)
        }
        loadMessages()
    }, [conversation.id])

    // Subscribe to realtime messages
    useEffect(() => {
        const channel = supabase
            .channel(`chat:${conversation.id}`)
            .on(
                "postgres_changes",
                {
                    event: "INSERT",
                    schema: "public",
                    table: "messages",
                    filter: `conversation_id=eq.${conversation.id}`,
                },
                (payload) => {
                    const newMsg = payload.new as Message
                    setMessages((prev) => [...prev, newMsg])
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [conversation.id, supabase])

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages])

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newMessage.trim()) return

        setSending(true)
        try {
            await chatService.sendMessage(conversation.id, currentUser.id, newMessage)
            setNewMessage("")
        } catch (error) {
            console.error("Failed to send message", error)
        } finally {
            setSending(false)
        }
    }

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b flex justify-between items-center bg-card">
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${otherName}`} />
                        <AvatarFallback>{otherName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-semibold">{otherName}</h3>
                        <p className="text-xs text-muted-foreground">{conversation.job?.title}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon">
                        <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                        <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-muted/30" ref={scrollRef}>
                {messages.map((msg) => {
                    const isMe = msg.sender_id === currentUser.id
                    return (
                        <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                            <div
                                className={`max-w-[80%] rounded-lg p-3 ${isMe ? "bg-primary text-primary-foreground" : "bg-muted"
                                    }`}
                            >
                                <p className="text-sm">{msg.content}</p>
                                <span
                                    className={`text-xs mt-1 block ${isMe ? "text-primary-foreground/70" : "text-muted-foreground"
                                        }`}
                                >
                                    {format(new Date(msg.created_at), "p")}
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t bg-card">
                <form className="flex gap-2" onSubmit={handleSendMessage}>
                    <Input
                        placeholder="Type a message..."
                        className="flex-1"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        disabled={sending}
                    />
                    <Button type="submit" size="icon" disabled={sending || !newMessage.trim()}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </div>
        </div>
    )
}
