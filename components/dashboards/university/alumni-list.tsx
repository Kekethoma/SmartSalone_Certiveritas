"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, GraduationCap } from "lucide-react"

type Certificate = {
    id: string
    student_name: string
    degree: string
    field_of_study: string
    graduation_date: string
    status: string
}

export function UniversityAlumniList({ certificates }: { certificates: Certificate[] }) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Alumni Management</h2>
                    <p className="text-muted-foreground">Search and manage your university's graduates</p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search alumni by name, degree, or year..." className="pl-8" />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student Name</TableHead>
                                <TableHead>Degree</TableHead>
                                <TableHead>Field of Study</TableHead>
                                <TableHead>Graduation Year</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {certificates.map((cert) => (
                                <TableRow key={cert.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                            <GraduationCap className="h-4 w-4 text-primary" />
                                        </div>
                                        {cert.student_name}
                                    </TableCell>
                                    <TableCell>{cert.degree}</TableCell>
                                    <TableCell>{cert.field_of_study}</TableCell>
                                    <TableCell>{new Date(cert.graduation_date).getFullYear()}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">Alumni</Badge>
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
