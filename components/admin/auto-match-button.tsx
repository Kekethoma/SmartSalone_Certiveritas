"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export function AutoMatchButton({ jobId }: { jobId: string }) {
  const [generating, setGenerating] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleGenerateMatches = async () => {
    setGenerating(true)
    try {
      const response = await fetch("/api/match-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ job_id: jobId }),
      })

      if (!response.ok) throw new Error("Failed to generate matches")

      const data = await response.json()

      toast({
        title: "Matches Generated",
        description: data.message || `Successfully generated ${data.matches?.length || 0} matches`,
      })

      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate job matches",
        variant: "destructive",
      })
    } finally {
      setGenerating(false)
    }
  }

  return (
    <Button
      onClick={handleGenerateMatches}
      disabled={generating}
      className="bg-gradient-to-r from-purple-600 to-purple-500"
    >
      <Sparkles className="h-4 w-4 mr-2" />
      {generating ? "Generating..." : "Generate AI Matches"}
    </Button>
  )
}
