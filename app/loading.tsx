import { Icon, icons } from "@/components/Icons";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_60%)]"
      />
      <div className="relative flex flex-col items-center gap-4 animate-pulse">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/20 to-white/[0.05] border border-white/10 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.08)]">
          <Icon d={icons.sparkle} className="w-5 h-5 text-white/85" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-white/85">
          Qunoka Labs
        </h1>
        <p className="text-[11px] text-white/30 uppercase tracking-[0.2em]">
          Loading
        </p>
      </div>
    </div>
  );
}
