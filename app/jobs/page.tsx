"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, Briefcase, MapPin, DollarSign, Clock, Building2, Search, Filter } from "lucide-react"

type Job = {
  id: string
  title: string
  company: string
  location: string
  type: "Full-time" | "Part-time" | "Contract" | "Remote"
  salary: string
  postedDate: string
  matchScore?: number
  description: string
  requirements: string[]
}

const allJobs: Job[] = [
  {
    id: "1",
    title: "Senior Software Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120,000 - $180,000",
    postedDate: "2 days ago",
    description: "Join our engineering team to build scalable web applications using modern technologies.",
    requirements: ["Bachelor in CS", "5+ years experience", "React, Node.js", "System Design"],
  },
  {
    id: "2",
    title: "Data Scientist",
    company: "DataTech Solutions",
    location: "Remote",
    type: "Remote",
    salary: "$110,000 - $160,000",
    postedDate: "1 week ago",
    description: "Analyze complex datasets and build machine learning models to drive business insights.",
    requirements: ["Master in Data Science", "Python, R", "ML algorithms", "SQL"],
  },
  {
    id: "3",
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "New York, NY",
    type: "Full-time",
    salary: "$100,000 - $140,000",
    postedDate: "3 days ago",
    description: "Build and maintain web applications in a fast-paced startup environment.",
    requirements: ["Bachelor in CS or related", "React, TypeScript", "Node.js, PostgreSQL"],
  },
  {
    id: "4",
    title: "Machine Learning Engineer",
    company: "AI Innovations",
    location: "Boston, MA",
    type: "Full-time",
    salary: "$130,000 - $190,000",
    postedDate: "5 days ago",
    description: "Develop and deploy ML models at scale for enterprise clients.",
    requirements: ["Master in CS/DS", "TensorFlow, PyTorch", "MLOps", "Cloud platforms"],
  },
  {
    id: "5",
    title: "Frontend Developer",
    company: "Design Studio Pro",
    location: "Los Angeles, CA",
    type: "Full-time",
    salary: "$90,000 - $130,000",
    postedDate: "4 days ago",
    description: "Create beautiful, responsive user interfaces for web applications.",
    requirements: ["Bachelor in CS", "React, Vue or Angular", "CSS, HTML5", "UI/UX design"],
  },
  {
    id: "6",
    title: "DevOps Engineer",
    company: "CloudScale Inc.",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$115,000 - $165,000",
    postedDate: "1 week ago",
    description: "Manage cloud infrastructure and CI/CD pipelines for high-traffic applications.",
    requirements: ["Bachelor in CS", "AWS/Azure/GCP", "Docker, Kubernetes", "Terraform"],
  },
  {
    id: "7",
    title: "Backend Developer",
    company: "Enterprise Solutions Ltd",
    location: "Chicago, IL",
    type: "Contract",
    salary: "$95,000 - $135,000",
    postedDate: "6 days ago",
    description: "Design and implement robust backend systems for enterprise applications.",
    requirements: ["Bachelor in CS", "Java/Python/Node.js", "SQL databases", "RESTful APIs"],
  },
  {
    id: "8",
    title: "Data Engineer",
    company: "BigData Corp",
    location: "Remote",
    type: "Remote",
    salary: "$105,000 - $155,000",
    postedDate: "3 days ago",
    description: "Build and maintain data pipelines and infrastructure for analytics teams.",
    requirements: ["Bachelor in CS/DS", "Python, Spark", "SQL, NoSQL", "ETL processes"],
  },
]

export default function JobsPage() {
  const [jobs] = useState<Job[]>(allJobs)
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesLocation = locationFilter === "all" || job.location.includes(locationFilter)
    const matchesType = typeFilter === "all" || job.type === typeFilter

    return matchesSearch && matchesLocation && matchesType
  })

  const locations = Array.from(new Set(jobs.map((j) => j.location)))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-10 w-10">
              <img src="/logo.jpg" alt="SmartSalone Logo" className="object-contain w-full h-full rounded-md" />
            </div>
            <span className="text-xl font-bold">SmartSalone Certiveritas</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <Link href="/graduate">Graduate Portal</Link>
            </Button>
            <Button asChild>
              <Link href="/">Home</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Briefcase className="h-4 w-4" />
            <span>{filteredJobs.length} job opportunities available</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Find Your Next Role</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Browse opportunities from top employers looking for verified talent
          </p>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by job title, company, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                  {locations
                    .filter((l) => l !== "Remote")
                    .map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Full-time">Full-time</SelectItem>
                  <SelectItem value="Part-time">Part-time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Job Listings */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="text-xl">{job.title}</CardTitle>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="h-4 w-4" />
                      <span>{job.company}</span>
                    </div>
                  </div>
                  {job.matchScore && (
                    <Badge
                      className={
                        job.matchScore >= 90 ? "bg-green-600" : job.matchScore >= 80 ? "bg-blue-600" : "bg-gray-600"
                      }
                    >
                      {job.matchScore}% Match
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    <span>{job.type}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    <span>{job.salary}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{job.postedDate}</span>
                  </div>
                </div>
                <p className="text-sm">{job.description}</p>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Requirements:</div>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map((req, idx) => (
                      <Badge key={idx} variant="secondary">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button className="flex-1">View Details & Apply</Button>
                  <Button variant="outline">Save</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
