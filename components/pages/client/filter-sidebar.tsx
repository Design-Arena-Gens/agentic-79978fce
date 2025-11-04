"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Star } from "lucide-react";
import { Pg } from "@/types";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDistance } from "@/lib/utils";

type FilterSidebarProps = {
  pgs: Pg[];
  selectedPgId: string | null;
  onSelectPg: (pgId: string | null) => void;
};

export function FilterSidebar({ pgs, selectedPgId, onSelectPg }: FilterSidebarProps) {
  const highlighted = useMemo(() => {
    return pgs.slice(0, 6);
  }, [pgs]);

  return (
    <motion.aside
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-panel sticky top-28 hidden h-[calc(100vh-8rem)] flex-col overflow-y-auto px-4 py-6 lg:flex"
    >
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-white/60">
          Highlighted Stays
        </h3>
        <Badge className="bg-secondary/40 text-xs text-white shadow-glow-secondary">
          {pgs.length} results
        </Badge>
      </div>
      <div className="mt-4 space-y-4">
        {highlighted.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/60">
            No PGs found. Adjust filters to discover more stays.
          </div>
        )}
        {highlighted.map((pg, index) => {
          const isSelected = selectedPgId === pg.id;

          const minPrice =
            pg.rooms?.reduce((acc, room) => {
              const price = room.price ?? 0;
              if (price === 0) return acc;
              if (acc === 0) return price;
              return Math.min(acc, price);
            }, 0) ?? 0;

          return (
            <motion.button
              key={pg.id}
              onClick={() => onSelectPg(isSelected ? null : pg.id)}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 280, damping: 28, delay: index * 0.03 }}
              className={`flex w-full flex-col gap-4 rounded-3xl border px-4 py-4 text-left transition ${
                isSelected
                  ? "border-secondary/60 bg-secondary/20 shadow-glow-secondary"
                  : "border-white/10 bg-white/5 hover:border-secondary/40 hover:bg-secondary/10"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{pg.name}</span>
                <Star className="h-4 w-4 text-secondary" />
              </div>
              <p className="text-xs text-white/60 line-clamp-2">{pg.description}</p>
              <div className="flex items-center gap-3 text-xs text-white/70">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {pg.address}
                </span>
                {pg.distance_from_uni && (
                  <span className="inline-flex items-center gap-1">
                    <Navigation className="h-3 w-3" />
                    {formatDistance(pg.distance_from_uni)}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between text-xs text-white/70">
                <span>
                  Starting {minPrice ? formatCurrency(minPrice) : "Contact"}
                </span>
                <span>{pg.gender_type?.toUpperCase()}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.aside>
  );
}
