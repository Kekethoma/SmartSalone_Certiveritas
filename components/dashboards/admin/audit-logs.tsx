"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"

const mockLogs = [
    {
        id: "1",
        action: "USER_LOGIN",
        user: "john.doe@example.com",
        role: "graduate",
        ip: "192.168.1.1",
        timestamp: "2024-02-20T10:30:00Z",
        status: "success",
    },
    {
        id: "2",
        action: "CERTIFICATE_ISSUED",
        user: "admin@university.edu",
        role: "university",
        ip: "192.168.1.5",
        timestamp: "2024-02-20T11:15:00Z",
        status: "success",
    },
    {
        id: "3",
        action: "JOB_POSTED",
        user: "hr@techcorp.com",
        role: "employer",
        ip: "192.168.1.8",
        timestamp: "2024-02-20T12:45:00Z",
        status: "success",
    },
    {
        id: "4",
        action: "LOGIN_FAILED",
        user: "unknown@example.com",
        role: "unknown",
        ip: "192.168.1.20",
        timestamp: "2024-02-20T13:20:00Z",
        status: "failure",
    },
    {
        id: "5",
        action: "PROFILE_UPDATED",
        user: "jane.smith@example.com",
        role: "graduate",
        ip: "192.168.1.3",
        timestamp: "2024-02-20T14:10:00Z",
        status: "success",
    },
]

export function AdminAuditLogs() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Audit Logs</h2>
                    <p className="text-muted-foreground">Track system activity and security events</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                    </Button>
                    <Button variant="outline">Export CSV</Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search logs..." className="pl-8" />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Action</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>IP Address</TableHead>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockLogs.map((log) => (
                                <TableRow key={log.id}>
                                    <TableCell className="font-medium">{log.action}</TableCell>
                                    <TableCell>{log.user}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="capitalize">
                                            {log.role}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                                    <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Badge
                                            className={
                                                log.status === "success"
                                                    ? "bg-green-100 text-green-800 hover:bg-green-100"
                                                    : "bg-red-100 text-red-800 hover:bg-red-100"
                                            }
                                        >
                                            {log.status}
                                        </Badge>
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
