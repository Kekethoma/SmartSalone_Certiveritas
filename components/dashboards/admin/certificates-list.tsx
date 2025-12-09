"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GraduationCap, MoreVertical, CheckCircle2 } from "lucide-react"

type Certificate = {
    id: string
    student_name: string
    degree: string
    field_of_study: string
    university_id: string
    status: string
    created_at: string
}

export function AdminCertificatesList({ certificates }: { certificates: Certificate[] }) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Global Certificates</h2>
                    <p className="text-muted-foreground">View all certificates issued across the platform</p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Issued Certificates</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student</TableHead>
                                <TableHead>Degree</TableHead>
                                <TableHead>Field</TableHead>
                                <TableHead>Issued Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {certificates.map((cert) => (
                                <TableRow key={cert.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                                        {cert.student_name}
                                    </TableCell>
                                    <TableCell>{cert.degree}</TableCell>
                                    <TableCell>{cert.field_of_study}</TableCell>
                                    <TableCell>{new Date(cert.created_at).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100 flex w-fit items-center gap-1">
                                            <CheckCircle2 className="h-3 w-3" />
                                            {cert.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon">
                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
