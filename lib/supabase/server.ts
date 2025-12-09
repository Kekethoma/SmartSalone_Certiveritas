import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export async function createClient() {
  // Get cookies from the request headers
  const cookieStore = await cookies()

  // Ensure environment variables are set
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase URL or Anon Key is missing! Please check your .env.local file.');
  }

  // Create and return the Supabase client
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      // Get all cookies from the request
      getAll() {
        return cookieStore.getAll()
      },
      // Set cookies in the response
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        } catch (error) {
          console.error('Error setting cookies:', error);
          // Handle error appropriately or log it
          // The "setAll" method was called from a Server Component.
          // This can be ignored if you have middleware refreshing user sessions.
        }
      },
    },
  })
}
