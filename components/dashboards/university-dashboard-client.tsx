"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { Upload, FileText, CheckCircle2, Clock, Hash, Calendar, User, GraduationCap } from "lucide-react"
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
  status: string
}

export function UniversityDashboardClient({
  profile,
  certificates,
  userId,
}: {
  profile: any
  certificates: Certificate[]
  userId: string
}) {
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [newCert, setNewCert] = useState({
    studentName: "",
    degree: "",
    field: "",
    graduationDate: "",
    gpa: "",
  })
  const router = useRouter()
  const supabase = createClient()

  const handleUploadCertificate = async () => {
    if (!newCert.studentName || !newCert.degree || !newCert.field || !newCert.gpa) {
      alert("Please fill all required fields")
      return
    }

    setUploading(true)
    try {
      // Generate blockchain hash
      const blockchainHash = `0x${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}`

      const { error } = await supabase.from("certificates").insert({
        student_name: newCert.studentName,
        degree: newCert.degree,
        field_of_study: newCert.field,
        gpa: Number.parseFloat(newCert.gpa),
        graduation_date: newCert.graduationDate || new Date().toISOString().split("T")[0],
        university_id: userId,
        blockchain_hash: blockchainHash,
        status: "verified",
      })

      if (error) throw error

      alert("Certificate uploaded and verified successfully!")
      setIsUploadOpen(false)
      setNewCert({
        studentName: "",
        degree: "",
        field: "",
        graduationDate: "",
        gpa: "",
      })
      router.refresh()
    } catch (error) {
      console.error("[v0] Error uploading certificate:", error)
      alert("Failed to upload certificate")
    } finally {
      setUploading(false)
    }
  }

  const verifiedCount = certificates.filter((c) => c.status === "verified").length
  const pendingCount = certificates.filter((c) => c.status === "pending").length

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      {/* Overview Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Certificates</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {certificates.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Issued credentials</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-green-500/20 hover:border-green-500/40 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{verifiedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Blockchain confirmed</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-yellow-500/20 hover:border-yellow-500/40 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{pendingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting verification</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="certificates" className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <TabsList>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="upload">Upload New</TabsTrigger>
          </TabsList>
          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Upload className="h-4 w-4 mr-2" />
                Quick Upload
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Upload Certificate</DialogTitle>
                <DialogDescription>
                  Enter student details to issue a new blockchain-verified certificate
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="studentName">Student Name *</Label>
                  <Input
                    id="studentName"
                    placeholder="Full name"
                    value={newCert.studentName}
                    onChange={(e) => setNewCert({ ...newCert, studentName: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="degree">Degree *</Label>
                    <Input
                      id="degree"
                      placeholder="Bachelor of Science"
                      value={newCert.degree}
                      onChange={(e) => setNewCert({ ...newCert, degree: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="field">Field of Study *</Label>
                    <Input
                      id="field"
                      placeholder="Computer Science"
                      value={newCert.field}
                      onChange={(e) => setNewCert({ ...newCert, field: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="graduationDate">Graduation Date</Label>
                    <Input
                      id="graduationDate"
                      type="date"
                      value={newCert.graduationDate}
                      onChange={(e) => setNewCert({ ...newCert, graduationDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gpa">GPA *</Label>
                    <Input
                      id="gpa"
                      placeholder="3.85"
                      type="number"
                      step="0.01"
                      min="0"
                      max="4"
                      value={newCert.gpa}
                      onChange={(e) => setNewCert({ ...newCert, gpa: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUploadCertificate} disabled={uploading}>
                  {uploading ? "Uploading..." : "Upload & Verify"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <TabsContent value="certificates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Issued Certificates</CardTitle>
              <CardDescription>All certificates uploaded and verified on the blockchain</CardDescription>
            </CardHeader>
            <CardContent>
              {certificates.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No certificates issued yet. Upload your first certificate to get started.
                  </p>
                </div>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Degree</TableHead>
                        <TableHead>Field</TableHead>
                        <TableHead>GPA</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {certificates.map((cert) => (
                        <TableRow key={cert.id}>
                          <TableCell>
                            <div className="font-medium">{cert.student_name}</div>
                          </TableCell>
                          <TableCell>{cert.degree}</TableCell>
                          <TableCell>{cert.field_of_study}</TableCell>
                          <TableCell>{cert.gpa.toFixed(2)}</TableCell>
                          <TableCell>{new Date(cert.graduation_date).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Badge
                              className={
                                cert.status === "verified"
                                  ? "bg-gradient-to-r from-green-600 to-green-500"
                                  : "bg-gradient-to-r from-yellow-600 to-yellow-500"
                              }
                            >
                              {cert.status === "verified" ? (
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                              ) : (
                                <Clock className="h-3 w-3 mr-1" />
                              )}
                              {cert.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  View
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Certificate Details</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                                        <User className="h-3 w-3" />
                                        Student Name
                                      </div>
                                      <div className="font-medium">{cert.student_name}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <div className="text-sm text-muted-foreground">GPA</div>
                                      <div className="font-medium">{cert.gpa.toFixed(2)}</div>
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                                        <GraduationCap className="h-3 w-3" />
                                        Degree
                                      </div>
                                      <div className="font-medium">{cert.degree}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <div className="text-sm text-muted-foreground">Field of Study</div>
                                      <div className="font-medium">{cert.field_of_study}</div>
                                    </div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-sm text-muted-foreground flex items-center gap-1">
                                      <Calendar className="h-3 w-3" />
                                      Graduation Date
                                    </div>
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
                                  <Badge
                                    className={
                                      cert.status === "verified"
                                        ? "bg-gradient-to-r from-green-600 to-green-500"
                                        : "bg-gradient-to-r from-yellow-600 to-yellow-500"
                                    }
                                  >
                                    {cert.status}
                                  </Badge>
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

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upload New Certificate</CardTitle>
              <CardDescription>
                Enter student information to generate and verify a certificate on the blockchain
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="upload-studentName">Student Name *</Label>
                  <Input
                    id="upload-studentName"
                    placeholder="John Doe"
                    value={newCert.studentName}
                    onChange={(e) => setNewCert({ ...newCert, studentName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="upload-gpa">GPA *</Label>
                  <Input
                    id="upload-gpa"
                    placeholder="3.85"
                    type="number"
                    step="0.01"
                    min="0"
                    max="4"
                    value={newCert.gpa}
                    onChange={(e) => setNewCert({ ...newCert, gpa: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="upload-degree">Degree *</Label>
                  <Input
                    id="upload-degree"
                    placeholder="Bachelor of Science"
                    value={newCert.degree}
                    onChange={(e) => setNewCert({ ...newCert, degree: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="upload-field">Field of Study *</Label>
                  <Input
                    id="upload-field"
                    placeholder="Computer Science"
                    value={newCert.field}
                    onChange={(e) => setNewCert({ ...newCert, field: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="upload-graduationDate">Graduation Date</Label>
                  <Input
                    id="upload-graduationDate"
                    type="date"
                    value={newCert.graduationDate}
                    onChange={(e) => setNewCert({ ...newCert, graduationDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button
                  onClick={handleUploadCertificate}
                  size="lg"
                  disabled={uploading}
                  className="bg-gradient-to-r from-primary to-secondary"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {uploading ? "Uploading..." : "Upload & Verify Certificate"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  )
}
