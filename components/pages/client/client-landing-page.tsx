"use client";

import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Search, SlidersHorizontal, Sparkles, FilterX } from "lucide-react";
import { ClientPgGrid } from "@/components/pages/client/pg-grid";
import { ClientHero } from "@/components/pages/client/hero";
import { StatsCards } from "@/components/pages/client/stats-cards";
import { FilterSidebar } from "@/components/pages/client/filter-sidebar";
import { PgMapSection } from "@/components/pages/client/map-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useRoomStore } from "@/lib/store/room-store";
import { Pg, Facility, Room } from "@/types";
import { formatCurrency } from "@/lib/utils";

type ClientLandingPageProps = {
  data: {
    pgs: Pg[];
    facilities: Facility[];
  };
};

const roomTypeLabels: Record<Room["room_type"], string> = {
  single: "Single",
  double: "Double",
  triple: "Triple"
};

const genderFilters = ["all", "male", "female", "coed"] as const;

export function ClientLandingPage({ data }: ClientLandingPageProps) {
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [roomTypes, setRoomTypes] = useState<Room["room_type"][]>([]);
  const [selectedFacilities, setSelectedFacilities] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(true);
  const [selectedGender, setSelectedGender] = useState<(typeof genderFilters)[number]>("all");
  const [selectedPgId, setSelectedPgId] = useState<string | null>(null);
  const setRooms = useRoomStore((state) => state.setRooms);

  useEffect(() => {
    const rooms = data.pgs.flatMap((pg) =>
      (pg.rooms ?? []).map((room) => ({
        id: room.id,
        pg_id: room.pg_id,
        room_number: room.room_number,
        room_type: room.room_type,
        total_beds: room.total_beds ?? 0,
        occupied_beds: room.occupied_beds ?? 0,
        price: room.price ?? 0,
        status: room.status
      }))
    );
    setRooms(rooms);
  }, [data.pgs, setRooms]);

  const { stats, filteredPgs, maxPrice } = useMemo(() => {
    const listingCount = data.pgs.length;
    const totalRooms = data.pgs.reduce(
      (acc, pg) => acc + (pg.rooms?.length ?? 0),
      0
    );
    const totalBeds = data.pgs.reduce(
      (acc, pg) =>
        acc +
        (pg.rooms ?? []).reduce((roomAcc, room) => roomAcc + (room.total_beds ?? 0), 0),
      0
    );
    const occupiedBeds = data.pgs.reduce(
      (acc, pg) =>
        acc +
        (pg.rooms ?? []).reduce(
          (roomAcc, room) => roomAcc + (room.occupied_beds ?? 0),
          0
        ),
      0
    );

    const computedMaxPrice = data.pgs.reduce((acc, pg) => {
      const roomPrices = (pg.rooms ?? []).map((room) => room.price ?? 0);
      const pricing = pg.pg_pricing
        ? [
            pg.pg_pricing.single_rate ?? 0,
            pg.pg_pricing.double_rate ?? 0,
            pg.pg_pricing.triple_rate ?? 0
          ]
        : [];
      const max = Math.max(0, ...roomPrices, ...pricing);
      return Math.max(acc, max);
    }, 0);

    const filtered = data.pgs.filter((pg) => {
      if (selectedGender !== "all" && pg.gender_type !== selectedGender) {
        return false;
      }

      const matchesSearch =
        !search ||
        [pg.name, pg.address, pg.description]
          .filter(Boolean)
          .some((value) => value?.toLowerCase().includes(search.toLowerCase()));

      if (!matchesSearch) return false;

      const pricingRange = pg.pg_pricing
        ? [
            pg.pg_pricing.single_rate ?? 0,
            pg.pg_pricing.double_rate ?? 0,
            pg.pg_pricing.triple_rate ?? 0
          ]
        : [];
      const roomPrices = (pg.rooms ?? []).map((room) => room.price ?? 0);
      const allPrices = [...pricingRange, ...roomPrices].filter((price) => price > 0);
      const inPriceRange =
        allPrices.length === 0 ||
        allPrices.some(
          (price) => price >= priceRange[0] && price <= priceRange[1]
        );
      if (!inPriceRange) return false;

      if (roomTypes.length > 0) {
        const hasRoomType = (pg.rooms ?? []).some((room) =>
          roomTypes.includes(room.room_type)
        );
        if (!hasRoomType) return false;
      }

      if (selectedFacilities.length > 0) {
        const facilityIds = (pg.pg_facilities ?? []).map(
          (item) => item.facilities.id
        );
        const hasAll = selectedFacilities.every((id) => facilityIds.includes(id));
        if (!hasAll) return false;
      }

      return true;
    });

    return {
      stats: {
        listingCount,
        totalRooms,
        totalBeds,
        occupiedBeds
      },
      filteredPgs: filtered,
      maxPrice: computedMaxPrice || 20000
    };
  }, [
    data.pgs,
    search,
    priceRange,
    roomTypes,
    selectedFacilities,
    selectedGender
  ]);

  useEffect(() => {
    setPriceRange((prev) => [prev[0], Math.max(prev[1], maxPrice)]);
  }, [maxPrice]);

  const toggleRoomType = (type: Room["room_type"]) => {
    setRoomTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  };

  const toggleFacility = (id: number) => {
    setSelectedFacilities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setPriceRange([0, maxPrice || 20000]);
    setRoomTypes([]);
    setSelectedFacilities([]);
    setSelectedGender("all");
  };

  return (
    <div className="flex min-h-screen flex-col gap-10 pb-16">
      <ClientHero />
      <StatsCards stats={stats} />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-panel flex flex-col gap-6 px-6 py-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 shadow-inner">
              <Search className="h-4 w-4 text-white/60" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search PGs by name, locality, or keywords..."
                className="border-none bg-transparent text-base text-white placeholder:text-white/40 focus-visible:ring-0"
              />
              <Badge variant="secondary" className="hidden md:inline-flex">
                Live availability synced
              </Badge>
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl"
            >
              <Sparkles className="h-4 w-4 text-secondary" />
              <span className="text-sm text-white/80">
                Filtered results update in real-time
              </span>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              onClick={() => setShowFilters((prev) => !prev)}
              className="gap-2 border-white/20 bg-transparent text-white/80 hover:bg-white/10"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Button>
            {roomTypes.map((type) => (
              <Badge key={type} variant="outline" className="gap-1 border-primary/40">
                {roomTypeLabels[type]}
              </Badge>
            ))}
            {selectedFacilities.map((id) => {
              const facility = data.facilities.find((item) => item.id === id);
              return (
                <Badge key={id} variant="outline" className="gap-1 border-secondary/40">
                  {facility?.name}
                </Badge>
              );
            })}
            {selectedGender !== "all" && (
              <Badge variant="outline" className="gap-1 border-white/40 uppercase">
                {selectedGender}
              </Badge>
            )}
            {(roomTypes.length > 0 ||
              selectedFacilities.length > 0 ||
              selectedGender !== "all" ||
              search) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="gap-2 text-white/70 hover:text-white"
              >
                <FilterX className="h-4 w-4" />
                Clear
              </Button>
            )}
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-5"
              >
                <div className="md:col-span-2">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/60">
                    Price Range
                  </p>
                  <Slider
                    min={0}
                    max={maxPrice || 30000}
                    step={500}
                    value={priceRange}
                    onValueChange={(value) => setPriceRange(value as [number, number])}
                  />
                  <div className="mt-3 flex justify-between text-sm text-white/70">
                    <span>{formatCurrency(priceRange[0])}</span>
                    <span>{formatCurrency(priceRange[1])}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 md:col-span-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                    Room Type
                  </p>
                  {Object.entries(roomTypeLabels).map(([value, label]) => (
                    <label key={value} className="flex items-center gap-3">
                      <Checkbox
                        checked={roomTypes.includes(value as Room["room_type"])}
                        onCheckedChange={() =>
                          toggleRoomType(value as Room["room_type"])
                        }
                      />
                      <span className="text-sm text-white/80">{label}</span>
                    </label>
                  ))}
                </div>

                <div className="flex flex-col gap-3 md:col-span-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                    Gender Preference
                  </p>
                  {genderFilters.map((value) => (
                    <button
                      key={value}
                      onClick={() => setSelectedGender(value)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wide transition ${
                        selectedGender === value
                          ? "border-primary/50 bg-primary/20 text-white shadow-glow"
                          : "border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-3 md:col-span-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                    Facilities
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {data.facilities.slice(0, 8).map((facility) => (
                      <label key={facility.id} className="flex items-center gap-3">
                        <Checkbox
                          checked={selectedFacilities.includes(facility.id)}
                          onCheckedChange={() => toggleFacility(facility.id)}
                        />
                        <span className="text-sm text-white/80">{facility.name}</span>
                      </label>
                    ))}
                    {data.facilities.length > 8 && (
                      <span className="text-xs text-white/50">
                        +{data.facilities.length - 8} more in library
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-6 lg:grid-cols-[340px,1fr]">
        <FilterSidebar
          pgs={filteredPgs}
          onSelectPg={setSelectedPgId}
          selectedPgId={selectedPgId}
        />
        <div className="flex flex-col gap-6">
          <PgMapSection
            pgs={filteredPgs}
            selectedPgId={selectedPgId}
            onSelectPg={setSelectedPgId}
          />
          <ClientPgGrid
            pgs={filteredPgs}
            onSelectPg={setSelectedPgId}
            search={search}
            onResetFilters={clearFilters}
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex w-full max-w-5xl flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 px-6 py-10 text-center shadow-glow"
      >
        <Badge variant="secondary" className="mx-auto">
          <MapPin className="mr-2 h-3 w-3" />
          Assam Downtown University
        </Badge>
        <h2 className="text-3xl font-semibold">Find your next PG near ADU</h2>
        <p className="mx-auto max-w-2xl text-white/70">
          Discover curated hostels and paying guest stays with real-time bed availability,
          verified amenities, and direct booking concierge. An enterprise-grade platform
          designed for students, parents, and property owners.
        </p>
      </motion.div>
    </div>
  );
}
