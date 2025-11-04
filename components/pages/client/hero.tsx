"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Compass, ShieldCheck } from "lucide-react";

export function ClientHero() {
  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pt-28">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel relative overflow-hidden px-8 py-12"
      >
        <div className="absolute inset-0 bg-gradient-glass opacity-80" />
        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="secondary" className="shadow-glow-secondary">
              <Sparkles className="mr-2 h-3 w-3" />
              Enterprise Verified Listings
            </Badge>
            <Badge variant="outline" className="border-white/40 text-white/80">
              Realtime availability sync
            </Badge>
          </div>
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Premium PG Homes around Assam Downtown University with realtime bed tracking
            </h1>
            <p className="text-lg text-white/75">
              Explore curated accommodations with live bed updates, verified facilities, and
              lightning-fast booking workflows tailored for students, parents, and property
              owners.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg" className="gap-2 shadow-glow-secondary">
              <Compass className="h-4 w-4" />
              Start Exploring
            </Button>
            <Button variant="ghost" size="lg" className="gap-2 text-white/80">
              <ShieldCheck className="h-4 w-4 text-secondary" />
              Verified by Student Affairs
            </Button>
          </div>
        </div>
        <div className="absolute -right-10 -top-10 hidden h-48 w-48 rounded-full bg-primary/30 blur-3xl sm:block" />
        <div className="absolute -bottom-10 right-12 hidden h-64 w-64 rounded-full bg-secondary/30 blur-3xl sm:block" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3"
      >
        <HeroMetric title="Realtime Beds" description="Live sync from Supabase Realtime">
          <CountUp end={128} duration={2} suffix="+" />
        </HeroMetric>
        <HeroMetric title="Average Distance" description="From Assam Downtown University">
          <CountUp end={2.4} decimals={1} duration={2} suffix=" km" />
        </HeroMetric>
        <HeroMetric title="Parent Trust Score" description="Across verified PG spaces">
          <CountUp end={96} duration={2} suffix="/100" />
        </HeroMetric>
      </motion.div>
    </div>
  );
}

function HeroMetric({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-white/5 px-6 py-5 shadow-glow backdrop-blur-2xl">
      <span className="text-xs font-semibold uppercase tracking-widest text-white/60">
        {title}
      </span>
      <span className="text-2xl font-semibold text-white">{children}</span>
      <span className="text-xs text-white/60">{description}</span>
    </div>
  );
}
