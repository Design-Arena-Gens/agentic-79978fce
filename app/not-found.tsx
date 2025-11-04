"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950 px-6 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-panel max-w-xl px-10 py-12"
      >
        <h1 className="text-4xl font-semibold">404</h1>
        <p className="mt-3 text-sm text-white/70">
          We could not find the page you are looking for. Use the command palette or return to
          the homepage to continue exploring PG listings.
        </p>
        <Button asChild className="mt-6 shadow-glow-secondary">
          <Link href="/">Back to home</Link>
        </Button>
      </motion.div>
    </div>
  );
}
