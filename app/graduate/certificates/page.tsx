import { createClient } from "@/lib/supabase/server"
import { GraduateCertificatesList } from "@/components/dashboards/graduate/certificates-list"
import { redirect } from "next/navigation"

export default async function GraduateCertificatesPage() {
    const supabase = await createClient()

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
        redirect("/auth/login")
    }

    const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single()

    const { data: certificates } = await supabase
        .from("certificates")
        .select("*")
        .or(`student_name.ilike.%${profile.full_name}%,student_name.ilike.%${user.email}%`)
        .eq("status", "verified")

    return (
        <main className="container mx-auto px-4 py-8">
            <GraduateCertificatesList certificates={certificates || []} />
        </main>
    )
}
