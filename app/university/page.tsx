import { createClient } from "@/lib/supabase/server"
import { UniversityOverviewStats } from "@/components/dashboards/university/overview-stats"
import { redirect } from "next/navigation"

export default async function UniversityDashboard() {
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

  const { data: certificates } = await supabase
    .from("certificates")
    .select("*")
    .eq("university_id", user.id)
    .order("issued_at", { ascending: false })

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back, here's the status of your issued credentials.</p>
      </div>

      <UniversityOverviewStats certificates={certificates || []} />
    </main>
  )
}
