import { Suspense } from "react";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ClientLandingPage } from "@/components/pages/client/client-landing-page";
import { LandingSkeleton } from "@/components/pages/client/landing-skeleton";

export const metadata: Metadata = {
  title: "ADU Premium PG Locator",
  description:
    "Discover premium PG accommodations near Assam Downtown University with live availability, advanced filters, and immersive maps."
};

async function fetchClientData() {
  const supabase = createClient();
  const { data: pgData } = await supabase
    .from("pgs")
    .select(
      `
      id,
      name,
      address,
      lat,
      lng,
      distance_from_uni,
      description,
      gender_type,
      total_capacity,
      featured_image_url,
      status,
      created_at,
      pg_pricing(*),
      rooms(*),
      pg_images(*),
      pg_facilities(facilities(*))
    `
    )
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  const { data: facilityData } = await supabase.from("facilities").select("*").order("name");

  return {
    pgs: pgData ?? [],
    facilities: facilityData ?? []
  };
}

export default async function HomePage() {
  const dataPromise = fetchClientData();

  return (
    <Suspense fallback={<LandingSkeleton />}>
      <ClientLandingPage data={await dataPromise} />
    </Suspense>
  );
}
