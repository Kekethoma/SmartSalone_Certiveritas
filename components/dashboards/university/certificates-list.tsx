"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, CheckCircle2, Clock, User, GraduationCap, Calendar, Hash } from "lucide-react"

type Certificate = {
    id: string
    student_name: string
    degree: string
    field_of_study: string
    gpa: number
    graduation_date: string
    blockchain_hash: string
    status: string
}

export function UniversityCertificatesList({ certificates }: { certificates: Certificate[] }) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Issued Certificates</h2>
                    <p className="text-muted-foreground">All certificates uploaded and verified on the blockchain</p>
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    {certificates.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <p className="text-muted-foreground">
                                No certificates issued yet. Upload your first certificate to get started.
                            </p>
                        </div>
                    ) : (
                        <div className="rounded-lg border-0">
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
        </div>
    )
}
