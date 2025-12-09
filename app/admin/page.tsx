import { createClient } from "@/lib/supabase/server"
import { AdminOverviewStats } from "@/components/dashboards/admin/overview-stats"
import { redirect } from "next/navigation"

export default async function AdminDashboard() {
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

  const { data: users } = await supabase.from("users").select("id, role")
  const { data: certificates } = await supabase.from("certificates").select("id")
  const { data: jobs } = await supabase.from("jobs").select("id")

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Admin Console</h1>
        <p className="text-muted-foreground">System overview and management</p>
      </div>

      <AdminOverviewStats
        users={users || []}
        certificates={certificates || []}
        jobs={jobs || []}
      />
    </main>
  )
}
