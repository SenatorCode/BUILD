import { Sparkles } from "lucide-react";
import { useWorkspace } from "../useWorkspace";

export default function AppHeader() {
  const { preset, summary } = useWorkspace();

  return (
    <header className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-2xl shadow-slate-950/40">
      <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-200">
        Microsoft Build 2026 • Ibadan Localhost • AgentCamp
      </div>
      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
        <Sparkles size={14} /> BUILD
      </div>
      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-[-0.04em] text-white md:text-5xl">
            A simple AI flow for turning building ideas into engineer-ready
            plans
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            BUILD helps designers move from a preset project to a measured
            blueprint, a quick 3D preview, and a clean handover sheet.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:w-md">
          <StatCard label="Preset" value={preset.name} />
          <StatCard label="Rooms" value={summary.roomCount} />
          <StatCard label="Elements" value={summary.elementCount} />
        </div>
      </div>
    </header>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
        {label}
      </p>
      <div className="mt-2 text-xl font-bold text-slate-50">{value}</div>
    </div>
  );
}
