import { createClient } from "@/lib/supabase/server"
import { GraduateProfileForm } from "@/components/dashboards/graduate/profile-form"
import { redirect } from "next/navigation"

export default async function GraduateProfilePage() {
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
        <main className="container mx-auto px-4 py-8">
            <GraduateProfileForm profile={profile} />
        </main>
    )
}
