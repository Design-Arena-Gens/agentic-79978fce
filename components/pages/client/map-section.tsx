"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Pg } from "@/types";
import { Badge } from "@/components/ui/badge";
import type { PgMapClientProps } from "./map-client";

const DynamicPgMap = dynamic<PgMapClientProps>(
  () => import("./map-client").then((module) => module.PgMapClient),
  {
    ssr: false
  }
);

type PgMapSectionProps = {
  pgs: Pg[];
  selectedPgId: string | null;
  onSelectPg: (pgId: string) => void;
};

export function PgMapSection({ pgs, selectedPgId, onSelectPg }: PgMapSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Campus Map View</h3>
          <p className="text-sm text-white/60">
            Visualize PG clusters around Assam Downtown University. Click pins for quick info.
          </p>
        </div>
        <Badge variant="outline" className="border-white/20 text-white/70">
          <MapPin className="mr-2 h-3 w-3" />
          {pgs.length} PGs plotted
        </Badge>
      </div>
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glow">
        <DynamicPgMap pgs={pgs} selectedPgId={selectedPgId} onSelectPg={onSelectPg} />
      </div>
    </motion.section>
  );
}
