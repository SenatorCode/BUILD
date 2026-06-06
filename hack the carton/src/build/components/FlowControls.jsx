import { ArrowLeft, ArrowRight } from "lucide-react";
import { useWorkspace } from "../useWorkspace";

export default function FlowControls() {
  const { activeStep, setActiveStep } = useWorkspace();

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
      <button
        type="button"
        onClick={() => setActiveStep((step) => Math.max(1, step - 1))}
        className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:border-slate-500"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="text-sm text-slate-400">Step {activeStep} of 4</div>

      <button
        type="button"
        onClick={() => setActiveStep((step) => Math.min(4, step + 1))}
        className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
      >
        Next <ArrowRight size={16} />
      </button>
    </div>
  );
}
