"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, FileSpreadsheet, AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function UniversityBulkUpload() {
    const [file, setFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
        }
    }

    const handleUpload = async () => {
        if (!file) return

        setUploading(true)
        // Simulate upload delay
        setTimeout(() => {
            setUploading(false)
            alert("Bulk upload processed successfully! 50 certificates queued for verification.")
            setFile(null)
        }, 2000)
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Bulk Issue Certificates</h2>
                <p className="text-muted-foreground">Upload a CSV or Excel file to issue multiple certificates at once</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Upload File</CardTitle>
                    <CardDescription>
                        Supported formats: .csv, .xlsx. Maximum file size: 10MB.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="border-2 border-dashed rounded-lg p-10 flex flex-col items-center justify-center text-center space-y-4 hover:bg-muted/50 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <FileSpreadsheet className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium">Drag and drop your file here</p>
                            <p className="text-sm text-muted-foreground">or click to browse</p>
                        </div>
                        <Input
                            type="file"
                            accept=".csv,.xlsx"
                            className="hidden"
                            id="file-upload"
                            onChange={handleFileChange}
                        />
                        <Button variant="outline" onClick={() => document.getElementById("file-upload")?.click()}>
                            Browse Files
                        </Button>
                        {file && (
                            <div className="flex items-center gap-2 text-sm text-primary font-medium bg-primary/10 px-3 py-1 rounded-full">
                                <FileSpreadsheet className="h-4 w-4" />
                                {file.name}
                            </div>
                        )}
                    </div>

                    <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Template Required</AlertTitle>
                        <AlertDescription>
                            Please use the standard template to ensure correct data processing.
                            <Button variant="link" className="h-auto p-0 ml-1">Download Template</Button>
                        </AlertDescription>
                    </Alert>

                    <div className="flex justify-end">
                        <Button onClick={handleUpload} disabled={!file || uploading}>
                            {uploading ? "Processing..." : "Upload & Process"}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
