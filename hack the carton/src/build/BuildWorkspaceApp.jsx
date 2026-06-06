import AppHeader from "./components/AppHeader";
import FlowControls from "./components/FlowControls";
import StepFour from "./steps/StepFour";
import StepOne from "./steps/StepOne";
import StepThree from "./steps/StepThree";
import StepTwo from "./steps/StepTwo";
import { WorkspaceProvider } from "./WorkspaceProvider";
import { useWorkspace } from "./useWorkspace";
import { workflowSteps } from "./workspaceData";

function DemoProgress() {
  const { activeStep } = useWorkspace();
  const current = workflowSteps.find((step) => step.id === activeStep);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Current step
          </p>
          <div className="mt-1 text-lg font-semibold text-white">
            {current?.title}
          </div>
        </div>
        <div className="text-sm text-slate-400">{activeStep}/4</div>
      </div>
      <div className="mt-3 h-2 rounded-full bg-slate-800">
        <div
          className="h-2 rounded-full bg-cyan-400 transition-all"
          style={{ width: `${(activeStep / 4) * 100}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-slate-400">{current?.helper}</p>
    </div>
  );
}

function ScreenRouter() {
  const { activeStep } = useWorkspace();

  return (
    <div className="space-y-6">
      <DemoProgress />
      <FlowControls />
      {activeStep === 1 && <StepOne />}
      {activeStep === 2 && <StepTwo />}
      {activeStep === 3 && <StepThree />}
      {activeStep === 4 && <StepFour />}
    </div>
  );
}

export default function BuildWorkspaceApp() {
  return (
    <WorkspaceProvider>
      <main className="min-h-screen px-4 py-6 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <AppHeader />
          <ScreenRouter />
        </div>
      </main>
    </WorkspaceProvider>
  );
}
