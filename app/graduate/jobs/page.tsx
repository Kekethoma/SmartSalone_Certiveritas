import { createClient } from "@/lib/supabase/server"
import { GraduateJobsList } from "@/components/dashboards/graduate/jobs-list"
import { redirect } from "next/navigation"

export default async function GraduateJobsPage() {
    const supabase = await createClient()

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
        redirect("/auth/login")
    }

    const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single()

    // Fetch certificates for match score calculation
    const { data: certificates } = await supabase
        .from("certificates")
        .select("*")
        .or(`student_name.ilike.%${profile.full_name}%,student_name.ilike.%${user.email}%`)
        .eq("status", "verified")

    const { data: jobs } = await supabase
        .from("jobs")
        .select("*, users!jobs_employer_id_fkey(organization)")
        .eq("status", "active")
        .order("created_at", { ascending: false })

    return (
        <main className="container mx-auto px-4 py-8">
            <GraduateJobsList jobs={jobs || []} certificates={certificates || []} userId={user.id} />
        </main>
    )
}
