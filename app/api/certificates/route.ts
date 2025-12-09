import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { logAction } from "@/lib/audit"

// GET - List certificates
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

    const { data: profile } = await supabase.from("users").select("role").eq("id", user.id).single()

    let query = supabase.from("certificates").select("*")

    // Admins see all, others see only verified
    if (profile?.role !== "admin") {
      query = query.eq("status", "verified")
    }

    const { data: certificates, error } = await query.order("issued_at", { ascending: false })

    if (error) throw error

    return NextResponse.json({ certificates })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// POST - Upload certificate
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
    const { university_id, student_name, degree, field_of_study, gpa, graduation_date } = body

    // Generate blockchain hash (in production, use actual blockchain)
    const blockchainHash = `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`

    const { data: certificate, error } = await supabase
      .from("certificates")
      .insert({
        university_id,
        student_name,
        degree,
        field_of_study,
        gpa,
        graduation_date,
        status: "pending",
        blockchain_hash: blockchainHash,
      })
      .select()
      .single()

    if (error) throw error

    await logAction(user.id, "certificate_uploaded", "certificate", certificate.id, {
      student_name,
      degree,
    })

    return NextResponse.json({ certificate }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
