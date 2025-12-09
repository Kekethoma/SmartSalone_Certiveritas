import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { generateJobMatches } from "@/lib/ai-matching"
import { sendEmail } from "@/lib/email"
import { logAction } from "@/lib/audit"

// POST - Generate matches for a specific job
export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll: () => cookieStore.getAll(),
          setAll: () => {},
        },
      },
    )

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { job_id } = body

    if (!job_id) {
      return NextResponse.json({ error: "Job ID is required" }, { status: 400 })
    }

    // Get job details
    const { data: job } = await supabase.from("jobs").select("*").eq("id", job_id).single()

    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 })
    }

    // Get all verified certificates
    const { data: certificates } = await supabase.from("certificates").select("*").eq("status", "verified")

    if (!certificates || certificates.length === 0) {
      return NextResponse.json({ matches: [] })
    }

    // Generate matches using AI algorithm
    const matches = await generateJobMatches(job, certificates)

    // Insert matches into database
    if (matches.length > 0) {
      const matchRecords = matches.map((match) => ({
        graduate_id: match.graduate_id,
        job_id: match.job_id,
        match_score: match.match_score,
        notified: false,
      }))

      const { data: insertedMatches, error } = await supabase
        .from("job_matches")
        .upsert(matchRecords, { onConflict: "graduate_id,job_id" })
        .select()

      if (error) throw error

      // Send email notifications to matched graduates
      for (const match of matches.slice(0, 10)) {
        // Limit to top 10 matches
        await sendEmail({
          to: "graduate@example.com", // Get actual email from user table
          type: "job_match",
          data: {
            graduateName: "Graduate",
            jobTitle: job.title,
            company: job.company,
            matchScore: match.match_score,
            location: job.location,
          },
        })
      }

      await logAction(user.id, "job_matches_generated", "job", job_id, { count: insertedMatches?.length || 0 })

      return NextResponse.json({
        matches: insertedMatches,
        message: `Generated ${insertedMatches?.length || 0} matches`,
      })
    }

    return NextResponse.json({ matches: [], message: "No matches found" })
  } catch (error: any) {
    console.error("[v0] Match jobs error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
