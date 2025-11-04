"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function ErrorBoundary({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950 px-6 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-panel max-w-lg px-10 py-12"
      >
        <h1 className="text-3xl font-semibold">Something went wrong</h1>
        <p className="mt-3 text-sm text-white/70">
          Our system detected an unexpected issue. The incident has been logged and the team
          notified automatically.
        </p>
        <Button className="mt-6" onClick={reset}>
          Retry
        </Button>
      </motion.div>
    </div>
  );
}
