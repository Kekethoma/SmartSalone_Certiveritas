import { DashboardHeader } from "@/components/layout/dashboard-header"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function UniversityLayout({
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

    if (!profile || profile.role !== "university") {
        redirect("/auth/login")
    }

    return (
        <div className="min-h-screen bg-background">
            <DashboardHeader
                title={`University Portal - ${profile.organization || "University"}`}
                navigation={[
                    { label: "Overview", href: "/university" },
                    { label: "Issued Certificates", href: "/university/certificates" },
                    { label: "Issue New", href: "/university/upload" },
                    { label: "Bulk Issue", href: "/university/bulk-upload" },
                    { label: "Analytics", href: "/university/analytics" },
                    { label: "Alumni", href: "/university/alumni" },
                ]}
            />
            {children}
        </div>
    )
}
