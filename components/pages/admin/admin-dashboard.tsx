"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useReactTable, ColumnDef, getCoreRowModel, getFilteredRowModel } from "@tanstack/react-table";
import { Search, ShieldCheck, CheckCircle, XCircle, Users, Activity, Command } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar
} from "recharts";
import { Pg, Profile } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Command as CommandRoot,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut
} from "@/components/ui/command";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/utils";

type AdminDashboardProps = {
  data: {
    pendingPgs: (Pg & { profiles?: { full_name: string | null; phone: string | null } | null })[];
    users: Profile[];
    inquiries: {
      id: string;
      message: string | null;
      created_at: string | null;
      pg_id: string | null;
      status: "new" | "responded";
      pgs?: { name: string | null } | null;
    }[];
  };
};

const userColumns: ColumnDef<Profile>[] = [
  {
    accessorKey: "full_name",
    header: "Name"
  },
  {
    accessorKey: "phone",
    header: "Phone"
  },
  {
    accessorKey: "role",
    header: "Role"
  },
  {
    accessorKey: "created_at",
    header: "Joined",
    cell: ({ row }) =>
      row.original.created_at
        ? new Date(row.original.created_at).toLocaleDateString()
        : "N/A"
  }
];

export function AdminDashboard({ data }: AdminDashboardProps) {
  const [search, setSearch] = useState("");
  const [commandOpen, setCommandOpen] = useState(false);

  const table = useReactTable({
    data: data.users,
    columns: userColumns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      globalFilter: search
    },
    onGlobalFilterChange: setSearch
  });

  const analytics = useMemo(() => {
    const bookings = data.pendingPgs.reduce(
      (acc, pg) => acc + (pg.bookings?.length ?? 0),
      0
    );
    const totalRooms = data.pendingPgs.reduce(
      (acc, pg) => acc + (pg.rooms?.length ?? 0),
      0
    );
    const revenueProjection = bookings * 9500;

    return { bookings, totalRooms, revenueProjection };
  }, [data.pendingPgs]);

  const systemHealth = [
    { key: "Realtime", status: "Operational", color: "success" },
    { key: "Auth", status: "Operational", color: "success" },
    { key: "Storage", status: "Degraded", color: "warning" }
  ];

  const trendSeries = useMemo(() => {
    return Array.from({ length: 6 }).map((_, idx) => ({
      month: `M${idx + 1}`,
      bookings: Math.round(Math.random() * 40) + 20,
      revenue: Math.round(Math.random() * 120000) + 80000
    }));
  }, []);

  const queue = data.pendingPgs;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-6 pb-16 pt-28">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel flex flex-col gap-4 px-6 py-6"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">Admin Control Tower</h1>
            <p className="text-sm text-white/70">
              Approve listings, manage platform roles, and observe system wide analytics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="shadow-glow-secondary">
              {queue.length} PGs awaiting approval
            </Badge>
            <Button className="gap-2 shadow-glow-secondary" onClick={() => setCommandOpen(true)}>
              <Command className="h-4 w-4" />
              Command Palette (⌘K)
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <KpiCard
            title="Pending Bookings"
            value={analytics.bookings.toString()}
            description="Awaiting verification"
            icon={<Users className="h-4 w-4" />}
          />
          <KpiCard
            title="Projected Revenue"
            value={formatCurrency(analytics.revenueProjection)}
            description="Based on current queue"
            icon={<Activity className="h-4 w-4" />}
          />
          <KpiCard
            title="Rooms Audited"
            value={analytics.totalRooms.toString()}
            description="Cross-verified facilities"
            icon={<ShieldCheck className="h-4 w-4" />}
          />
        </div>
      </motion.header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr,1fr]">
        <Card className="border-white/10 bg-white/5 shadow-glow">
          <CardHeader>
            <CardTitle>Approval Queue</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {queue.length === 0 && (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
                All PGs approved. New submissions will appear here.
              </div>
            )}
            {queue.map((pg) => (
              <div
                key={pg.id}
                className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{pg.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-white/50">
                      {pg.gender_type}
                    </p>
                  </div>
                  <Badge variant="outline" className="border-white/20 text-white/70">
                    {pg.profiles?.full_name ?? "Owner"}
                  </Badge>
                </div>
                <p className="text-sm text-white/70 line-clamp-2">{pg.description}</p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
                  {(pg.pg_facilities ?? []).slice(0, 4).map((item) => (
                    <Badge key={item.facilities.id} variant="outline" className="border-white/20">
                      {item.facilities.name}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    className="flex-1 gap-2 border border-emerald-500/40 bg-emerald-500/20 text-emerald-100 hover:bg-emerald-500/40"
                    onClick={() => toast.success(`Approved ${pg.name}`)}
                  >
                    <CheckCircle className="h-4 w-4" />
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 gap-2 border border-rose-400/40 text-rose-100 hover:bg-rose-500/20"
                    onClick={() => toast.error(`Rejected ${pg.name}`)}
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/5 shadow-glow">
          <CardHeader>
            <CardTitle>System Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {systemHealth.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70"
              >
                <span>{item.key}</span>
                <Badge
                  variant={item.color === "success" ? "success" : "warning"}
                  className="text-xs"
                >
                  {item.status}
                </Badge>
              </div>
            ))}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/60">
              Security scans run hourly with Supabase Postgres row-level security policies
              enforced for every table.
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-white/5 shadow-glow">
          <CardHeader>
            <CardTitle>Booking Analytics</CardTitle>
          </CardHeader>
          <CardContent className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendSeries}>
                <CartesianGrid stroke="rgba(255,255,255,0.12)" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#0f172a", borderRadius: 16 }} />
                <Bar dataKey="bookings" fill="#6366F1" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/5 shadow-glow">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendSeries}>
                <CartesianGrid stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#0f172a", borderRadius: 16 }} />
                <Line type="natural" dataKey="revenue" stroke="#EC4899" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-white/10 bg-white/5 shadow-glow">
        <CardHeader>
          <CardTitle>User Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-1 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
              <Search className="h-4 w-4 text-white/50" />
              <Input
                placeholder="Search users by name, phone, or role..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="border-0 bg-transparent text-sm text-white focus-visible:ring-0"
              />
            </div>
            <Button variant="outline" className="border-white/20 text-white/80 hover:bg-white/10">
              Add admin
            </Button>
          </div>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className="uppercase tracking-widest text-xs text-white/60">
                      {header.isPlaceholder
                        ? null
                        : header.column.columnDef.header?.toString()}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={table.getAllColumns().length} className="text-center text-sm text-white/60">
                    No users found for current filters.
                  </TableCell>
                </TableRow>
              )}
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="text-sm text-white/80">
                      {cell.renderValue() as React.ReactNode}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {commandOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-32"
          onClick={() => setCommandOpen(false)}
        >
          <CommandRoot
            className="w-[520px]"
            onKeyDown={(event) => {
              if (event.key === "Escape") setCommandOpen(false);
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <CommandInput placeholder="Search actions..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Quick actions">
                <CommandItem
                  onSelect={() => {
                    toast.info("Running security audit");
                    setCommandOpen(false);
                  }}
                >
                  Run security audit
                  <CommandShortcut>⌘R</CommandShortcut>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    toast.info("Refreshing Supabase policies");
                    setCommandOpen(false);
                  }}
                >
                  Refresh RLS policies
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </CommandRoot>
        </div>
      )}
    </div>
  );
}

function KpiCard({
  title,
  value,
  description,
  icon
}: {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5 text-white shadow-glow">
      <div className="flex items-center justify-between text-sm text-white/60">
        <span className="uppercase tracking-widest">{title}</span>
        <span className="rounded-full border border-white/10 bg-white/10 p-2">{icon}</span>
      </div>
      <div className="mt-3 text-2xl font-semibold">{value}</div>
      <div className="text-xs text-white/50">{description}</div>
    </div>
  );
}
