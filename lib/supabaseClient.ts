import { createBrowserClient } from "@supabase/ssr"

let supabaseClient: ReturnType<typeof createBrowserClient> | null = null

export function getSupabaseClient() {
  if (!supabaseClient) {
    supabaseClient = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    )
  }
  return supabaseClient
}

// Helper to get current user
export async function getCurrentUser() {
  const supabase = getSupabaseClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return null
  }

  // Get user profile from users table
  const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).single()

  return profile
}

// Types for database tables
export type User = {
  id: string
  email: string
  full_name: string
  role: "admin" | "graduate" | "employer"
  organization: string | null
  university_id: string | null
  created_at: string
}

export type University = {
  id: string
  name: string
  domain: string
  approved: boolean
  created_at: string
}

export type Certificate = {
  id: string
  university_id: string
  student_name: string
  degree: string
  field_of_study: string
  gpa: number
  graduation_date: string
  status: "pending" | "verified" | "rejected"
  blockchain_hash: string
  issued_at: string
}

export type Job = {
  id: string
  employer_id: string
  title: string
  company: string
  description: string
  requirements: {
    degree_level?: string
    field_of_study?: string[]
    min_gpa?: number
    skills?: string[]
  }
  location: string
  type: string
  status: "active" | "closed"
  created_at: string
}

export type JobMatch = {
  id: string
  graduate_id: string
  job_id: string
  match_score: number
  matched_at: string
  notified: boolean
}

export type AuditLog = {
  id: string
  user_id: string | null
  action: string
  target_type: string
  target_id: string | null
  details: Record<string, any> | null
  timestamp: string
}

export type Application = {
  id: string
  job_id: string
  applicant_id: string
  certificate_id: string | null
  match_score: number | null
  status: "pending" | "reviewed" | "accepted" | "rejected"
  applied_at: string
}
