import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const origin = requestUrl.origin;

  if (code) {
    try {
      const supabase = await createClient();
      
      // Exchange the code for a session
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        console.error("Error exchanging code for session:", error);
        return NextResponse.redirect(`${origin}/auth/login?error=verification_failed`);
      }

      if (data.user) {
        // Fetch user role from the users table
        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("role")
          .eq("id", data.user.id)
          .single();

        if (userError || !userData?.role) {
          console.error("Error fetching user role:", userError);
          // Redirect to login if role is not found
          return NextResponse.redirect(`${origin}/auth/login?error=role_not_found`);
        }

        // Redirect to the appropriate dashboard based on role
        return NextResponse.redirect(`${origin}/${userData.role}`);
      }
    } catch (err) {
      console.error("Unexpected error in auth callback:", err);
      return NextResponse.redirect(`${origin}/auth/login?error=unexpected_error`);
    }
  }

  // If no code is present, redirect to login
  return NextResponse.redirect(`${origin}/auth/login?error=no_code`);
}
