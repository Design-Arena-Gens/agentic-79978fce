"use client";

import { useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { Pg } from "@/types";

export type PgMapClientProps = {
  pgs: Pg[];
  selectedPgId: string | null;
  onSelectPg: (pgId: string) => void;
};

const icon = L.icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  shadowSize: [41, 41]
});

export function PgMapClient({ pgs, selectedPgId, onSelectPg }: PgMapClientProps) {
  const center = useMemo(() => {
    if (pgs.length === 0) {
      return [26.1158, 91.7086] as [number, number];
    }
    const latitudes = pgs.map((pg) => pg.lat ?? 26.1158);
    const longitudes = pgs.map((pg) => pg.lng ?? 91.7086);
    const avgLat = latitudes.reduce((acc, value) => acc + value, 0) / latitudes.length;
    const avgLng =
      longitudes.reduce((acc, value) => acc + value, 0) / longitudes.length;
    return [avgLat, avgLng] as [number, number];
  }, [pgs]);

  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom={false}
      className="h-[420px] w-full rounded-3xl border border-white/10 shadow-glow"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pgs.map((pg) => {
        if (!pg.lat || !pg.lng) return null;

        return (
          <Marker
            key={pg.id}
            position={[pg.lat, pg.lng]}
            icon={icon}
            eventHandlers={{
              click: () => onSelectPg(pg.id)
            }}
          >
            <Popup className="rounded-xl">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold">{pg.name}</span>
                <span className="text-xs text-muted-foreground">{pg.address}</span>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
