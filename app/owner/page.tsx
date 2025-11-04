import { Suspense } from "react";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { OwnerDashboard } from "@/components/pages/owner/owner-dashboard";
import { OwnerSkeleton } from "@/components/pages/owner/owner-skeleton";

export const metadata: Metadata = {
  title: "Owner Dashboard | ADU PG Platform",
  description:
    "Manage PG listings, monitor occupancy, and upload assets with the Assam Downtown University accommodation platform."
};

async function fetchOwnerData() {
  const supabase = createClient();
  const {
    data: pgData
  } = await supabase
    .from("pgs")
    .select(
      `
      *,
      pg_pricing(*),
      rooms(*),
      inquiries(*),
      bookings(*),
      pg_images(*),
      pg_facilities(facilities(*))
    `
    )
    .order("created_at", { ascending: false });

  return {
    pgs: pgData ?? []
  };
}

export default async function OwnerPage() {
  const dataPromise = fetchOwnerData();
  return (
    <Suspense fallback={<OwnerSkeleton />}>
      <OwnerDashboard data={await dataPromise} />
    </Suspense>
  );
}
