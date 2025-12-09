"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function VerifiedRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const run = async () => {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/auth/login");
        return;
      }

      const { data: userData } = await supabase
        .from("users")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (!userData?.role) {
        router.push("/auth/login");
        return;
      }

      router.push(`/${userData.role}`);
    };

    run();
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen text-lg font-medium">
      Verifying your account...
    </div>
  );
}
