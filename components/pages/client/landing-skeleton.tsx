import { Card } from "@/components/ui/card";

export function LandingSkeleton() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-6 pb-16 pt-28">
      <div className="glass-panel h-40 animate-pulse" />
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-4">
          <Card className="h-[480px] animate-pulse bg-white/10" />
        </div>
        <div className="col-span-12 grid gap-6 md:col-span-8">
          <Card className="h-64 animate-pulse bg-white/10" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <Card key={index} className="h-60 animate-pulse bg-white/10" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
