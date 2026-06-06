import { LayoutGrid } from "lucide-react";
import { useWorkspace } from "../useWorkspace";

export default function StepOne() {
  const { presets, selectPreset, activePreset } = useWorkspace();

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Step 1
          </p>
          <h2 className="mt-1 text-lg font-semibold text-white">
            Choose a project preset
          </h2>
        </div>
        <LayoutGrid size={18} className="text-cyan-300" />
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        {Object.keys(presets).map((presetId) => {
          const preset = presets[presetId];
          const active = activePreset === presetId;

          return (
            <button
              key={presetId}
              type="button"
              onClick={() => selectPreset(presetId)}
              className={`rounded-2xl border p-4 text-left transition ${active ? "border-cyan-400 bg-cyan-400/10" : "border-slate-800 bg-slate-950/70 hover:border-slate-700"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
                    Project preset
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-50">
                    {preset.name}
                  </h3>
                </div>
                <div className="rounded-full border border-slate-700 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {active ? "Selected" : "Choose"}
                </div>
              </div>
              <p className="mt-2 text-sm text-slate-400">{preset.subtitle}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span>{preset.area.toLocaleString()} ft²</span>
                <span>{preset.rooms.length} rooms</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
