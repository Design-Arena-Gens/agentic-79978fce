"use client";

import { motion } from "framer-motion";
import { Users, Home, Bed, Gauge } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type StatsCardsProps = {
  stats: {
    listingCount: number;
    totalRooms: number;
    totalBeds: number;
    occupiedBeds: number;
  };
};

const icons = [Home, Bed, Users, Gauge];

export function StatsCards({ stats }: StatsCardsProps) {
  const data = [
    {
      label: "Verified PG Listings",
      value: stats.listingCount,
      suffix: "+",
      badge: "Approved by Admin",
      iconIndex: 0
    },
    {
      label: "Total Rooms Tracked",
      value: stats.totalRooms,
      suffix: "+",
      badge: "Realtime Supabase Sync",
      iconIndex: 1
    },
    {
      label: "Beds Available",
      value: Math.max(stats.totalBeds - stats.occupiedBeds, 0),
      suffix: "",
      badge: "Live bed counter",
      iconIndex: 2
    },
    {
      label: "Occupancy Rate",
      value: stats.totalBeds
        ? Math.round((stats.occupiedBeds / stats.totalBeds) * 100)
        : 0,
      suffix: "%",
      badge: "Smart predictions",
      iconIndex: 3
    }
  ];

  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 px-6 md:grid-cols-2 xl:grid-cols-4">
      {data.map((item, index) => {
        const Icon = icons[item.iconIndex];
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass-panel flex flex-col gap-3 px-6 py-6"
          >
            <Badge variant="outline" className="border-white/20 text-xs text-white/70">
              {item.badge}
            </Badge>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                  {item.label}
                </p>
                <p className="text-3xl font-semibold text-white">
                  {item.value}
                  {item.suffix}
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-3 text-white/70">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
