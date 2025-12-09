import { createClient } from "@/lib/supabase/server"
import { EmployerJobsList } from "@/components/dashboards/employer/jobs-list"
import { redirect } from "next/navigation"

export default async function EmployerJobsPage() {
    const supabase = await createClient()

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
        redirect("/auth/login")
    }

    const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single()

    if (!profile || profile.role !== "employer") {
        redirect("/auth/login")
    }

    const { data: jobs } = await supabase
        .from("jobs")
        .select("*")
        .eq("employer_id", user.id)
        .order("created_at", { ascending: false })

    return (
        <main className="container mx-auto px-4 py-8">
            <EmployerJobsList jobs={jobs || []} profile={profile} userId={user.id} />
        </main>
    )
}
