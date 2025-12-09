"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Activity, Database, Server, Cpu } from "lucide-react"

export function AdminSystemHealth() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">System Health</h2>
                <p className="text-muted-foreground">Monitor system performance and resource usage</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">API Latency</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">45ms</div>
                        <p className="text-xs text-muted-foreground">+2ms from last hour</p>
                        <Progress value={25} className="mt-3 h-2" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Database Usage</CardTitle>
                        <Database className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12%</div>
                        <p className="text-xs text-muted-foreground">Stable</p>
                        <Progress value={12} className="mt-3 h-2" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Server Load</CardTitle>
                        <Server className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">28%</div>
                        <p className="text-xs text-muted-foreground">-5% from peak</p>
                        <Progress value={28} className="mt-3 h-2" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
                        <Cpu className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">34%</div>
                        <p className="text-xs text-muted-foreground">Normal load</p>
                        <Progress value={34} className="mt-3 h-2" />
                    </CardContent>
                </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Alerts</CardTitle>
                        <CardDescription>System notifications and warnings</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">High API Latency</p>
                                    <p className="text-xs text-muted-foreground">Detected 2 hours ago</p>
                                </div>
                                <Button variant="ghost" size="sm">Dismiss</Button>
                            </div>
                            <div className="flex items-center gap-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">Backup Completed</p>
                                    <p className="text-xs text-muted-foreground">System backup finished successfully</p>
                                </div>
                                <Button variant="ghost" size="sm">Dismiss</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Service Status</CardTitle>
                        <CardDescription>Operational status of core components</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    <span className="font-medium">Authentication Service</span>
                                </div>
                                <span className="text-sm text-green-600">Operational</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    <span className="font-medium">Database Cluster</span>
                                </div>
                                <span className="text-sm text-green-600">Operational</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    <span className="font-medium">Blockchain Node</span>
                                </div>
                                <span className="text-sm text-green-600">Operational</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    <span className="font-medium">Email Service</span>
                                </div>
                                <span className="text-sm text-green-600">Operational</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
