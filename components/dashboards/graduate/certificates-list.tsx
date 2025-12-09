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
import {
    Award,
    Share2,
    Download,
    CheckCircle2,
    Hash,
    Calendar,
    GraduationCap,
} from "lucide-react"

type Certificate = {
    id: string
    student_name: string
    degree: string
    field_of_study: string
    gpa: number
    graduation_date: string
    blockchain_hash: string
    issued_at: string
    university_id: string
}

export function GraduateCertificatesList({ certificates }: { certificates: Certificate[] }) {
    const handleShare = (certificateId: string) => {
        const cert = certificates.find((c) => c.id === certificateId)
        if (cert) {
            const url = `${window.location.origin}/verify?hash=${cert.blockchain_hash}`
            navigator.clipboard.writeText(url)
            alert("Certificate verification link copied to clipboard!")
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">My Verified Certificates</h2>
                    <p className="text-muted-foreground">All your blockchain-verified academic credentials</p>
                </div>
            </div>

            {certificates.length === 0 ? (
                <Card>
                    <CardContent className="text-center py-12">
                        <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">
                            No certificates found. Contact your university to issue your credentials.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid md:grid-cols-2 gap-6">
                    {certificates.map((cert) => (
                        <Card
                            key={cert.id}
                            className="border-2 border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/10"
                        >
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <CardTitle className="text-lg">{cert.degree}</CardTitle>
                                        <CardDescription className="text-base">{cert.field_of_study}</CardDescription>
                                    </div>
                                    <Badge className="bg-gradient-to-r from-green-600 to-green-500 shadow-sm">
                                        <CheckCircle2 className="h-3 w-3 mr-1" />
                                        Verified
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <GraduationCap className="h-4 w-4 text-primary" />
                                        <span>{cert.student_name}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Calendar className="h-4 w-4 text-secondary" />
                                        <span>Graduated: {new Date(cert.graduation_date).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Award className="h-4 w-4 text-primary" />
                                        <span>GPA: {cert.gpa.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                                View Details
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Certificate Details</DialogTitle>
                                            </DialogHeader>
                                            <div className="space-y-4">
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="space-y-1">
                                                        <div className="text-sm text-muted-foreground">Degree</div>
                                                        <div className="font-medium">{cert.degree}</div>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <div className="text-sm text-muted-foreground">Field of Study</div>
                                                        <div className="font-medium">{cert.field_of_study}</div>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="space-y-1">
                                                        <div className="text-sm text-muted-foreground">Student Name</div>
                                                        <div className="font-medium">{cert.student_name}</div>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <div className="text-sm text-muted-foreground">GPA</div>
                                                        <div className="font-medium">{cert.gpa.toFixed(2)}</div>
                                                    </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <div className="text-sm text-muted-foreground">Graduation Date</div>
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
                                                <Badge className="bg-gradient-to-r from-green-600 to-green-500">
                                                    <CheckCircle2 className="h-3 w-3 mr-1" />
                                                    Blockchain Verified
                                                </Badge>
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                    <Button variant="outline" size="sm" onClick={() => handleShare(cert.id)}>
                                        <Share2 className="h-4 w-4 mr-2" />
                                        Share
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
