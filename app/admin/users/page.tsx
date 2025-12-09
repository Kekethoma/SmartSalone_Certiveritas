import { createClient } from "@/lib/supabase/server"
import { AdminUsersList } from "@/components/dashboards/admin/users-list"
import { redirect } from "next/navigation"

export default async function AdminUsersPage() {
    const supabase = await createClient()

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
        redirect("/auth/login")
    }

    const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single()

    if (!profile || profile.role !== "admin") {
        redirect("/auth/login")
    }

    const { data: users } = await supabase
        .from("users")
        .select("*")
        .order("created_at", { ascending: false })

    return (
        <main className="container mx-auto px-4 py-8">
            <AdminUsersList users={users || []} />
        </main>
    )
}
