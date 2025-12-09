"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Bell, Lock, Users } from "lucide-react"

export function EmployerSettingsForm() {
    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
                <p className="text-muted-foreground">Manage your account preferences and security</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="h-5 w-5" />
                        Notifications
                    </CardTitle>
                    <CardDescription>Configure how you want to receive alerts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label>New Applications</Label>
                            <p className="text-sm text-muted-foreground">Get notified when a candidate applies</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label>Message Alerts</Label>
                            <p className="text-sm text-muted-foreground">Receive emails for new messages</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Team Management
                    </CardTitle>
                    <CardDescription>Manage who has access to your company account</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label>Allow Team Access</Label>
                            <p className="text-sm text-muted-foreground">Enable other team members to join</p>
                        </div>
                        <Switch />
                    </div>
                    <Button variant="outline" className="w-full">Invite Team Member</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lock className="h-5 w-5" />
                        Security
                    </CardTitle>
                    <CardDescription>Manage your password and account security</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button variant="outline">Change Password</Button>
                    <Button variant="destructive" className="ml-4">
                        Delete Account
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
