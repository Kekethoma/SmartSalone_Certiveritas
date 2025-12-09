import { createClient } from "@/lib/supabase/server"
import { EmployerCandidatesList } from "@/components/dashboards/employer/candidates-list"
import { redirect } from "next/navigation"

export default async function EmployerCandidatesPage() {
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
        .select("id")
        .eq("employer_id", user.id)

    const { data: applications } = await supabase
        .from("applications")
        .select(`
      *,
      users (full_name),
      jobs (title),
      certificates (degree, field_of_study, gpa, status)
    `)
        .in("job_id", jobs?.map((j) => j.id) || [])
        .order("applied_at", { ascending: false })

    // Transform data to match component expectation
    const formattedApplications = applications?.map(app => ({
        ...app,
        users: Array.isArray(app.users) ? app.users[0] : app.users,
        jobs: Array.isArray(app.jobs) ? app.jobs[0] : app.jobs,
        certificates: Array.isArray(app.certificates) ? app.certificates[0] : app.certificates
    })) || []

    return (
        <main className="container mx-auto px-4 py-8">
            <EmployerCandidatesList applications={formattedApplications} />
        </main>
    )
}
