import { DashboardHeader } from "@/components/layout/dashboard-header"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function AdminLayout({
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

    if (!profile || profile.role !== "admin") {
        redirect("/auth/login")
    }

    return (
        <div className="min-h-screen bg-background">
            <DashboardHeader
                title="Admin Console"
                navigation={[
                    { label: "Overview", href: "/admin" },
                    { label: "Universities", href: "/admin/universities" },
                    { label: "Certificates", href: "/admin/certificates" },
                    { label: "User Management", href: "/admin/users" },
                    { label: "System Health", href: "/admin/health" },
                    { label: "Audit Logs", href: "/admin/audit" },
                ]}
            />
            {children}
        </div>
    )
}
