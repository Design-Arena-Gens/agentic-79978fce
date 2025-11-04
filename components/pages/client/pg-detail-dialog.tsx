"use client";

import Image from "next/image";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, BedDouble, Shield, Sparkles } from "lucide-react";
import { Pg } from "@/types";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDistance } from "@/lib/utils";
import { useRoomStore } from "@/lib/store/room-store";

type PgDetailDialogProps = {
  pg: Pg;
  children: React.ReactNode;
};

export function PgDetailDialog({ pg, children }: PgDetailDialogProps) {
  const rooms = useRoomStore((state) =>
    Object.values(state.rooms).filter((room) => room.pg_id === pg.id)
  );

  const facilityList = useMemo(() => {
    return (pg.pg_facilities ?? []).map((item) => item.facilities);
  }, [pg.pg_facilities]);

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">{pg.name}</h2>
                <p className="mt-1 text-sm text-white/70">{pg.description}</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary" className="shadow-glow-secondary">
                  {pg.gender_type?.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="border-white/20 text-white/70">
                  {pg.status?.toUpperCase()}
                </Badge>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {pg.address}
              </span>
              {pg.distance_from_uni && (
                <span className="inline-flex items-center gap-2">
                  <Navigation className="h-4 w-4" />
                  {formatDistance(pg.distance_from_uni)} from ADU
                </span>
              )}
              <span className="inline-flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                Supabase secured data
              </span>
            </div>
          </div>

          <Gallery images={pg.pg_images} featured={pg.featured_image_url} />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.2fr,1fr]">
            <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Room Availability</h3>
                <Badge variant="outline" className="border-primary/40 text-primary">
                  Live synced
                </Badge>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Room</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Total Beds</TableHead>
                    <TableHead>Occupied</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rooms.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-sm text-white/60">
                        No room data found. Check back soon.
                      </TableCell>
                    </TableRow>
                  )}
                  {rooms.map((room) => (
                    <TableRow key={room.id}>
                      <TableCell>{room.room_number ?? "N/A"}</TableCell>
                      <TableCell className="uppercase">{room.room_type}</TableCell>
                      <TableCell>{room.total_beds}</TableCell>
                      <TableCell>{room.occupied_beds}</TableCell>
                      <TableCell className="capitalize">{room.status}</TableCell>
                      <TableCell>
                        {room.price ? formatCurrency(room.price) : "Contact"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </section>

            <aside className="flex flex-col gap-6">
              <FeaturePanel pg={pg} />
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow">
                <h3 className="text-lg font-semibold text-white">Facilities</h3>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/70">
                  {facilityList.length === 0 && (
                    <span>No facilities listed. Contact owner for details.</span>
                  )}
                  {facilityList.map((facility) => (
                    <span
                      key={facility.id}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2"
                    >
                      <Sparkles className="h-3 w-3 text-secondary" />
                      {facility.name}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Gallery({
  images,
  featured
}: {
  images: Pg["pg_images"] | null | undefined;
  featured: string | null | undefined;
}) {
  const allImages = [
    ...(featured ? [{ image_url: featured, is_featured: true }] : []),
    ...(images ?? [])
  ].slice(0, 6);

  if (allImages.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/60 shadow-glow">
        No gallery images uploaded yet. Property owner can manage assets from dashboard.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-4">
      {allImages.map((image, index) => (
        <motion.div
          key={`${image.image_url}-${index}`}
          whileHover={{ scale: 1.02 }}
          className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glow ${
            index === 0 ? "col-span-4 md:col-span-2 md:row-span-2" : "col-span-2"
          }`}
        >
          <Image
            src={
              image.image_url ??
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
            }
            alt="PG visual"
            width={800}
            height={600}
            className="h-full w-full object-cover"
          />
        </motion.div>
      ))}
    </div>
  );
}

function FeaturePanel({ pg }: { pg: Pg }) {
  const pricing = pg.pg_pricing;
  const rates = [
    { label: "Single", value: pricing?.single_rate },
    { label: "Double", value: pricing?.double_rate },
    { label: "Triple", value: pricing?.triple_rate }
  ];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow">
      <h3 className="text-lg font-semibold text-white">Pricing & Booking</h3>
      <p className="mt-2 text-sm text-white/70">
        Pricing is synced from the owner dashboard. Initiate a booking to reserve beds with
        double booking protection.
      </p>
      <div className="mt-4 space-y-3 text-sm text-white/80">
        {rates.map((rate) => (
          <div
            key={rate.label}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
          >
            <span>{rate.label} occupancy</span>
            <span className="font-medium">
              {rate.value ? formatCurrency(rate.value) : "Contact"}
            </span>
          </div>
        ))}
        <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/50">
          Security Deposit:{" "}
          {pricing?.security_deposit ? formatCurrency(pricing.security_deposit) : "As per policy"}
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/50">
          Maintenance:{" "}
          {pricing?.maintenance_charges
            ? formatCurrency(pricing.maintenance_charges)
            : "Included"}
        </div>
      </div>
      <Button className="mt-5 w-full shadow-glow-secondary">Book a bed</Button>
    </div>
  );
}
