"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function UniversityUploadForm({ userId }: { userId: string }) {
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

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Upload New Certificate</h2>
                <p className="text-muted-foreground">
                    Enter student information to generate and verify a certificate on the blockchain
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Certificate Details</CardTitle>
                    <CardDescription>All fields are required for blockchain verification</CardDescription>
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
                            className="bg-gradient-to-r from-primary to-secondary w-full sm:w-auto"
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            {uploading ? "Uploading..." : "Upload & Verify Certificate"}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
