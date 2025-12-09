"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Users, CheckCircle2, FileCheck } from "lucide-react"

type Job = {
    id: string
    status: string
}

type Application = {
    id: string
    certificates?: {
        status: string
    }
}

export function EmployerOverviewStats({
    jobs,
    applications,
}: {
    jobs: Job[]
    applications: Application[]
}) {
    const activeJobs = jobs.filter((j) => j.status === "active").length
    const totalApplicants = applications.length
    const verifiedCandidates = applications.filter((a) => a.certificates?.status === "verified").length

    return (
        <div className="grid md:grid-cols-4 gap-6">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Briefcase className="h-5 w-5 text-primary" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {activeJobs}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Open positions</p>
                </CardContent>
            </Card>
            <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Applicants</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <Users className="h-5 w-5 text-secondary" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                        {totalApplicants}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Across all jobs</p>
                </CardContent>
            </Card>
            <Card className="border-2 border-green-500/20 hover:border-green-500/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Verified Candidates</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-green-600">{verifiedCandidates}</div>
                    <p className="text-xs text-muted-foreground mt-1">Blockchain confirmed</p>
                </CardContent>
            </Card>
            <Card className="border-2 border-blue-500/20 hover:border-blue-500/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <FileCheck className="h-5 w-5 text-blue-600" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-blue-600">{jobs.length}</div>
                    <p className="text-xs text-muted-foreground mt-1">All postings</p>
                </CardContent>
            </Card>
        </div>
    )
}
