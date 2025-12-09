"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Briefcase, Plus, MapPin } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

type Job = {
    id: string
    title: string
    location: string
    type: string
    description: string
    requirements: any
    created_at: string
    status: string
}

type Profile = {
    organization: string | null
}

export function EmployerJobsList({
    jobs,
    profile,
    userId,
}: {
    jobs: Job[]
    profile: Profile
    userId: string
}) {
    const [isJobDialogOpen, setIsJobDialogOpen] = useState(false)
    const [posting, setPosting] = useState(false)
    const [newJob, setNewJob] = useState({
        title: "",
        location: "",
        type: "Full-time",
        description: "",
        requirements: "",
    })
    const router = useRouter()
    const supabase = createClient()

    const handlePostJob = async () => {
        if (!newJob.title || !newJob.location || !newJob.description) {
            alert("Please fill all required fields")
            return
        }

        setPosting(true)
        try {
            const requirementsArray = newJob.requirements
                .split("\n")
                .filter((r) => r.trim())
                .map((r) => r.trim())

            const { error } = await supabase.from("jobs").insert({
                title: newJob.title,
                company: profile.organization || "Company",
                location: newJob.location,
                type: newJob.type,
                description: newJob.description,
                requirements: requirementsArray,
                employer_id: userId,
                status: "active",
            })

            if (error) throw error

            alert("Job posted successfully!")
            setIsJobDialogOpen(false)
            setNewJob({
                title: "",
                location: "",
                type: "Full-time",
                description: "",
                requirements: "",
            })
            router.refresh()
        } catch (error) {
            console.error("[v0] Error posting job:", error)
            alert("Failed to post job")
        } finally {
            setPosting(false)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Job Postings</h2>
                    <p className="text-muted-foreground">Manage your open positions and track applicants</p>
                </div>
                <Dialog open={isJobDialogOpen} onOpenChange={setIsJobDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                            <Plus className="h-4 w-4 mr-2" />
                            Post New Job
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>Post New Job</DialogTitle>
                            <DialogDescription>Create a new job posting to attract qualified candidates</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="jobTitle">Job Title *</Label>
                                <Input
                                    id="jobTitle"
                                    placeholder="Senior Software Engineer"
                                    value={newJob.title}
                                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="location">Location *</Label>
                                    <Input
                                        id="location"
                                        placeholder="San Francisco, CA"
                                        value={newJob.location}
                                        onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="type">Job Type</Label>
                                    <Select value={newJob.type} onValueChange={(value) => setNewJob({ ...newJob, type: value })}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Full-time">Full-time</SelectItem>
                                            <SelectItem value="Part-time">Part-time</SelectItem>
                                            <SelectItem value="Contract">Contract</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Job Description *</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Describe the role, responsibilities, and what you're looking for..."
                                    rows={4}
                                    value={newJob.description}
                                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="requirements">Requirements (one per line)</Label>
                                <Textarea
                                    id="requirements"
                                    placeholder="Bachelor's degree in Computer Science&#10;5+ years experience&#10;React, Node.js"
                                    rows={4}
                                    value={newJob.requirements}
                                    onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setIsJobDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handlePostJob} disabled={posting}>
                                {posting ? "Posting..." : "Post Job"}
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardContent className="p-0">
                    {jobs.length === 0 ? (
                        <div className="text-center py-12">
                            <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <p className="text-muted-foreground">
                                No jobs posted yet. Create your first job posting to start attracting candidates.
                            </p>
                        </div>
                    ) : (
                        <div className="rounded-lg border-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Job Title</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Posted</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {jobs.map((job) => (
                                        <TableRow key={job.id}>
                                            <TableCell className="font-medium">{job.title}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1 text-muted-foreground">
                                                    <MapPin className="h-3 w-3" />
                                                    {job.location}
                                                </div>
                                            </TableCell>
                                            <TableCell>{job.type}</TableCell>
                                            <TableCell>{new Date(job.created_at).toLocaleDateString()}</TableCell>
                                            <TableCell>
                                                <Badge
                                                    className={
                                                        job.status === "active"
                                                            ? "bg-gradient-to-r from-green-600 to-green-500"
                                                            : "bg-gradient-to-r from-gray-600 to-gray-500"
                                                    }
                                                >
                                                    {job.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button variant="ghost" size="sm">
                                                            View
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent className="max-w-2xl">
                                                        <DialogHeader>
                                                            <DialogTitle>{job.title}</DialogTitle>
                                                            <DialogDescription>Job posting details</DialogDescription>
                                                        </DialogHeader>
                                                        <div className="space-y-4">
                                                            <div className="grid grid-cols-2 gap-4">
                                                                <div className="space-y-1">
                                                                    <div className="text-sm text-muted-foreground">Location</div>
                                                                    <div className="font-medium">{job.location}</div>
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <div className="text-sm text-muted-foreground">Type</div>
                                                                    <div className="font-medium">{job.type}</div>
                                                                </div>
                                                            </div>
                                                            <div className="space-y-1">
                                                                <div className="text-sm text-muted-foreground">Description</div>
                                                                <p className="text-sm leading-relaxed">{job.description}</p>
                                                            </div>
                                                            {job.requirements && Array.isArray(job.requirements) && (
                                                                <div className="space-y-2">
                                                                    <div className="text-sm text-muted-foreground">Requirements</div>
                                                                    <div className="flex flex-wrap gap-2">
                                                                        {job.requirements.map((req: string, idx: number) => (
                                                                            <Badge key={idx} variant="secondary">
                                                                                {req}
                                                                            </Badge>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                            <div className="flex items-center justify-between pt-4 border-t">
                                                                <div className="text-sm text-muted-foreground">
                                                                    Posted {new Date(job.created_at).toLocaleDateString()}
                                                                </div>
                                                                <Badge
                                                                    className={
                                                                        job.status === "active"
                                                                            ? "bg-gradient-to-r from-green-600 to-green-500"
                                                                            : "bg-gradient-to-r from-gray-600 to-gray-500"
                                                                    }
                                                                >
                                                                    {job.status}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                    </DialogContent>
                                                </Dialog>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
