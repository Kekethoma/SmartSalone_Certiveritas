import { createClient } from "@/lib/supabase/server"
import { UniversityAnalyticsDashboard } from "@/components/dashboards/university/analytics-dashboard"
import { redirect } from "next/navigation"

export default async function UniversityAnalyticsPage() {
    const supabase = await createClient()

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
        redirect("/auth/login")
    }

    const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single()

    if (!profile || profile.role !== "university") {
        redirect("/auth/login")
    }

    return (
        <main className="container mx-auto px-4 py-8">
            <UniversityAnalyticsDashboard />
        </main>
    )
}
