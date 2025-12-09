import { createClient } from "@/lib/supabase/server"
import { UniversityAlumniList } from "@/components/dashboards/university/alumni-list"
import { redirect } from "next/navigation"

export default async function UniversityAlumniPage() {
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
        .order("graduation_date", { ascending: false })

    return (
        <main className="container mx-auto px-4 py-8">
            <UniversityAlumniList certificates={certificates || []} />
        </main>
    )
}
