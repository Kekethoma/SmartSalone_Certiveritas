"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Award,
  Share2,
  Download,
  Briefcase,
  MapPin,
  Clock,
  Building2,
  ExternalLink,
  CheckCircle2,
  Hash,
  Calendar,
  GraduationCap,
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

type Profile = {
  id: string
  email: string
  full_name: string
  organization: string | null
  role: string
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

export function GraduateDashboardClient({
  profile,
  certificates,
  jobs,
  userId,
}: {
  profile: Profile
  certificates: Certificate[]
  jobs: Job[]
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

  const handleShare = (certificateId: string) => {
    const url = `${window.location.origin}/verify?hash=${certificates.find((c) => c.id === certificateId)?.blockchain_hash}`
    navigator.clipboard.writeText(url)
    alert("Certificate verification link copied to clipboard!")
  }

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      {/* Overview Stats */}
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

      {/* Main Content */}
      <Tabs defaultValue="certificates" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="certificates">My Certificates</TabsTrigger>
          <TabsTrigger value="jobs">Job Opportunities</TabsTrigger>
        </TabsList>

        <TabsContent value="certificates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">My Verified Certificates</CardTitle>
              <CardDescription>All your blockchain-verified academic credentials in one place</CardDescription>
            </CardHeader>
            <CardContent>
              {certificates.length === 0 ? (
                <div className="text-center py-12">
                  <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No certificates found. Contact your university to issue your credentials.
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {certificates.map((cert) => (
                    <Card
                      key={cert.id}
                      className="border-2 border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/10"
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <CardTitle className="text-lg">{cert.degree}</CardTitle>
                            <CardDescription className="text-base">{cert.field_of_study}</CardDescription>
                          </div>
                          <Badge className="bg-gradient-to-r from-green-600 to-green-500 shadow-sm">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <GraduationCap className="h-4 w-4 text-primary" />
                            <span>{cert.student_name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4 text-secondary" />
                            <span>Graduated: {new Date(cert.graduation_date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Award className="h-4 w-4 text-primary" />
                            <span>GPA: {cert.gpa.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Certificate Details</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-1">
                                    <div className="text-sm text-muted-foreground">Degree</div>
                                    <div className="font-medium">{cert.degree}</div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-sm text-muted-foreground">Field of Study</div>
                                    <div className="font-medium">{cert.field_of_study}</div>
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-1">
                                    <div className="text-sm text-muted-foreground">Student Name</div>
                                    <div className="font-medium">{cert.student_name}</div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-sm text-muted-foreground">GPA</div>
                                    <div className="font-medium">{cert.gpa.toFixed(2)}</div>
                                  </div>
                                </div>
                                <div className="space-y-1">
                                  <div className="text-sm text-muted-foreground">Graduation Date</div>
                                  <div className="font-medium">
                                    {new Date(cert.graduation_date).toLocaleDateString()}
                                  </div>
                                </div>
                                <div className="space-y-1">
                                  <div className="text-sm text-muted-foreground flex items-center gap-1">
                                    <Hash className="h-3 w-3" />
                                    Blockchain Hash
                                  </div>
                                  <div className="font-mono text-xs break-all bg-muted p-3 rounded-lg border">
                                    {cert.blockchain_hash}
                                  </div>
                                </div>
                                <Badge className="bg-gradient-to-r from-green-600 to-green-500">
                                  <CheckCircle2 className="h-3 w-3 mr-1" />
                                  Blockchain Verified
                                </Badge>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="outline" size="sm" onClick={() => handleShare(cert.id)}>
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jobs" className="space-y-6">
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
                          className={`${
                            job.matchScore >= 90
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
        </TabsContent>
      </Tabs>
    </main>
  )
}
