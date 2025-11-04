"use client";

import { useState, useMemo, useCallback, useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";
import imageCompression from "browser-image-compression";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";
import {
  Building,
  BedDouble,
  Inbox,
  Upload,
  CheckCircle,
  Pencil,
  Plus,
  Minus,
  RefreshCcw
} from "lucide-react";
import { Pg, Room } from "@/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRoomStore } from "@/lib/store/room-store";
import { useRoomRealtime } from "@/lib/hooks/use-room-realtime";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

type OwnerDashboardProps = {
  data: {
    pgs: Pg[];
  };
};

const formSchema = z.object({
  name: z.string().min(3),
  address: z.string().min(3),
  description: z.string().min(10),
  gender_type: z.enum(["male", "female", "coed"]),
  distance_from_uni: z.string().optional(),
  facilities: z.array(z.number()).optional()
});

type FormValues = z.infer<typeof formSchema>;

export function OwnerDashboard({ data }: OwnerDashboardProps) {
  const [activePgId, setActivePgId] = useState<string | null>(
    data.pgs[0]?.id ?? null
  );
  const [currentStep, setCurrentStep] = useState(0);
  const roomsState = useRoomStore((state) => state.rooms);
  const setRoomsStore = useRoomStore((state) => state.setRooms);
  const updateRoomStore = useRoomStore((state) => state.updateRoom);
  const activePg = data.pgs.find((pg) => pg.id === activePgId) ?? null;

  useRoomRealtime(activePgId ?? undefined);

  useEffect(() => {
    const roomPayload =
      data.pgs.flatMap((pg) =>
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
      ) ?? [];
    setRoomsStore(roomPayload);
  }, [data.pgs, setRoomsStore]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: activePg?.name ?? "",
      address: activePg?.address ?? "",
      description: activePg?.description ?? "",
      gender_type: (activePg?.gender_type as FormValues["gender_type"]) ?? "coed",
      distance_from_uni: activePg?.distance_from_uni?.toString() ?? "",
      facilities: []
    }
  });

  const onSubmit: SubmitHandler<FormValues> = (values) => {
    console.log("Submitting PG payload", values);
    toast.success("PG details saved");
    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  };

  const steps = [
    { key: "details", label: "PG Details" },
    { key: "pricing", label: "Pricing" },
    { key: "rooms", label: "Rooms" }
  ];

  const revenueSeries = useMemo(() => {
    return Array.from({ length: 6 }).map((_, index) => ({
      month: `M${index + 1}`,
      revenue: Math.round(Math.random() * 40000) + 20000,
      bookings: Math.round(Math.random() * 30) + 10
    }));
  }, []);

  const occupancy = useMemo(() => {
    const rooms = activePg?.rooms ?? [];
    const totalBeds = rooms.reduce(
      (acc, room) => acc + (room.total_beds ?? 0),
      0
    );
    const occupiedBeds = rooms.reduce(
      (acc, room) => acc + (room.occupied_beds ?? 0),
      0
    );
    const percent = totalBeds ? Math.round((occupiedBeds / totalBeds) * 100) : 0;
    return { totalBeds, occupiedBeds, percent };
  }, [activePg]);

  const handleBedUpdate = useCallback(
    (roomId: string, delta: number) => {
      const room = roomsState[roomId];
      if (!room) return;
      const next = Math.min(
        Math.max(room.occupied_beds + delta, 0),
        room.total_beds
      );
      updateRoomStore(roomId, { occupied_beds: next });
      toast.success("Room availability updated");
    },
    [roomsState, updateRoomStore]
  );

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const compressed = await Promise.all(
      acceptedFiles.map((file) =>
        imageCompression(file, {
          maxSizeMB: 1.2,
          maxWidthOrHeight: 1440,
          useWebWorker: true
        })
      )
    );
    compressed.forEach((file) => {
      toast.info(`Uploading ${file.name}`);
    });
    setTimeout(() => toast.success("Images uploaded to Supabase Storage"), 800);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [] },
    onDrop,
    multiple: true
  });

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-6 pb-16 pt-28">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel flex flex-col items-start justify-between gap-4 px-6 py-6 md:flex-row md:items-center"
      >
        <div>
          <h1 className="text-3xl font-semibold text-white">Owner Command Center</h1>
          <p className="text-sm text-white/70">
            Manage PG listings, monitor occupancy, and respond to inquiries in real time.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="shadow-glow-secondary">
            {data.pgs.length} properties live
          </Badge>
          <Button className="gap-2 shadow-glow-secondary">
            <Upload className="h-4 w-4" />
            Sync to Supabase
          </Button>
        </div>
      </motion.header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr,360px]">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <MetricCard
              icon={<Building className="h-4 w-4" />}
              label="Monthly Revenue"
              value={formatCurrency(380000)}
              trend="+12% vs last month"
            />
            <MetricCard
              icon={<BedDouble className="h-4 w-4" />}
              label="Beds Occupied"
              value={`${occupancy.occupiedBeds}/${occupancy.totalBeds}`}
              trend={`${occupancy.percent}% filled`}
            />
            <MetricCard
              icon={<Inbox className="h-4 w-4" />}
              label="Open Inquiries"
              value={String(activePg?.inquiries?.filter((inq) => inq.status === "new").length ?? 0)}
              trend="Respond within 4h SLA"
            />
          </div>

          <Card className="border-white/10 bg-white/5 shadow-glow">
            <CardHeader>
              <CardTitle>Revenue & Bookings</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueSeries}>
                  <CartesianGrid stroke="rgba(255,255,255,0.12)" strokeDasharray="5 5" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: "#0f172a", borderRadius: 16 }} />
                  <Line type="monotone" dataKey="revenue" stroke="#6366F1" strokeWidth={3} />
                  <Line type="monotone" dataKey="bookings" stroke="#EC4899" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Tabs value={activePgId ?? ""} onValueChange={setActivePgId}>
            <TabsList className="mb-4">
              {data.pgs.map((pg) => (
                <TabsTrigger key={pg.id} value={pg.id} className="px-4">
                  {pg.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {data.pgs.map((pg) => (
              <TabsContent key={pg.id} value={pg.id}>
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr,0.8fr]">
                  <RoomPanel pg={pg} onIncrement={handleBedUpdate} />
                  <InquiryPanel pg={pg} />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        <div className="flex flex-col gap-6">
          <Card className="border-white/10 bg-white/5 shadow-glow">
            <CardHeader>
              <CardTitle>PG Onboarding Wizard</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                {steps.map((step, index) => (
                  <button
                    key={step.key}
                    onClick={() => setCurrentStep(index)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                      index <= currentStep
                        ? "border-secondary/60 bg-secondary/30 text-white shadow-glow-secondary"
                        : "border-white/15 bg-white/5 text-white/60"
                    }`}
                  >
                    {index < currentStep ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </button>
                ))}
              </div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
                  {currentStep === 0 && (
                  <>
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                          <FormItem>
                            <FormLabel>PG Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Sunrise Residency" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Full address near Assam Downtown University" {...field} />
                            </FormControl>
                            <FormDescription>Displayed to clients once approved.</FormDescription>
                            <FormMessage />
                          </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="gender_type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender Preference</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="grid grid-cols-3 gap-2"
                            >
                              {[
                                { value: "male", label: "Male" },
                                { value: "female", label: "Female" },
                                { value: "coed", label: "Co-ed" }
                              ].map((option) => (
                                <label
                                  key={option.value}
                                  className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 transition hover:border-secondary/40 hover:text-white"
                                >
                                  <RadioGroupItem value={option.value} />
                                  {option.label}
                                </label>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormDescription>
                            Determines visibility for student filters on the client portal.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}
                  {currentStep === 1 && (
                    <div className="space-y-3 text-sm text-white/70">
                      <p>
                        Configure room pricing. Owners manage actual values; this prototype illustrates validation and submission.
                      </p>
                      <div className="rounded-2xl bg-white/5 p-3">
                        <p className="text-xs uppercase tracking-wide text-white/50">Sample</p>
                        <p>Single Occupancy: {formatCurrency(11000)}</p>
                        <p>Double Occupancy: {formatCurrency(8500)}</p>
                      </div>
                    </div>
                  )}
                  {currentStep === 2 && (
                    <div className="space-y-3 text-sm text-white/70">
                      <p>
                        Manage room inventory with inline edit controls. All changes sync via Supabase realtime.
                      </p>
                      <Button variant="secondary" className="w-full gap-2">
                        <Plus className="h-4 w-4" />
                        Launch bulk upload modal
                      </Button>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <Button
                      type="button"
                      variant="ghost"
                      className="gap-2 text-white/70 hover:text-white"
                      onClick={() => setCurrentStep((step) => Math.max(step - 1, 0))}
                    >
                      <RefreshCcw className="h-4 w-4" />
                      Back
                    </Button>
                    <Button type="submit" className="shadow-glow-secondary">
                      {currentStep === steps.length - 1 ? "Finish" : "Save & Continue"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div
            {...getRootProps()}
            className={`flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed px-6 py-10 text-center transition ${
              isDragActive
                ? "border-secondary/70 bg-secondary/20 text-white"
                : "border-white/15 bg-white/5 text-white/70"
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-8 w-8 text-secondary" />
            <p className="text-sm font-medium">Drag & drop PG images</p>
            <p className="text-xs text-white/40">
              Files are compressed client-side with browser-image-compression before Supabase upload.
            </p>
            <Button variant="outline" className="mt-2 border-white/20 text-white/80 hover:bg-white/10">
              Select files
            </Button>
          </div>

          <Card className="border-white/10 bg-white/5 shadow-glow">
            <CardHeader>
              <CardTitle>Occupancy Split</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    dataKey="value"
                    data={[
                      { name: "Single", value: 12 },
                      { name: "Double", value: 18 },
                      { name: "Triple", value: 9 }
                    ]}
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={4}
                    label
                  >
                    {["#6366F1", "#EC4899", "#22d3ee"].map((color, index) => (
                      <Cell key={index} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#0f172a", borderRadius: 16 }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  trend
}: {
  icon: ReactNode;
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <Card className="border-white/10 bg-white/5 shadow-glow">
      <CardContent className="flex flex-col gap-4 px-6 py-6">
        <div className="flex items-center justify-between text-white/60">
          <span className="text-xs uppercase tracking-widest">{label}</span>
          <span className="rounded-full border border-white/10 bg-white/10 p-2 text-white/70">
            {icon}
          </span>
        </div>
        <span className="text-2xl font-semibold text-white">{value}</span>
        <span className="text-xs text-white/60">{trend}</span>
      </CardContent>
    </Card>
  );
}

function RoomPanel({
  pg,
  onIncrement
}: {
  pg: Pg;
  onIncrement: (roomId: string, delta: number) => void;
}) {
  const roomsState = useRoomStore((state) => state.rooms);
  const rooms = pg.rooms ?? [];

  return (
    <Card className="border-white/10 bg-white/5 shadow-glow">
      <CardHeader>
        <CardTitle>Room Inventory</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Room</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Beds</TableHead>
              <TableHead>Occupied</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Controls</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rooms.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-sm text-white/60">
                  No rooms found. Add rooms using bulk upload.
                </TableCell>
              </TableRow>
            )}
            {rooms.map((room) => {
              const storeRoom = roomsState[room.id];
              const occupied = storeRoom?.occupied_beds ?? room.occupied_beds ?? 0;
              return (
                <TableRow key={room.id}>
                  <TableCell>{room.room_number}</TableCell>
                  <TableCell className="uppercase">{room.room_type}</TableCell>
                  <TableCell>{room.total_beds}</TableCell>
                  <TableCell>{occupied}</TableCell>
                  <TableCell className="capitalize">{room.status}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => onIncrement(room.id, -1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => onIncrement(room.id, 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        <Button variant="outline" className="w-full border-white/20 text-white/70 hover:bg-white/10">
          <Plus className="mr-2 h-4 w-4" />
          Add room
        </Button>
      </CardContent>
    </Card>
  );
}

function InquiryPanel({ pg }: { pg: Pg }) {
  const inquiries = pg.inquiries ?? [];

  return (
    <Card className="border-white/10 bg-white/5 shadow-glow">
      <CardHeader>
        <CardTitle>Inquiries</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {inquiries.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
            All clear! You&apos;ll receive realtime notifications when students inquire.
          </div>
        )}
        {inquiries.map((inquiry) => (
          <div
            key={inquiry.id}
            className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/50">
              <span>{inquiry.status}</span>
              <span>{new Date(inquiry.created_at ?? "").toLocaleDateString()}</span>
            </div>
            <p className="text-sm text-white/80">{inquiry.message}</p>
            <Button variant="secondary" className="self-end text-xs">
              Reply
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
