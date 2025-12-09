"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Briefcase, CheckCircle2 } from "lucide-react"

type Certificate = {
    id: string
    degree: string
    field_of_study: string
    gpa: number
    graduation_date: string
    blockchain_hash: string
    issued_at: string
    university_id: string
}

type Job = {
    id: string
    title: string
    company: string
    location: string
    type: string
    description: string
    requirements: any
    employer_id: string
    created_at: string
    users?: { organization: string }
    matchScore?: number
}

function calculateMatchScore(certificate: Certificate, job: Job): number {
    let score = 50 // Base score

    // Match based on field of study
    const jobTitle = job.title.toLowerCase()
    const field = certificate.field_of_study.toLowerCase()

    if (jobTitle.includes(field) || field.includes(jobTitle.split(" ")[0])) {
        score += 20
    }

    // GPA bonus
    if (certificate.gpa >= 3.7) {
        score += 15
    } else if (certificate.gpa >= 3.5) {
        score += 10
    } else if (certificate.gpa >= 3.0) {
        score += 5
    }

    // Degree level bonus
    if (certificate.degree.toLowerCase().includes("master")) {
        score += 10
    } else if (
        certificate.degree.toLowerCase().includes("phd") ||
        certificate.degree.toLowerCase().includes("doctorate")
    ) {
        score += 15
    }

    return Math.min(score, 100)
}

export function GraduateOverviewStats({
    certificates,
    jobs,
}: {
    certificates: Certificate[]
    jobs: Job[]
}) {
    // Calculate match scores for all jobs to find top match
    const jobsWithScores = jobs.map((job) => {
        const bestCertificate = certificates[0]
        const matchScore = bestCertificate ? calculateMatchScore(bestCertificate, job) : 50
        return { ...job, matchScore }
    })

    return (
        <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">My Certificates</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Award className="h-5 w-5 text-primary" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {certificates.length}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Verified credentials</p>
                </CardContent>
            </Card>
            <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Job Matches</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <Briefcase className="h-5 w-5 text-secondary" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                        {jobs.length}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Based on your qualifications</p>
                </CardContent>
            </Card>
            <Card className="border-2 border-green-500/20 hover:border-green-500/40 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Top Match</CardTitle>
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-green-600">
                        {jobsWithScores.length > 0 ? Math.max(...jobsWithScores.map((j) => j.matchScore)) : 0}%
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Match score</p>
                </CardContent>
            </Card>
        </div>
    )
}
