"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Briefcase,
    MapPin,
    Calendar,
    CheckCircle2,
    Clock,
    XCircle,
    Building2,
} from "lucide-react"

type Application = {
    id: string
    job_id: string
    applicant_id: string
    certificate_id: string
    match_score: number
    status: string
    applied_at: string
    jobs: {
        title: string
        company: string
        location: string
        users?: { organization: string }
    }
    certificates?: {
        degree: string
        field_of_study: string
    }
}

export function GraduateApplicationsList({ applications }: { applications: Application[] }) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case "accepted":
                return "bg-green-500 hover:bg-green-600"
            case "rejected":
                return "bg-red-500 hover:bg-red-600"
            case "reviewed":
                return "bg-blue-500 hover:bg-blue-600"
            default:
                return "bg-yellow-500 hover:bg-yellow-600"
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "accepted":
                return <CheckCircle2 className="h-4 w-4 mr-1" />
            case "rejected":
                return <XCircle className="h-4 w-4 mr-1" />
            case "reviewed":
                return <CheckCircle2 className="h-4 w-4 mr-1" />
            default:
                return <Clock className="h-4 w-4 mr-1" />
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">My Applications</h2>
                    <p className="text-muted-foreground">Track the status of your job applications</p>
                </div>
            </div>

            {applications.length === 0 ? (
                <Card>
                    <CardContent className="text-center py-12">
                        <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">
                            You haven't applied to any jobs yet. Visit the Job Opportunities page to find matches.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {applications.map((app) => (
                        <Card key={app.id} className="hover:shadow-md transition-shadow">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <CardTitle className="text-lg">{app.jobs.title}</CardTitle>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Building2 className="h-4 w-4" />
                                            <span className="font-medium">
                                                {app.jobs.users?.organization || app.jobs.company}
                                            </span>
                                        </div>
                                    </div>
                                    <Badge className={`${getStatusColor(app.status)} text-white`}>
                                        {getStatusIcon(app.status)}
                                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-3 gap-4 text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <MapPin className="h-4 w-4" />
                                        <span>{app.jobs.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Calendar className="h-4 w-4" />
                                        <span>Applied: {new Date(app.applied_at).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-muted-foreground">Match Score:</span>
                                        <Badge variant="outline" className="font-mono">
                                            {app.match_score}%
                                        </Badge>
                                    </div>
                                </div>
                                {app.certificates && (
                                    <div className="mt-4 pt-4 border-t flex items-center gap-2 text-sm text-muted-foreground">
                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                        <span>
                                            Applied with verified credential: {app.certificates.degree} in{" "}
                                            {app.certificates.field_of_study}
                                        </span>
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
