"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, CheckCircle2, Clock } from "lucide-react"

type Certificate = {
    id: string
    status: string
}

export function UniversityOverviewStats({ certificates }: { certificates: Certificate[] }) {
    const verifiedCount = certificates.filter((c) => c.status === "verified").length
    const pendingCount = certificates.filter((c) => c.status === "pending").length

    return (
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
    )
}
