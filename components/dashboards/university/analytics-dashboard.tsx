"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

const issuanceData = [
    { name: "Jan", certificates: 40 },
    { name: "Feb", certificates: 30 },
    { name: "Mar", certificates: 20 },
    { name: "Apr", certificates: 27 },
    { name: "May", certificates: 18 },
    { name: "Jun", certificates: 23 },
    { name: "Jul", certificates: 34 },
]

const employmentData = [
    { name: "CS", rate: 85 },
    { name: "Eng", rate: 78 },
    { name: "Bus", rate: 72 },
    { name: "Arts", rate: 65 },
    { name: "Sci", rate: 80 },
]

export function UniversityAnalyticsDashboard() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Analytics Dashboard</h2>
                <p className="text-muted-foreground">Insights into certificate issuance and alumni success</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Certificate Issuance Trend</CardTitle>
                        <CardDescription>Number of certificates issued over the last 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={issuanceData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="certificates" stroke="#8884d8" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Employment Rate by Field</CardTitle>
                        <CardDescription>Percentage of graduates employed within 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={employmentData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="rate" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
