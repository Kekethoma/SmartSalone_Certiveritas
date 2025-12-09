import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export async function logAction(
  userId: string | null,
  action: string,
  targetType: string,
  targetId: string | null,
  details?: Record<string, any>,
) {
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

    await supabase.from("audit_logs").insert({
      user_id: userId,
      action,
      target_type: targetType,
      target_id: targetId,
      details: details || null,
    })
  } catch (error) {
    console.error("[v0] Audit log error:", error)
  }
}
