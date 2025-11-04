"use client";

import { create } from "zustand";

export type RoomAvailability = {
  id: string;
  pg_id: string | null;
  room_number: string | null;
  room_type: "single" | "double" | "triple";
  total_beds: number;
  occupied_beds: number;
  price: number;
  status: "available" | "occupied" | "maintenance";
};

type State = {
  rooms: Record<string, RoomAvailability>;
};

type Actions = {
  setRooms: (rooms: RoomAvailability[]) => void;
  updateRoom: (roomId: string, patch: Partial<RoomAvailability>) => void;
};

export const useRoomStore = create<State & Actions>((set) => ({
  rooms: {},
  setRooms: (rooms) =>
    set({
      rooms: rooms.reduce<Record<string, RoomAvailability>>((acc, room) => {
        acc[room.id] = room;
        return acc;
      }, {})
    }),
  updateRoom: (roomId, patch) =>
    set((state) => ({
      rooms: {
        ...state.rooms,
        [roomId]: { ...state.rooms[roomId], ...patch }
      }
    }))
}));
