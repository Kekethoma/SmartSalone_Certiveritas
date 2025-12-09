"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Search, XCircle, CheckCircle2 } from "lucide-react"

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

export function EmployerVerifyTool({ allCertificates }: { allCertificates: Certificate[] }) {
    const [verifyHash, setVerifyHash] = useState("")
    const [verificationResult, setVerificationResult] = useState<any>(null)

    const handleVerifyCertificate = () => {
        const cert = allCertificates.find((c) => c.blockchain_hash === verifyHash)
        setVerificationResult(cert || { error: "not_found" })

        // Clear result after 10 seconds
        setTimeout(() => {
            setVerificationResult(null)
            setVerifyHash("")
        }, 10000)
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Verify Credentials</h2>
                    <p className="text-muted-foreground">
                        Instantly verify the authenticity of academic certificates using blockchain technology
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Blockchain Verification</CardTitle>
                    <CardDescription>
                        Enter the unique blockchain hash provided by the candidate to verify their credential
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="verifyHash">Blockchain Hash</Label>
                            <div className="flex gap-2">
                                <Input
                                    id="verifyHash"
                                    placeholder="Enter blockchain hash (e.g., 0x7f...)"
                                    value={verifyHash}
                                    onChange={(e) => setVerifyHash(e.target.value)}
                                    className="font-mono text-sm"
                                />
                                <Button onClick={handleVerifyCertificate}>
                                    <Search className="h-4 w-4 mr-2" />
                                    Verify
                                </Button>
                            </div>
                        </div>

                        {verificationResult && (
                            <Card
                                className={
                                    verificationResult.error
                                        ? "border-red-600 bg-red-50 dark:bg-red-950"
                                        : "border-green-600 bg-green-50 dark:bg-green-950"
                                }
                            >
                                <CardContent className="pt-6">
                                    {verificationResult.error ? (
                                        <div className="flex items-center gap-3">
                                            <XCircle className="h-8 w-8 text-red-600" />
                                            <div>
                                                <h3 className="font-semibold text-red-900 dark:text-red-100">Verification Failed</h3>
                                                <p className="text-sm text-red-700 dark:text-red-300">
                                                    This hash could not be verified. The certificate may be fraudulent or the hash is incorrect.
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                <CheckCircle2 className="h-8 w-8 text-green-600" />
                                                <div>
                                                    <h3 className="font-semibold text-green-900 dark:text-green-100">Certificate Verified</h3>
                                                    <p className="text-sm text-green-700 dark:text-green-300">
                                                        This credential has been confirmed on the blockchain and is authentic.
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-green-200 dark:border-green-800">
                                                <div>
                                                    <div className="text-xs text-green-700 dark:text-green-400">Student</div>
                                                    <div className="font-medium text-green-900 dark:text-green-100">
                                                        {verificationResult.student_name}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-xs text-green-700 dark:text-green-400">Degree</div>
                                                    <div className="font-medium text-green-900 dark:text-green-100">
                                                        {verificationResult.degree}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-xs text-green-700 dark:text-green-400">Field</div>
                                                    <div className="font-medium text-green-900 dark:text-green-100">
                                                        {verificationResult.field_of_study}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-xs text-green-700 dark:text-green-400">GPA</div>
                                                    <div className="font-medium text-green-900 dark:text-green-100">
                                                        {verificationResult.gpa.toFixed(2)}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    <div className="border-t pt-6">
                        <h3 className="font-semibold mb-4">How Verification Works</h3>
                        <div className="space-y-3 text-sm text-muted-foreground">
                            <div className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                    1
                                </div>
                                <p>Request the blockchain hash from the candidate's certificate</p>
                            </div>
                            <div className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                    2
                                </div>
                                <p>Enter the hash in the verification field above</p>
                            </div>
                            <div className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                    3
                                </div>
                                <p>Our system checks the blockchain to confirm authenticity</p>
                            </div>
                            <div className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                    4
                                </div>
                                <p>Receive instant verification of the candidate's credentials</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
