"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Navigation, BedDouble, ArrowRight } from "lucide-react";
import { Pg } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PgDetailDialog } from "@/components/pages/client/pg-detail-dialog";
import { formatCurrency, formatDistance } from "@/lib/utils";

type ClientPgGridProps = {
  pgs: Pg[];
  onSelectPg: (pgId: string) => void;
  search: string;
  onResetFilters: () => void;
};

export function ClientPgGrid({
  pgs,
  onSelectPg,
  search,
  onResetFilters
}: ClientPgGridProps) {
  const emptyState = useMemo(() => {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-8 py-16 text-center shadow-glow">
        <h3 className="text-2xl font-semibold text-white">No PGs match your filters</h3>
        <p className="max-w-md text-sm text-white/70">
          We could not find PG stays for &ldquo;{search}&rdquo;. Try adjusting filters or explore nearby
          neighbourhoods closer to the Assam Downtown University campus.
        </p>
        <Button
          variant="outline"
          className="border-white/20 text-white/80 hover:bg-white/10"
          onClick={onResetFilters}
        >
          Reset filters
        </Button>
      </div>
    );
  }, [search, onResetFilters]);

  if (pgs.length === 0) {
    return emptyState;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      {pgs.map((pg, index) => {
        const totalBeds = (pg.rooms ?? []).reduce(
          (acc, room) => acc + (room.total_beds ?? 0),
          0
        );
        const occupiedBeds = (pg.rooms ?? []).reduce(
          (acc, room) => acc + (room.occupied_beds ?? 0),
          0
        );
        const minPrice =
          pg.rooms?.reduce((acc, room) => {
            const price = room.price ?? 0;
            if (price === 0) return acc;
            if (acc === 0) return price;
            return Math.min(acc, price);
          }, 0) ?? 0;

        return (
          <PgDetailDialog key={pg.id} pg={pg}>
            <motion.div
              onMouseEnter={() => onSelectPg(pg.id)}
              onFocus={() => onSelectPg(pg.id)}
              whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
              transition={{ type: "spring", stiffness: 280, damping: 30, delay: index * 0.03 }}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glow backdrop-blur-2xl"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={
                    pg.featured_image_url ||
                    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
                  }
                  alt={pg.name}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
                  <Badge className="bg-primary/40 text-white shadow-glow">
                    {pg.gender_type?.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className="border-white/30 bg-white/10 text-white">
                    {pg.status?.toUpperCase()}
                  </Badge>
                </div>
              </div>
              <div className="flex h-full flex-col gap-4 px-6 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{pg.name}</h3>
                    <p className="mt-1 text-sm text-white/70">{pg.address}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/10 px-4 py-2 text-right text-xs text-white/70">
                    <p>{totalBeds} beds</p>
                    <p>{occupiedBeds} occupied</p>
                  </div>
                </div>

                <p className="line-clamp-2 text-sm text-white/70">{pg.description}</p>

                <div className="grid grid-cols-2 gap-3 text-xs text-white/70">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {pg.distance_from_uni
                      ? `${formatDistance(pg.distance_from_uni)} from campus`
                      : "Distance not shared"}
                  </span>
                  <span className="flex items-center gap-1">
                    <BedDouble className="h-4 w-4" />
                    Starting {minPrice ? formatCurrency(minPrice) : "Contact"}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4">
                  <Button
                    variant="outline"
                    className="gap-2 border-white/20 bg-white/5 text-white/80 transition group-hover:bg-secondary/20 group-hover:text-white"
                  >
                    View details
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  {pg.distance_from_uni && (
                    <Badge variant="secondary" className="shadow-glow-secondary">
                      {formatDistance(pg.distance_from_uni)}
                    </Badge>
                  )}
                </div>
              </div>
            </motion.div>
          </PgDetailDialog>
        );
      })}
    </motion.div>
  );
}
