"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, MoreVertical, CheckCircle2, XCircle } from "lucide-react"

type University = {
    id: string
    full_name: string
    organization: string | null
    email: string
    created_at: string
}

export function AdminUniversitiesList({ universities }: { universities: University[] }) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Universities</h2>
                    <p className="text-muted-foreground">Manage registered educational institutions</p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Registered Universities</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Institution Name</TableHead>
                                <TableHead>Contact Email</TableHead>
                                <TableHead>Joined Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {universities.map((uni) => (
                                <TableRow key={uni.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <Building2 className="h-4 w-4 text-muted-foreground" />
                                        {uni.organization || uni.full_name}
                                    </TableCell>
                                    <TableCell>{uni.email}</TableCell>
                                    <TableCell>{new Date(uni.created_at).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                                            Active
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
