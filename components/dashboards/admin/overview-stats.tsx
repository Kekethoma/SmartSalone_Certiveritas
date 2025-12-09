"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, GraduationCap, Building2, FileText } from "lucide-react"

type User = {
    id: string
    role: string
}

type Certificate = {
    id: string
}

type Job = {
    id: string
}

export function AdminOverviewStats({
    users,
    certificates,
    jobs,
}: {
    users: User[]
    certificates: Certificate[]
    jobs: Job[]
}) {
    const graduatesCount = users.filter((u) => u.role === "graduate").length
    const employersCount = users.filter((u) => u.role === "employer").length
    const universitiesCount = users.filter((u) => u.role === "university").length

    return (
        <div className="grid md:grid-cols-4 gap-6">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {users.length}
                    </div>
                    <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{graduatesCount} Grads</span>
                        <span>•</span>
                        <span>{employersCount} Companies</span>
                    </div>
                </CardContent>
            </Card>
            <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Universities</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-secondary" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-secondary">{universitiesCount}</div>
                    <p className="text-xs text-muted-foreground mt-1">Registered institutions</p>
                </CardContent>
            </Card>
            <Card className="border-2 border-green-500/20 hover:border-green-500/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Certificates</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <GraduationCap className="h-5 w-5 text-green-600" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-green-600">{certificates.length}</div>
                    <p className="text-xs text-muted-foreground mt-1">Issued & verified</p>
                </CardContent>
            </Card>
            <Card className="border-2 border-blue-500/20 hover:border-blue-500/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-blue-600" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-blue-600">{jobs.length}</div>
                    <p className="text-xs text-muted-foreground mt-1">Job opportunities</p>
                </CardContent>
            </Card>
        </div>
    )
}
