import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { logAction } from "@/lib/audit"

// GET - List matches for current user
export async function GET(request: NextRequest) {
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

    const { data: matches, error } = await supabase
      .from("job_matches")
      .select("*, jobs(*)")
      .eq("graduate_id", user.id)
      .order("match_score", { ascending: false })

    if (error) throw error

    return NextResponse.json({ matches })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// POST - Generate matches for a job (admin/employer only)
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

    // Calculate match scores
    const matches = []
    for (const cert of certificates) {
      const score = calculateMatchScore(cert, job)
      if (score >= 50) {
        // Only create matches with score >= 50
        matches.push({
          graduate_id: user.id, // In production, link to actual graduate
          job_id: job.id,
          match_score: score,
        })
      }
    }

    if (matches.length > 0) {
      const { data: insertedMatches, error } = await supabase
        .from("job_matches")
        .upsert(matches, { onConflict: "graduate_id,job_id" })
        .select()

      if (error) throw error

      await logAction(user.id, "job_matches_generated", "job", job_id, {
        count: insertedMatches?.length || 0,
      })

      return NextResponse.json({ matches: insertedMatches })
    }

    return NextResponse.json({ matches: [] })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

function calculateMatchScore(certificate: any, job: any): number {
  let score = 0
  const requirements = job.requirements || {}

  // Degree level match (30 points)
  if (requirements.degree_level) {
    const degreeHierarchy: Record<string, number> = {
      "High School": 1,
      Associate: 2,
      Bachelor: 3,
      Master: 4,
      PhD: 5,
    }
    const certDegree = degreeHierarchy[certificate.degree] || 0
    const reqDegree = degreeHierarchy[requirements.degree_level] || 0
    if (certDegree >= reqDegree) score += 30
  }

  // Field of study match (30 points)
  if (requirements.field_of_study && Array.isArray(requirements.field_of_study)) {
    if (requirements.field_of_study.includes(certificate.field_of_study)) {
      score += 30
    }
  }

  // GPA requirement (20 points)
  if (requirements.min_gpa) {
    if (certificate.gpa >= requirements.min_gpa) {
      score += 20
    }
  } else {
    score += 20 // No GPA requirement, give full points
  }

  // Base score for verified certificate (20 points)
  if (certificate.status === "verified") {
    score += 20
  }

  return Math.min(score, 100)
}
