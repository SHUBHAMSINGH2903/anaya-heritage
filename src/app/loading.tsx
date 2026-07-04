export default function Loading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-ivory">
      <div className="flex flex-col items-center gap-4">
        <span className="relative inline-flex w-14 h-14">
          <span className="absolute inset-0 rounded-full border border-charcoal/10" />
          <span className="absolute inset-0 rounded-full border-t border-gold animate-spin" />
        </span>
        <span className="text-[10px] tracking-[0.4em] uppercase text-charcoal/45">
          Loading the atelier…
        </span>
      </div>
    </div>
  );
}
