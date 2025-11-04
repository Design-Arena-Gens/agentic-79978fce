import { Database } from "@/lib/supabase/types";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Pg = Database["public"]["Tables"]["pgs"]["Row"] & {
  pg_pricing?: Database["public"]["Tables"]["pg_pricing"]["Row"] | null;
  rooms?: Database["public"]["Tables"]["rooms"]["Row"][] | null;
  pg_facilities?: {
    facilities: Database["public"]["Tables"]["facilities"]["Row"];
  }[] | null;
  pg_images?: Database["public"]["Tables"]["pg_images"]["Row"][] | null;
  inquiries?: Database["public"]["Tables"]["inquiries"]["Row"][] | null;
  bookings?: Database["public"]["Tables"]["bookings"]["Row"][] | null;
};

export type Room = Database["public"]["Tables"]["rooms"]["Row"];
export type Facility = Database["public"]["Tables"]["facilities"]["Row"];
export type Booking = Database["public"]["Tables"]["bookings"]["Row"];
export type Inquiry = Database["public"]["Tables"]["inquiries"]["Row"];
