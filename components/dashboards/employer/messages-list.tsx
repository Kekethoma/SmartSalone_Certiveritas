"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Send, MoreVertical, Phone, Video } from "lucide-react"

export function EmployerMessagesList() {
    return (
        <div className="h-[calc(100vh-200px)] flex flex-col md:flex-row gap-4">
            {/* Sidebar */}
            <Card className="w-full md:w-80 flex flex-col">
                <div className="p-4 border-b space-y-4">
                    <h2 className="font-semibold text-lg">Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search candidates..." className="pl-8" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className={`p-4 flex items-start gap-3 hover:bg-muted/50 cursor-pointer transition-colors ${i === 1 ? "bg-muted" : ""
                                }`}
                        >
                            <Avatar>
                                <AvatarImage src={`/placeholder-user.jpg`} />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 overflow-hidden">
                                <div className="flex justify-between items-start">
                                    <span className="font-medium">Candidate Name</span>
                                    <span className="text-xs text-muted-foreground">12:30 PM</span>
                                </div>
                                <p className="text-sm text-muted-foreground truncate">
                                    Hi, I'm interested in the Senior Developer role...
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Chat Area */}
            <Card className="flex-1 flex flex-col">
                <div className="p-4 border-b flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="font-semibold">Candidate Name</h3>
                            <p className="text-xs text-muted-foreground">Applied for Senior Developer</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                            <Phone className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <Video className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    <div className="flex justify-start">
                        <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                            <p className="text-sm">Hi, I'm interested in the Senior Developer role. Is it still available?</p>
                            <span className="text-xs text-muted-foreground mt-1 block">12:30 PM</span>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <div className="bg-primary text-primary-foreground rounded-lg p-3 max-w-[80%]">
                            <p className="text-sm">Yes, it is! We'd love to review your application.</p>
                            <span className="text-xs text-primary-foreground/70 mt-1 block">12:32 PM</span>
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t">
                    <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                        <Input placeholder="Type a message..." className="flex-1" />
                        <Button type="submit" size="icon">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    )
}
