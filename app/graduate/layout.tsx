import { DashboardHeader } from "@/components/layout/dashboard-header"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function GraduateLayout({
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

    if (!profile || profile.role !== "graduate") {
        redirect("/auth/login")
    }

    return (
        <div className="min-h-screen bg-background">
            <DashboardHeader
                title={`Welcome, ${profile.full_name || "Graduate"}`}
                navigation={[
                    { label: "Overview", href: "/graduate" },
                    { label: "My Certificates", href: "/graduate/certificates" },
                    { label: "Jobs", href: "/graduate/jobs" },
                    { label: "Applications", href: "/graduate/applications" },
                    { label: "Messages", href: "/graduate/messages" },
                    { label: "Profile", href: "/graduate/profile" },
                    { label: "Settings", href: "/graduate/settings" },
                ]}
            />
            {children}
        </div>
    )
}
