import { Building2, Download } from "lucide-react";
import { useWorkspace } from "../useWorkspace";

function currency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function StepFour() {
  const { handleExport, preset, summary, tier } = useWorkspace();

  return (
    <section className="rounded-3xl border border-cyan-400/20 bg-[linear-gradient(180deg,rgba(8,47,73,0.95),rgba(7,89,133,0.55))] p-4 text-cyan-50">
      <div className="flex items-center justify-between gap-3 border-b border-cyan-200/10 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
            Step 4
          </p>
          <h2 className="mt-1 text-lg font-semibold text-white">
            Export the handover
          </h2>
        </div>
        <Building2 size={18} className="text-cyan-200" />
      </div>

      <div className="mt-4 rounded-2xl border border-cyan-200/15 bg-cyan-950/20 p-4">
        <div className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">
          BUILD by OMA Tech
        </div>
        <div className="mt-1 text-xl font-semibold">{preset.name}</div>
        <div className="mt-1 text-sm text-cyan-100/80">
          Communicating designers' thoughts to engineers through intelligent
          agents.
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-cyan-200/15 bg-cyan-950/20 p-3">
          <div className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">
            Area
          </div>
          <div className="mt-1 text-2xl font-bold">
            {summary.totalArea.toLocaleString()} ft²
          </div>
        </div>
        <div className="rounded-2xl border border-cyan-200/15 bg-cyan-950/20 p-3">
          <div className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">
            Estimate
          </div>
          <div className="mt-1 text-2xl font-bold">
            {currency(summary.estimate)}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-cyan-200/15 bg-cyan-950/20 p-3 text-sm text-cyan-50/90">
        Render tier: {tier === "premium" ? "BUILD PREMIUM" : "BUILD FREE"}
      </div>

      <button
        type="button"
        onClick={handleExport}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
      >
        <Download size={18} /> Export to PDF
      </button>
    </section>
  );
}
