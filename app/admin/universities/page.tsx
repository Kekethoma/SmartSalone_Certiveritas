import { createClient } from "@/lib/supabase/server"
import { AdminUniversitiesList } from "@/components/dashboards/admin/universities-list"
import { redirect } from "next/navigation"

export default async function AdminUniversitiesPage() {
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

    const { data: universities } = await supabase
        .from("users")
        .select("*")
        .eq("role", "university")
        .order("created_at", { ascending: false })

    return (
        <main className="container mx-auto px-4 py-8">
            <AdminUniversitiesList universities={universities || []} />
        </main>
    )
}
