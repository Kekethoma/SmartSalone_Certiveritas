import { createClient } from "@/lib/supabase/server"
import { EmployerVerifyTool } from "@/components/dashboards/employer/verify-tool"
import { redirect } from "next/navigation"

export default async function EmployerVerifyPage() {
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

    // Fetch all verified certificates for verification tool
    // In a real app, we might want to fetch this on demand via API, but for now fetching all verified certs is okay for MVP
    const { data: allCertificates } = await supabase
        .from("certificates")
        .select("*")
        .eq("status", "verified")

    return (
        <main className="container mx-auto px-4 py-8">
            <EmployerVerifyTool allCertificates={allCertificates || []} />
        </main>
    )
}
