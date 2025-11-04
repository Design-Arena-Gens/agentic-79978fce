"use client";

import { useEffect } from "react";
import { RealtimePostgresUpdatePayload } from "@supabase/supabase-js";
import { useRoomStore } from "@/lib/store/room-store";
import { useSupabaseClient } from "@/lib/supabase/client";

type RoomsRow = {
  id: string;
  pg_id: string | null;
  room_number: string | null;
  room_type: "single" | "double" | "triple";
  total_beds: number | null;
  occupied_beds: number | null;
  price: number | null;
  status: "available" | "occupied" | "maintenance";
};

export function useRoomRealtime(pgId?: string) {
  const supabase = useSupabaseClient();
  const updateRoom = useRoomStore((state) => state.updateRoom);

  useEffect(() => {
    if (!pgId) return;

    const channel = supabase
      .channel(`rooms-${pgId}`)
      .on<RealtimePostgresUpdatePayload<RoomsRow>>(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "rooms",
          filter: pgId ? `pg_id=eq.${pgId}` : undefined
        },
        (payload) => {
          if (payload.eventType === "DELETE") {
            const record = (payload.old as unknown as RoomsRow) ?? null;
            if (!record) return;
            updateRoom(record.id, {
              id: record.id,
              pg_id: record.pg_id,
              room_number: record.room_number,
              room_type: record.room_type,
              total_beds: record.total_beds ?? 0,
              occupied_beds: record.occupied_beds ?? 0,
              price: record.price ?? 0,
              status: "maintenance"
            });
            return;
          }

          if (payload.eventType === "UPDATE" || payload.eventType === "INSERT") {
            const record = (payload.new as unknown as RoomsRow) ?? null;
            if (!record) return;
            updateRoom(record.id, {
              id: record.id,
              pg_id: record.pg_id,
              room_number: record.room_number,
              room_type: record.room_type,
              total_beds: record.total_beds ?? 0,
              occupied_beds: record.occupied_beds ?? 0,
              price: record.price ?? 0,
              status: record.status
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [pgId, supabase, updateRoom]);
}
