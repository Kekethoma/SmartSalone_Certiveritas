import { DashboardHeader } from "@/components/layout/dashboard-header"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function EmployerLayout({
    children,
}: {
    children: React.ReactNode
}) {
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

    return (
        <div className="min-h-screen bg-background">
            <DashboardHeader
                title={`Employer Portal - ${profile.organization || "Company"}`}
                navigation={[
                    { label: "Overview", href: "/employer" },
                    { label: "Job Postings", href: "/employer/jobs" },
                    { label: "Candidates", href: "/employer/candidates" },
                    { label: "Verify Credentials", href: "/employer/verify" },
                    { label: "Company Profile", href: "/employer/profile" },
                    { label: "Messages", href: "/employer/messages" },
                    { label: "Settings", href: "/employer/settings" },
                ]}
            />
            {children}
        </div>
    )
}
