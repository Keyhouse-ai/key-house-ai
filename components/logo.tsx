export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white shadow-soft">
        K
      </span>
      {!compact && (
        <span className="text-sm font-semibold tracking-tight text-slate-800">
          Key House AI
        </span>
      )}
    </div>
  );
}
