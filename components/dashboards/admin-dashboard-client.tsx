"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Users,
  Award,
  Briefcase,
  Search,
  Calendar,
  Building2,
  GraduationCap,
  CheckCircle2,
  XCircle,
  Clock,
  ScrollText,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

type University = {
  id: string
  name: string
  domain: string
  approved: boolean
  created_at: string
}

type AuditLog = {
  id: string
  user_id: string | null
  action: string
  target_type: string
  target_id: string | null
  details: any
  timestamp: string
}

type Certificate = {
  id: string
  student_name: string
  degree: string
  field_of_study: string
  gpa: number
  graduation_date: string
  blockchain_hash: string
  issued_at: string
  status: string
  university_id: string
}

type Job = {
  id: string
  title: string
  company: string
  location: string
  type: string
  description: string
  created_at: string
  status: string
  users?: { organization: string }
}

type User = {
  id: string
  email: string
  full_name: string
  organization: string | null
  role: string
  created_at: string
}

export function AdminDashboardClient({
  profile,
  stats,
  universities,
  recentCertificates,
  recentJobs,
  allUsers,
  auditLogs,
}: {
  profile: any
  stats: {
    totalUsers: number
    totalCertificates: number
    totalJobs: number
    totalApplications: number
    totalUniversities: number
    pendingUniversities: number
    pendingCertificates: number
  }
  universities: University[]
  recentCertificates: Certificate[]
  recentJobs: Job[]
  allUsers: User[]
  auditLogs: AuditLog[]
}) {
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleApproveUniversity = async (universityId: string, approved: boolean) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/universities/${universityId}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved }),
      })

      if (!response.ok) throw new Error("Failed to update university")

      toast({
        title: approved ? "University Approved" : "University Rejected",
        description: `University has been ${approved ? "approved" : "rejected"} successfully.`,
      })

      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update university status",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyCertificate = async (certificateId: string, status: "verified" | "rejected") => {
    setLoading(true)
    try {
      const response = await fetch(`/api/certificates/${certificateId}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })

      if (!response.ok) throw new Error("Failed to update certificate")

      toast({
        title: status === "verified" ? "Certificate Verified" : "Certificate Rejected",
        description: `Certificate has been ${status} successfully.`,
      })

      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update certificate status",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const filteredUsers = allUsers.filter(
    (user) =>
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-gradient-to-r from-purple-600 to-purple-500"
      case "university":
        return "bg-gradient-to-r from-blue-600 to-blue-500"
      case "employer":
        return "bg-gradient-to-r from-green-600 to-green-500"
      case "graduate":
        return "bg-gradient-to-r from-teal-600 to-teal-500"
      default:
        return "bg-gradient-to-r from-gray-600 to-gray-500"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
      case "approved":
        return (
          <Badge className="bg-gradient-to-r from-green-600 to-green-500">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            {status}
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-gradient-to-r from-yellow-600 to-yellow-500">
            <Clock className="h-3 w-3 mr-1" />
            {status}
          </Badge>
        )
      case "rejected":
        return (
          <Badge className="bg-gradient-to-r from-red-600 to-red-500">
            <XCircle className="h-3 w-3 mr-1" />
            {status}
          </Badge>
        )
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      {/* Overview Stats */}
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
              {stats.totalUsers}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Registered users</p>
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
            <div className="text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              {stats.totalUniversities}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{stats.pendingUniversities} pending approval</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-500/20 hover:border-green-500/40 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Certificates</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <Award className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.totalCertificates}</div>
            <p className="text-xs text-muted-foreground mt-1">{stats.pendingCertificates} pending verification</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-500/20 hover:border-blue-500/40 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jobs & Applications</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats.totalJobs}</div>
            <p className="text-xs text-muted-foreground mt-1">{stats.totalApplications} applications</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="universities" className="space-y-6">
        <TabsList className="grid w-full max-w-3xl grid-cols-5">
          <TabsTrigger value="universities">Universities</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="jobs">Jobs</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="universities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">University Management</CardTitle>
              <CardDescription>Approve or reject university registrations</CardDescription>
            </CardHeader>
            <CardContent>
              {universities.length === 0 ? (
                <div className="text-center py-12">
                  <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No universities found</p>
                </div>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Domain</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Registered</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {universities.map((university) => (
                        <TableRow key={university.id}>
                          <TableCell className="font-medium">{university.name}</TableCell>
                          <TableCell className="font-mono text-sm">{university.domain}</TableCell>
                          <TableCell>
                            {university.approved ? (
                              <Badge className="bg-gradient-to-r from-green-600 to-green-500">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Approved
                              </Badge>
                            ) : (
                              <Badge className="bg-gradient-to-r from-yellow-600 to-yellow-500">
                                <Clock className="h-3 w-3 mr-1" />
                                Pending
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>{new Date(university.created_at).toLocaleDateString()}</TableCell>
                          <TableCell>
                            {!university.approved && (
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => handleApproveUniversity(university.id, true)}
                                  disabled={loading}
                                  className="bg-gradient-to-r from-green-600 to-green-500"
                                >
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleApproveUniversity(university.id, false)}
                                  disabled={loading}
                                >
                                  Reject
                                </Button>
                              </div>
                            )}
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

        <TabsContent value="certificates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Certificate Management</CardTitle>
              <CardDescription>Verify or reject certificate submissions</CardDescription>
            </CardHeader>
            <CardContent>
              {recentCertificates.length === 0 ? (
                <div className="text-center py-12">
                  <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No certificates found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentCertificates.map((cert) => (
                    <Card key={cert.id} className="border-2 hover:border-primary/40 transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <CardTitle className="text-lg">{cert.student_name}</CardTitle>
                            <CardDescription>
                              {cert.degree} in {cert.field_of_study}
                            </CardDescription>
                          </div>
                          <div className="flex items-center gap-2">{getStatusBadge(cert.status)}</div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <GraduationCap className="h-4 w-4 text-primary" />
                            <span>GPA: {cert.gpa.toFixed(2)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(cert.graduation_date).toLocaleDateString()}</span>
                          </div>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                View Hash
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Blockchain Hash</DialogTitle>
                                <DialogDescription>Certificate verification hash</DialogDescription>
                              </DialogHeader>
                              <div className="font-mono text-xs break-all bg-muted p-4 rounded-lg border">
                                {cert.blockchain_hash}
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                        {cert.status === "pending" && (
                          <div className="flex items-center gap-2 pt-4 border-t">
                            <Button
                              size="sm"
                              onClick={() => handleVerifyCertificate(cert.id, "verified")}
                              disabled={loading}
                              className="bg-gradient-to-r from-green-600 to-green-500"
                            >
                              <CheckCircle2 className="h-4 w-4 mr-2" />
                              Verify
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleVerifyCertificate(cert.id, "rejected")}
                              disabled={loading}
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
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

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">User Management</CardTitle>
                  <CardDescription>View and manage all platform users</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Organization</TableHead>
                      <TableHead>Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground">
                          No users found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredUsers.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.full_name || "N/A"}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge className={getRoleBadgeColor(user.role)}>{user.role}</Badge>
                          </TableCell>
                          <TableCell>{user.organization || "N/A"}</TableCell>
                          <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jobs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Recent Job Postings</CardTitle>
              <CardDescription>Latest opportunities posted by employers</CardDescription>
            </CardHeader>
            <CardContent>
              {recentJobs.length === 0 ? (
                <div className="text-center py-12">
                  <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No jobs found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <Card key={job.id} className="border-2 hover:border-primary/40 transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <CardTitle className="text-lg">{job.title}</CardTitle>
                            <CardDescription>{job.company}</CardDescription>
                          </div>
                          {getStatusBadge(job.status)}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Building2 className="h-4 w-4 text-primary" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Briefcase className="h-4 w-4 text-secondary" />
                            <span>{job.type}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(job.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-4 line-clamp-2">{job.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Audit Logs</CardTitle>
              <CardDescription>Track all system actions and changes</CardDescription>
            </CardHeader>
            <CardContent>
              {auditLogs.length === 0 ? (
                <div className="text-center py-12">
                  <ScrollText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No audit logs found</p>
                </div>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Timestamp</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead>Target Type</TableHead>
                        <TableHead>Details</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {auditLogs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell className="text-sm">{new Date(log.timestamp).toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{log.action}</Badge>
                          </TableCell>
                          <TableCell className="capitalize">{log.target_type}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {log.details ? JSON.stringify(log.details).slice(0, 50) + "..." : "N/A"}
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
      </Tabs>
    </main>
  )
}
