"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, CheckCircle2, GraduationCap, Award, Calendar } from "lucide-react"

type Application = {
    id: string
    match_score: number
    applied_at: string
    users?: {
        full_name: string
    }
    jobs?: {
        title: string
    }
    certificates?: {
        degree: string
        field_of_study: string
        gpa: number
        status: string
    }
}

export function EmployerCandidatesList({ applications }: { applications: Application[] }) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Candidate Applications</h2>
                    <p className="text-muted-foreground">Review applicants with blockchain-verified credentials</p>
                </div>
            </div>

            {applications.length === 0 ? (
                <Card>
                    <CardContent className="text-center py-12">
                        <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">
                            No applications yet. Candidates will appear here once they apply to your jobs.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {applications.map((app) => (
                        <Card key={app.id} className="border-2 hover:border-primary/40 transition-colors">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <CardTitle className="text-lg">{app.users?.full_name || "Candidate"}</CardTitle>
                                        <CardDescription>Applied for: {app.jobs?.title}</CardDescription>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge
                                            className={
                                                app.match_score >= 90
                                                    ? "bg-gradient-to-r from-green-600 to-green-500"
                                                    : app.match_score >= 80
                                                        ? "bg-gradient-to-r from-blue-600 to-blue-500"
                                                        : "bg-gradient-to-r from-gray-600 to-gray-500"
                                            }
                                        >
                                            {app.match_score}% Match
                                        </Badge>
                                        {app.certificates && (
                                            <Badge className="bg-gradient-to-r from-green-600 to-green-500">
                                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                                Verified
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {app.certificates && (
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <GraduationCap className="h-4 w-4 text-primary" />
                                            <span>{app.certificates.degree}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Award className="h-4 w-4 text-secondary" />
                                            <span>{app.certificates.field_of_study}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Award className="h-4 w-4" />
                                            <span>GPA: {app.certificates.gpa.toFixed(2)}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Calendar className="h-4 w-4" />
                                            <span>{new Date(app.applied_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
