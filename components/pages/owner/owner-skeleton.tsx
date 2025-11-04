export function OwnerSkeleton() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-6 pb-16 pt-28">
      <div className="h-40 rounded-3xl bg-white/10" />
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 grid gap-4 md:col-span-9">
          <div className="h-64 rounded-3xl bg-white/10" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="h-48 rounded-3xl bg-white/10" />
            <div className="h-48 rounded-3xl bg-white/10" />
          </div>
        </div>
        <div className="col-span-12 md:col-span-3">
          <div className="h-full rounded-3xl bg-white/10" />
        </div>
      </div>
    </div>
  );
}
