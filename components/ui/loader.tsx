export function Loader({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-sm font-semibold text-slate-500 dark:text-slate-300" role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-electric border-t-transparent" />
      <span>{label}</span>
    </div>
  );
}
