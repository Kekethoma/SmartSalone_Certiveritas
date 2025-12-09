"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Building2, Globe, MapPin, Mail } from "lucide-react"

type Profile = {
    id: string
    email: string
    full_name: string
    organization: string | null
    role: string
}

export function EmployerProfileForm({ profile }: { profile: Profile }) {
    const [loading, setLoading] = useState(false)
    const [organization, setOrganization] = useState(profile.organization || "")
    const [fullName, setFullName] = useState(profile.full_name || "")
    const [website, setWebsite] = useState("https://example.com") // Placeholder as we don't have this field yet
    const [description, setDescription] = useState("Leading innovation in technology.") // Placeholder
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

            alert("Company profile updated successfully!")
            router.refresh()
        } catch (error) {
            console.error("Error updating profile:", error)
            alert("Failed to update profile")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Company Profile</h2>
                <p className="text-muted-foreground">Manage your company's public information and branding</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Company Details</CardTitle>
                    <CardDescription>This information will be visible to candidates</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="organization">Company Name</Label>
                                <div className="relative">
                                    <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="organization"
                                        value={organization}
                                        onChange={(e) => setOrganization(e.target.value)}
                                        className="pl-9"
                                        placeholder="Acme Corp"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="website">Website</Label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="website"
                                        value={website}
                                        onChange={(e) => setWebsite(e.target.value)}
                                        className="pl-9"
                                        placeholder="https://acme.com"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">About Company</Label>
                            <Textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={4}
                                placeholder="Tell candidates about your company culture and mission..."
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="fullName">Contact Person</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="fullName"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="pl-9"
                                    placeholder="Recruiter Name"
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
