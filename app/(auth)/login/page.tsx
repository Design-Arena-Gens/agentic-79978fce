import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LoginShell } from "@/components/pages/auth/login-shell";
import type { Profile } from "@/types";

export default async function LoginPage() {
  const supabase = createClient();
  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (session?.user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", session.user.id)
      .maybeSingle<Pick<Profile, "role">>();

    if (profile?.role === "admin") redirect("/admin");
    if (profile?.role === "owner") redirect("/owner");
    redirect("/");
  }

  return <LoginShell />;
}
