"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Briefcase,
    MapPin,
    Clock,
    Building2,
    ExternalLink,
    Filter,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

type Certificate = {
    id: string
    student_name: string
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

export function GraduateJobsList({
    jobs,
    certificates,
    userId,
}: {
    jobs: Job[]
    certificates: Certificate[]
    userId: string
}) {
    const [searchQuery, setSearchQuery] = useState("")
    const [minMatchScore, setMinMatchScore] = useState([70])
    const [applying, setApplying] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    // Calculate match scores for all jobs
    const jobsWithScores = jobs.map((job) => {
        const bestCertificate = certificates[0] // Use the first/best certificate
        const matchScore = bestCertificate ? calculateMatchScore(bestCertificate, job) : 50
        return { ...job, matchScore }
    })

    const filteredJobs = jobsWithScores.filter(
        (job) =>
            (job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                job.location.toLowerCase().includes(searchQuery.toLowerCase())) &&
            job.matchScore >= minMatchScore[0],
    )

    const handleApply = async (jobId: string, matchScore: number) => {
        setApplying(jobId)
        try {
            const certificateId = certificates[0]?.id || null

            const { error } = await supabase.from("applications").insert({
                job_id: jobId,
                applicant_id: userId,
                certificate_id: certificateId,
                match_score: matchScore,
                status: "pending",
            })

            if (error) throw error

            alert("Application submitted successfully!")
            router.refresh()
        } catch (error) {
            console.error("[v0] Error applying to job:", error)
            alert("Failed to apply. You may have already applied to this job.")
        } finally {
            setApplying(null)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Job Opportunities</h2>
                    <p className="text-muted-foreground">Find jobs that match your verified credentials</p>
                </div>
            </div>

            <Card className="border-2 border-primary/20">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Filter className="h-5 w-5 text-primary" />
                        <CardTitle className="text-lg">Filter Jobs</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <Label htmlFor="search">Search</Label>
                        <Input
                            id="search"
                            placeholder="Search jobs by title, company, or location..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="match-score">Minimum Match Score</Label>
                            <Badge variant="secondary" className="font-mono">
                                {minMatchScore[0]}%
                            </Badge>
                        </div>
                        <Slider
                            id="match-score"
                            min={0}
                            max={100}
                            step={5}
                            value={minMatchScore}
                            onValueChange={setMinMatchScore}
                            className="py-4"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>0%</span>
                            <span>50%</span>
                            <span>100%</span>
                        </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                        Showing <span className="font-semibold text-foreground">{filteredJobs.length}</span> of {jobs.length}{" "}
                        jobs
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-4">
                {filteredJobs.length === 0 ? (
                    <Card>
                        <CardContent className="text-center py-12">
                            <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <p className="text-muted-foreground">No jobs match your criteria. Try adjusting your filters.</p>
                        </CardContent>
                    </Card>
                ) : (
                    filteredJobs.map((job) => (
                        <Card key={job.id} className="hover:shadow-xl transition-all hover:border-primary/40 border-2">
                            <CardHeader>
                                <div className="flex items-start justify-between gap-4">
                                    <div className="space-y-2 flex-1">
                                        <CardTitle className="text-xl leading-tight">{job.title}</CardTitle>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Building2 className="h-4 w-4" />
                                            <span className="font-medium">{job.users?.organization || job.company}</span>
                                        </div>
                                    </div>
                                    <div className="text-right space-y-2">
                                        <Badge
                                            className={`${job.matchScore >= 90
                                                    ? "bg-gradient-to-r from-green-600 to-green-500"
                                                    : job.matchScore >= 80
                                                        ? "bg-gradient-to-r from-blue-600 to-blue-500"
                                                        : "bg-gradient-to-r from-gray-600 to-gray-500"
                                                } shadow-sm text-base px-3 py-1`}
                                        >
                                            {job.matchScore}% Match
                                        </Badge>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4 text-primary" />
                                        <span>{job.location}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Briefcase className="h-4 w-4 text-secondary" />
                                        <span>{job.type}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-4 w-4" />
                                        <span>{new Date(job.created_at).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <p className="text-sm leading-relaxed line-clamp-2">{job.description}</p>
                                {job.requirements && (
                                    <div className="space-y-2">
                                        <div className="text-sm font-medium">Requirements:</div>
                                        <div className="flex flex-wrap gap-2">
                                            {(Array.isArray(job.requirements) ? job.requirements : [])
                                                .slice(0, 5)
                                                .map((req: string, idx: number) => (
                                                    <Badge key={idx} variant="secondary" className="text-xs">
                                                        {req}
                                                    </Badge>
                                                ))}
                                        </div>
                                    </div>
                                )}
                                <div className="flex gap-2 pt-2">
                                    <Button
                                        className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                                        onClick={() => handleApply(job.id, job.matchScore)}
                                        disabled={applying === job.id}
                                    >
                                        {applying === job.id ? "Applying..." : "Apply Now"}
                                    </Button>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="outline" size="icon">
                                                <ExternalLink className="h-4 w-4" />
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-2xl">
                                            <DialogHeader>
                                                <DialogTitle className="text-2xl">{job.title}</DialogTitle>
                                                <DialogDescription className="text-base">
                                                    {job.users?.organization || job.company}
                                                </DialogDescription>
                                            </DialogHeader>
                                            <div className="space-y-4">
                                                <div className="flex flex-wrap gap-4 text-sm">
                                                    <div className="flex items-center gap-1">
                                                        <MapPin className="h-4 w-4" />
                                                        <span>{job.location}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Briefcase className="h-4 w-4" />
                                                        <span>{job.type}</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold mb-2">Description</h4>
                                                    <p className="text-sm text-muted-foreground leading-relaxed">{job.description}</p>
                                                </div>
                                                {job.requirements && Array.isArray(job.requirements) && (
                                                    <div>
                                                        <h4 className="font-semibold mb-2">Requirements</h4>
                                                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                                            {job.requirements.map((req: string, idx: number) => (
                                                                <li key={idx}>{req}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                                <div className="flex gap-2 pt-4 border-t">
                                                    <Button
                                                        className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                                                        onClick={() => handleApply(job.id, job.matchScore)}
                                                        disabled={applying === job.id}
                                                    >
                                                        {applying === job.id ? "Applying..." : "Apply Now"}
                                                        <ExternalLink className="h-4 w-4 ml-2" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
