import { createClient } from "@/lib/supabase/server"
import { EmployerOverviewStats } from "@/components/dashboards/employer/overview-stats"
import { redirect } from "next/navigation"

export default async function EmployerDashboard() {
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

  // Fetch applications for all jobs posted by this employer
  const { data: applications } = await supabase
    .from("applications")
    .select("*, certificates(status)")
    .in("job_id", jobs?.map((j) => j.id) || [])

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back, here's what's happening with your job postings.</p>
      </div>

      <EmployerOverviewStats jobs={jobs || []} applications={applications || []} />
    </main>
  )
}
