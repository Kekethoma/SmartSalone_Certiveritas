import { createClient } from "@/lib/supabase/server"
import { ChatLayout } from "../../../components/chat/chat-layout"
import { redirect } from "next/navigation"

export default async function GraduateMessagesPage() {
    const supabase = await createClient()

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
        redirect("/auth/login")
    }

    const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single()

    if (!profile || profile.role !== "graduate") {
        redirect("/auth/login")
    }

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
                <p className="text-muted-foreground">Chat with employers about your applications</p>
            </div>

            <ChatLayout user={{ id: user.id, role: profile.role }} />
        </main>
    )
}
