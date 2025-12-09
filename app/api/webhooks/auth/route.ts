import { type NextRequest, NextResponse } from "next/server"
import { sendEmail } from "@/lib/email"
import { logAction } from "@/lib/audit"

// Webhook to handle post-signup email notifications
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, user, record } = body

    if (type === "INSERT" && record) {
      // Send welcome email
      await sendEmail({
        to: record.email,
        type: "welcome",
        data: {
          name: record.full_name || "User",
          role: record.role || "user",
        },
      })

      // Log the signup
      await logAction(record.id, "user_signup", "user", record.id, { email: record.email, role: record.role })

      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ success: true, message: "No action taken" })
  } catch (error: any) {
    console.error("[v0] Webhook error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
