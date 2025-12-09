import { createClient } from "@/lib/supabase/client"
import { Conversation, Message } from "@/types/chat"

export const chatService = {
    // Fetch all conversations for the current user
    async getConversations(userId: string, role: "employer" | "candidate") {
        const supabase = createClient()
        const column = role === "employer" ? "employer_id" : "candidate_id"
        const otherTable = role === "employer" ? "candidate:users!candidate_id(full_name, email)" : "employer:users!employer_id(organization, full_name)"

        const { data, error } = await supabase
            .from("conversations")
            .select(`
        *,
        ${otherTable},
        job:jobs(title)
      `)
            .eq(column, userId)
            .order("last_message_at", { ascending: false })

        if (error) {
            console.error("Error fetching conversations:", JSON.stringify(error, null, 2))
            return []
        }

        return data as Conversation[]
    },

    // Fetch messages for a specific conversation
    async getMessages(conversationId: string) {
        const supabase = createClient()

        const { data, error } = await supabase
            .from("messages")
            .select("*")
            .eq("conversation_id", conversationId)
            .order("created_at", { ascending: true })

        if (error) {
            console.error("Error fetching messages:", error)
            return []
        }

        return data as Message[]
    },

    // Send a new message
    async sendMessage(conversationId: string, senderId: string, content: string) {
        const supabase = createClient()

        const { data, error } = await supabase
            .from("messages")
            .insert({
                conversation_id: conversationId,
                sender_id: senderId,
                content,
            })
            .select()
            .single()

        if (error) {
            console.error("Error sending message:", error)
            throw error
        }

        // Update last_message_at in conversation
        await supabase
            .from("conversations")
            .update({ last_message_at: new Date().toISOString() })
            .eq("id", conversationId)

        return data as Message
    },

    // Create a new conversation (if it doesn't exist)
    async createConversation(employerId: string, candidateId: string, jobId: string) {
        const supabase = createClient()

        // Check if exists first
        const { data: existing } = await supabase
            .from("conversations")
            .select("*")
            .eq("employer_id", employerId)
            .eq("candidate_id", candidateId)
            .eq("job_id", jobId)
            .single()

        if (existing) return existing

        const { data, error } = await supabase
            .from("conversations")
            .insert({
                employer_id: employerId,
                candidate_id: candidateId,
                job_id: jobId,
            })
            .select()
            .single()

        if (error) throw error

        return data as Conversation
    }
}
