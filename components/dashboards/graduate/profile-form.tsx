"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { User, Mail, Building } from "lucide-react"

type Profile = {
    id: string
    email: string
    full_name: string
    organization: string | null
    role: string
}

export function GraduateProfileForm({ profile }: { profile: Profile }) {
    const [loading, setLoading] = useState(false)
    const [fullName, setFullName] = useState(profile.full_name || "")
    const [organization, setOrganization] = useState(profile.organization || "")
    const supabase = createClient()
    const router = useRouter()

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const { error } = await supabase
                .from("users")
                .update({
                    full_name: fullName,
                    organization: organization,
                })
                .eq("id", profile.id)

            if (error) throw error

            alert("Profile updated successfully!")
            router.refresh()
        } catch (error) {
            console.error("Error updating profile:", error)
            alert("Failed to update profile")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">My Profile</h2>
                <p className="text-muted-foreground">Manage your personal information and account details</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your public profile information</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input id="email" value={profile.email} disabled className="pl-9 bg-muted" />
                            </div>
                            <p className="text-xs text-muted-foreground">Email address cannot be changed</p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="fullName"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="pl-9"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="organization">University / Organization (Optional)</Label>
                            <div className="relative">
                                <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="organization"
                                    value={organization}
                                    onChange={(e) => setOrganization(e.target.value)}
                                    className="pl-9"
                                    placeholder="University Name"
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <Button type="submit" disabled={loading}>
                                {loading ? "Saving..." : "Save Changes"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
