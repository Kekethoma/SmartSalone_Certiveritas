import { NextResponse, type NextRequest } from "next/server"
import { createServerClient } from "@supabase/ssr"

export async function middleware(request: NextRequest) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: () => { } // ignore cookie setting here to prevent breaking the request
      }
    }
  )

  const { data, error } = await supabase.auth.getUser()
  const user = data?.user

  const pathname = request.nextUrl.pathname

  // Public routes
  const publicRoutes = [
    "/",
    "/auth/login",
    "/auth/register",
    "/auth/verify",
    "/auth/callback",
  ]

  // If route is public → allow through
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }

  // If user not logged in → redirect to login
  if (!user) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login"
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next|static|.*\\..*).*)", // match all routes except assets
  ],
}
