"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Search,
  CheckCircle2,
  XCircle,
  Hash,
  Calendar,
  GraduationCap,
  Award,
  Building2,
  User,
} from "lucide-react"

type VerificationResult = {
  valid: boolean
  certificate?: {
    studentName: string
    studentId: string
    degree: string
    field: string
    university: string
    graduationDate: string
    gpa: string
    blockchainHash: string
    issueDate: string
  }
}

const mockCertificates = {
  "0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385": {
    studentName: "Sarah Johnson",
    studentId: "STU2021001",
    degree: "Bachelor of Science",
    field: "Computer Science",
    university: "Stanford University",
    graduationDate: "2024-05-15",
    gpa: "3.85",
    blockchainHash: "0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385",
    issueDate: "2024-05-16",
  },
  "0xa3b2c1d0e9f8fade1c0d57a7af66ab4ead7c2c2eb7b11a91385a3b2c1d0e9f8": {
    studentName: "Michael Chen",
    studentId: "STU2021045",
    degree: "Master of Science",
    field: "Data Science",
    university: "MIT",
    graduationDate: "2024-06-01",
    gpa: "3.92",
    blockchainHash: "0xa3b2c1d0e9f8fade1c0d57a7af66ab4ead7c2c2eb7b11a91385a3b2c1d0e9f8",
    issueDate: "2024-06-02",
  },
  "0xb4c3d2e1f0fade1c0d57a7af66ab4ead7c2c2eb7b11a91385b4c3d2e1f0fade": {
    studentName: "Emily Rodriguez",
    studentId: "STU2021089",
    degree: "Bachelor of Arts",
    field: "Business Administration",
    university: "UC Berkeley",
    graduationDate: "2024-05-15",
    gpa: "3.67",
    blockchainHash: "0xb4c3d2e1f0fade1c0d57a7af66ab4ead7c2c2eb7b11a91385b4c3d2e1f0fade",
    issueDate: "2024-05-20",
  },
}

export default function VerifyPage() {
  const [hash, setHash] = useState("")
  const [result, setResult] = useState<VerificationResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleVerify = async () => {
    setIsLoading(true)
    setResult(null)

    // Simulate blockchain verification delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const certificate = mockCertificates[hash as keyof typeof mockCertificates]

    if (certificate) {
      setResult({
        valid: true,
        certificate,
      })
    } else {
      setResult({
        valid: false,
      })
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-10 w-10">
              <img src="/logo.jpg" alt="SmartSalone Logo" className="object-contain w-full h-full rounded-md" />
            </div>
            <span className="text-xl font-bold">SmartSalone Certiveritas</span>
          </Link>
          <Button variant="outline" asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">Verify Certificate</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Instantly verify the authenticity of any academic certificate using blockchain technology
            </p>
          </div>

          {/* Verification Form */}
          <Card>
            <CardHeader>
              <CardTitle>Enter Blockchain Hash</CardTitle>
              <CardDescription>
                Enter the unique blockchain hash from the certificate to verify its authenticity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="hash">Blockchain Hash</Label>
                <div className="flex gap-2">
                  <Input
                    id="hash"
                    placeholder="0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385"
                    value={hash}
                    onChange={(e) => setHash(e.target.value)}
                    className="font-mono text-sm"
                  />
                  <Button onClick={handleVerify} disabled={!hash || isLoading}>
                    {isLoading ? (
                      <>Verifying...</>
                    ) : (
                      <>
                        <Search className="h-4 w-4 mr-2" />
                        Verify
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Verification Result */}
              {result && (
                <div className="space-y-4 pt-4 border-t">
                  {result.valid ? (
                    <Card className="border-green-600 bg-green-50 dark:bg-green-950">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <CheckCircle2 className="h-12 w-12 text-green-600 flex-shrink-0" />
                          <div className="space-y-4 flex-1">
                            <div>
                              <h3 className="text-xl font-bold text-green-900 dark:text-green-100 mb-1">
                                Certificate Verified
                              </h3>
                              <p className="text-sm text-green-700 dark:text-green-300">
                                This credential has been confirmed on the blockchain and is authentic.
                              </p>
                            </div>

                            {result.certificate && (
                              <div className="space-y-3 pt-4 border-t border-green-200 dark:border-green-800">
                                <div className="grid md:grid-cols-2 gap-4">
                                  <div className="space-y-1">
                                    <div className="text-xs text-green-700 dark:text-green-300 flex items-center gap-1">
                                      <User className="h-3 w-3" />
                                      Student Name
                                    </div>
                                    <div className="font-semibold text-green-900 dark:text-green-100">
                                      {result.certificate.studentName}
                                    </div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-xs text-green-700 dark:text-green-300">Student ID</div>
                                    <div className="font-semibold text-green-900 dark:text-green-100">
                                      {result.certificate.studentId}
                                    </div>
                                  </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                  <div className="space-y-1">
                                    <div className="text-xs text-green-700 dark:text-green-300 flex items-center gap-1">
                                      <GraduationCap className="h-3 w-3" />
                                      Degree
                                    </div>
                                    <div className="font-semibold text-green-900 dark:text-green-100">
                                      {result.certificate.degree}
                                    </div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-xs text-green-700 dark:text-green-300">Field of Study</div>
                                    <div className="font-semibold text-green-900 dark:text-green-100">
                                      {result.certificate.field}
                                    </div>
                                  </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                  <div className="space-y-1">
                                    <div className="text-xs text-green-700 dark:text-green-300 flex items-center gap-1">
                                      <Building2 className="h-3 w-3" />
                                      University
                                    </div>
                                    <div className="font-semibold text-green-900 dark:text-green-100">
                                      {result.certificate.university}
                                    </div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-xs text-green-700 dark:text-green-300 flex items-center gap-1">
                                      <Award className="h-3 w-3" />
                                      GPA
                                    </div>
                                    <div className="font-semibold text-green-900 dark:text-green-100">
                                      {result.certificate.gpa}
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <div className="text-xs text-green-700 dark:text-green-300 flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    Graduation Date
                                  </div>
                                  <div className="font-semibold text-green-900 dark:text-green-100">
                                    {result.certificate.graduationDate}
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <div className="text-xs text-green-700 dark:text-green-300 flex items-center gap-1">
                                    <Hash className="h-3 w-3" />
                                    Blockchain Hash
                                  </div>
                                  <div className="font-mono text-xs break-all text-green-800 dark:text-green-200 bg-green-100 dark:bg-green-900 p-2 rounded">
                                    {result.certificate.blockchainHash}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 pt-2">
                                  <Badge className="bg-green-700 dark:bg-green-600">
                                    <CheckCircle2 className="h-3 w-3 mr-1" />
                                    Blockchain Verified
                                  </Badge>
                                  <span className="text-xs text-green-700 dark:text-green-300">
                                    Issued: {result.certificate.issueDate}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="border-red-600 bg-red-50 dark:bg-red-950">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <XCircle className="h-12 w-12 text-red-600 flex-shrink-0" />
                          <div>
                            <h3 className="text-xl font-bold text-red-900 dark:text-red-100 mb-1">
                              Verification Failed
                            </h3>
                            <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                              This hash could not be verified on the blockchain. The certificate may be fraudulent or
                              the hash may be incorrect.
                            </p>
                            <div className="space-y-2 text-sm text-red-700 dark:text-red-300">
                              <p className="font-semibold">Possible reasons:</p>
                              <ul className="list-disc list-inside space-y-1 ml-2">
                                <li>The certificate has not been issued or registered</li>
                                <li>The blockchain hash is incorrect or incomplete</li>
                                <li>The certificate may be fraudulent</li>
                                <li>The issuing institution is not registered on the platform</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Sample Hashes for Testing */}
          <Card>
            <CardHeader>
              <CardTitle>Try Sample Verification</CardTitle>
              <CardDescription>Click any of these sample hashes to see how verification works</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Object.keys(mockCertificates).map((sampleHash) => (
                  <Button
                    key={sampleHash}
                    variant="outline"
                    className="w-full justify-start font-mono text-xs bg-transparent"
                    onClick={() => setHash(sampleHash)}
                  >
                    {sampleHash}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* How It Works */}
          <Card>
            <CardHeader>
              <CardTitle>How Blockchain Verification Works</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Certificate Issuance</h4>
                    <p className="text-sm text-muted-foreground">
                      Universities upload certificates which are cryptographically hashed and recorded on the blockchain
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Unique Hash Generation</h4>
                    <p className="text-sm text-muted-foreground">
                      Each certificate receives a unique blockchain hash that cannot be altered or forged
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Instant Verification</h4>
                    <p className="text-sm text-muted-foreground">
                      Anyone can verify authenticity by entering the hash - our system checks the blockchain in seconds
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Fraud Prevention</h4>
                    <p className="text-sm text-muted-foreground">
                      Blockchain immutability ensures certificates cannot be tampered with, providing 100% fraud
                      protection
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
