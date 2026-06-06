import { Sparkles } from "lucide-react";
import { useWorkspace } from "../useWorkspace";

export default function StepThree() {
  const { preset, placedElements, tier, viewMode, setTier, setViewMode } =
    useWorkspace();

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
            Step 3
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-50">
            Preview in 3D
          </h2>
        </div>
        <div className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300">
          {viewMode === "split"
            ? "Split"
            : viewMode === "2d"
              ? "2D only"
              : "3D only"}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-200">
            <Sparkles size={16} className="text-violet-300" /> 3D morph
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.25),transparent_45%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(2,6,23,1))]">
            <div
              className={`absolute left-1/2 top-1/2 h-36 w-56 -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-slate-600 ${tier === "premium" ? "bg-linear-to-br from-stone-200 via-stone-400 to-stone-700" : "bg-slate-700"}`}
              style={{
                transform: "perspective(900px) rotateX(62deg) rotateZ(-45deg)",
              }}
            />
            <div
              className={`absolute left-[18%] top-[30%] h-24 w-24 rounded-3xl border border-slate-600 ${tier === "premium" ? "bg-linear-to-br from-white via-slate-300 to-slate-600" : "bg-slate-600"}`}
              style={{
                transform: "perspective(900px) rotateX(62deg) rotateZ(-45deg)",
              }}
            />
            <div
              className={`absolute right-[15%] top-[35%] h-20 w-20 rounded-3xl border border-slate-600 ${tier === "premium" ? "bg-linear-to-br from-amber-100 via-stone-300 to-stone-700" : "bg-slate-600"}`}
              style={{
                transform: "perspective(900px) rotateX(62deg) rotateZ(-45deg)",
              }}
            />
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-200">
              Render tier
            </span>
            <div className="inline-flex rounded-full border border-slate-700 bg-slate-900 p-1 text-xs">
              {["free", "premium"].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTier(value)}
                  className={`rounded-full px-3 py-1 font-semibold transition ${tier === value ? "bg-cyan-400 text-slate-950" : "text-slate-400"}`}
                >
                  {value === "free" ? "BUILD FREE" : "BUILD PREMIUM"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {["split", "2d", "3d"].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                className={`rounded-2xl border px-3 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition ${viewMode === mode ? "border-cyan-400 bg-cyan-400/10 text-cyan-200" : "border-slate-800 bg-slate-900/60 text-slate-400"}`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3 text-sm text-slate-300">
            {tier === "premium"
              ? "Premium adds stone facades, wood flooring, foliage, and stronger shadows."
              : "Free uses flat geometry and base textures for fast sharing."}
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3 text-sm text-slate-300">
            {preset.name} currently has {preset.rooms.length} rooms and{" "}
            {placedElements.length} placed elements.
          </div>
        </div>
      </div>
    </section>
  );
}
