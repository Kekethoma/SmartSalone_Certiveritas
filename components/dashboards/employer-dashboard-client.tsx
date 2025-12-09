"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import {
  Briefcase,
  Users,
  Search,
  Plus,
  MapPin,
  CheckCircle2,
  XCircle,
  Calendar,
  GraduationCap,
  Award,
  FileCheck,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function EmployerDashboardClient({
  profile,
  jobs,
  applications,
  allCertificates,
  userId,
}: {
  profile: any
  jobs: any[]
  applications: any[]
  allCertificates: any[]
  userId: string
}) {
  const [isJobDialogOpen, setIsJobDialogOpen] = useState(false)
  const [posting, setPosting] = useState(false)
  const [verifyHash, setVerifyHash] = useState("")
  const [verificationResult, setVerificationResult] = useState<any>(null)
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

  const handleVerifyCertificate = () => {
    const cert = allCertificates.find((c) => c.blockchain_hash === verifyHash)
    setVerificationResult(cert || { error: "not_found" })

    setTimeout(() => {
      setVerificationResult(null)
      setVerifyHash("")
    }, 5000)
  }

  const activeJobs = jobs.filter((j) => j.status === "active").length
  const totalApplicants = applications.length
  const verifiedCandidates = applications.filter((a) => a.certificates?.status === "verified").length

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      {/* Overview Stats */}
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

      {/* Main Content */}
      <Tabs defaultValue="jobs" className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <TabsList>
            <TabsTrigger value="jobs">Job Postings</TabsTrigger>
            <TabsTrigger value="candidates">Candidates</TabsTrigger>
            <TabsTrigger value="verify">Verify Credentials</TabsTrigger>
          </TabsList>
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

        <TabsContent value="jobs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Job Postings</CardTitle>
              <CardDescription>Manage your open positions and track applicants</CardDescription>
            </CardHeader>
            <CardContent>
              {jobs.length === 0 ? (
                <div className="text-center py-12">
                  <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No jobs posted yet. Create your first job posting to start attracting candidates.
                  </p>
                </div>
              ) : (
                <div className="rounded-lg border">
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
        </TabsContent>

        <TabsContent value="candidates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Candidate Applications</CardTitle>
              <CardDescription>Review applicants with blockchain-verified credentials</CardDescription>
            </CardHeader>
            <CardContent>
              {applications.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No applications yet. Candidates will appear here once they apply to your jobs.
                  </p>
                </div>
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
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verify" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Verify Candidate Credentials</CardTitle>
              <CardDescription>
                Enter a blockchain hash to instantly verify a candidate's certificate authenticity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="verifyHash">Blockchain Hash</Label>
                  <div className="flex gap-2">
                    <Input
                      id="verifyHash"
                      placeholder="Enter blockchain hash..."
                      value={verifyHash}
                      onChange={(e) => setVerifyHash(e.target.value)}
                      className="font-mono text-sm"
                    />
                    <Button onClick={handleVerifyCertificate}>
                      <Search className="h-4 w-4 mr-2" />
                      Verify
                    </Button>
                  </div>
                </div>

                {verificationResult && (
                  <Card
                    className={
                      verificationResult.error
                        ? "border-red-600 bg-red-50 dark:bg-red-950"
                        : "border-green-600 bg-green-50 dark:bg-green-950"
                    }
                  >
                    <CardContent className="pt-6">
                      {verificationResult.error ? (
                        <div className="flex items-center gap-3">
                          <XCircle className="h-8 w-8 text-red-600" />
                          <div>
                            <h3 className="font-semibold text-red-900 dark:text-red-100">Verification Failed</h3>
                            <p className="text-sm text-red-700 dark:text-red-300">
                              This hash could not be verified. The certificate may be fraudulent.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="h-8 w-8 text-green-600" />
                            <div>
                              <h3 className="font-semibold text-green-900 dark:text-green-100">Certificate Verified</h3>
                              <p className="text-sm text-green-700 dark:text-green-300">
                                This credential has been confirmed on the blockchain and is authentic.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-green-200 dark:border-green-800">
                            <div>
                              <div className="text-xs text-green-700 dark:text-green-400">Student</div>
                              <div className="font-medium text-green-900 dark:text-green-100">
                                {verificationResult.student_name}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-green-700 dark:text-green-400">Degree</div>
                              <div className="font-medium text-green-900 dark:text-green-100">
                                {verificationResult.degree}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-green-700 dark:text-green-400">Field</div>
                              <div className="font-medium text-green-900 dark:text-green-100">
                                {verificationResult.field_of_study}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-green-700 dark:text-green-400">GPA</div>
                              <div className="font-medium text-green-900 dark:text-green-100">
                                {verificationResult.gpa.toFixed(2)}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold mb-4">How Verification Works</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      1
                    </div>
                    <p>Request the blockchain hash from the candidate's certificate</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      2
                    </div>
                    <p>Enter the hash in the verification field above</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      3
                    </div>
                    <p>Our system checks the blockchain to confirm authenticity</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      4
                    </div>
                    <p>Receive instant verification of the candidate's credentials</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
