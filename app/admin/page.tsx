import { Suspense } from "react";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminDashboard } from "@/components/pages/admin/admin-dashboard";
import { AdminSkeleton } from "@/components/pages/admin/admin-skeleton";

export const metadata: Metadata = {
  title: "Admin Control Tower | ADU PG Platform",
  description:
    "Approve PG listings, oversee system health, and manage user roles for Assam Downtown University's accommodation network."
};

async function fetchAdminData() {
  const supabase = createClient();
  const { data: pendingPgs } = await supabase
    .from("pgs")
    .select(
      `
      *,
      pg_images(*),
      pg_facilities(facilities(*)),
      profiles:owner_id(full_name, phone),
      rooms(*),
      bookings(*)
    `
    )
    .eq("status", "pending");

  const { data: users } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  const { data: inquiries } = await supabase
    .from("inquiries")
    .select("*, pgs(name)")
    .eq("status", "new");

  return {
    pendingPgs: pendingPgs ?? [],
    users: users ?? [],
    inquiries: inquiries ?? []
  };
}

export default async function AdminPage() {
  const dataPromise = fetchAdminData();
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminDashboard data={await dataPromise} />
    </Suspense>
  );
}
