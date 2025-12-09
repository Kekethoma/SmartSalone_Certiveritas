import { createClient } from "@/lib/supabase/server"
import { GraduateOverviewStats } from "@/components/dashboards/graduate/overview-stats"
import { redirect } from "next/navigation"

export default async function GraduateDashboard() {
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
    <main className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back, here's what's happening with your career.</p>
      </div>

      <GraduateOverviewStats certificates={certificates || []} jobs={jobs || []} />
    </main>
  )
}
