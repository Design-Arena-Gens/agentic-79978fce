"use client";

import { useState } from "react";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSupabaseClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function LoginShell() {
  const supabase = useSupabaseClient();
  const [view, setView] = useState<"sign_in" | "sign_up">("sign_in");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-panel flex w-full max-w-3xl flex-col overflow-hidden px-8 py-10"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">
              ADU PG Access Portal
            </h1>
            <p className="mt-1 text-sm text-white/70">
              Sign in with your verified Assam Downtown University account to access personalized dashboards.
            </p>
          </div>
          <Badge variant="outline" className="border-white/20 text-white/70">
            Supabase Auth
          </Badge>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <Auth
            supabaseClient={supabase as any}
            providers={["google"]}
            view={view}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: "#6366F1",
                    brandAccent: "#EC4899"
                  },
                  radii: {
                    borderRadiusButton: "9999px",
                    buttonBorderRadius: "9999px",
                    inputBorderRadius: "16px"
                  }
                }
              },
              className: {
                container: "supabase-auth-ui",
                button:
                  "rounded-full bg-white/10 text-white hover:bg-secondary/20 transition",
                input:
                  "rounded-2xl border-white/10 bg-white/10 text-white placeholder:text-white/60 focus:border-secondary focus:ring-secondary",
                label: "text-white/80 text-sm font-medium"
              }
            }}
          />
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-white/60">
          <div className="flex items-center gap-2">
            <span>{view === "sign_in" ? "New to the platform?" : "Already have access?"}</span>
            <Button
              variant="ghost"
              className="text-secondary hover:bg-secondary/10"
              onClick={() => setView(view === "sign_in" ? "sign_up" : "sign_in")}
            >
              {view === "sign_in" ? "Create account" : "Sign in"}
            </Button>
          </div>
          <Link href="/" className="text-secondary">
            Back to home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
