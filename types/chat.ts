export type Conversation = {
    id: string
    employer_id: string
    candidate_id: string
    job_id: string
    last_message_at: string
    created_at: string
    candidate?: {
        full_name: string
        email: string
    }
    employer?: {
        organization: string
        full_name: string
    }
    job?: {
        title: string
    }
}

export type Message = {
    id: string
    conversation_id: string
    sender_id: string
    content: string
    is_read: boolean
    created_at: string
}
