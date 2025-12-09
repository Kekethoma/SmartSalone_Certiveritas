import { createClient } from "@/lib/supabase/server"
import { GraduateApplicationsList } from "@/components/dashboards/graduate/applications-list"
import { redirect } from "next/navigation"

export default async function GraduateApplicationsPage() {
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

    const { data: applications } = await supabase
        .from("applications")
        .select(`
      *,
      jobs (
        title,
        company,
        location,
        users!jobs_employer_id_fkey (
          organization
        )
      ),
      certificates (
        degree,
        field_of_study
      )
    `)
        .eq("applicant_id", user.id)
        .order("applied_at", { ascending: false })

    // Transform data to match component expectation
    const formattedApplications = applications?.map(app => ({
        ...app,
        jobs: {
            ...app.jobs,
            // Handle nested relation correctly if it returns an array or object
            users: Array.isArray(app.jobs.users) ? app.jobs.users[0] : app.jobs.users
        }
    })) || []

    return (
        <main className="container mx-auto px-4 py-8">
            <GraduateApplicationsList applications={formattedApplications} />
        </main>
    )
}
