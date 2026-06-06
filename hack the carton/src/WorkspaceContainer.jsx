import { createContext, useContext, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Building2,
  Download,
  DoorOpen,
  LayoutGrid,
  Sparkles,
  Wind,
} from "lucide-react";

const WorkspaceContext = createContext(null);

const presets = {
  house: {
    id: "house",
    name: "Planned House",
    subtitle: "2-Bedroom, 12′ × 30′",
    footprint: { widthFt: 12, depthFt: 30 },
    area: 360,
    rooms: [
      { id: "living", name: "Living", widthFt: 12, depthFt: 10.5, x: 0, y: 0 },
      {
        id: "kitchen",
        name: "Kitchen",
        widthFt: 12,
        depthFt: 6.5,
        x: 0,
        y: 10.5,
      },
      { id: "bed1", name: "Bedroom A", widthFt: 6, depthFt: 6.5, x: 0, y: 17 },
      { id: "bed2", name: "Bedroom B", widthFt: 6, depthFt: 6.5, x: 6, y: 17 },
      { id: "bath", name: "Bath", widthFt: 6, depthFt: 6, x: 6, y: 23.5 },
    ],
    agentNotes: [
      "Layout Agent: 5 zones measured for compact housing.",
      "Estimate Agent: small-lot budget model loaded.",
      "Handover Agent: ready for quick engineering review.",
    ],
  },
  duplex: {
    id: "duplex",
    name: "Planned Duplex Suite",
    subtitle: "Executive duplex, 36′ × 36′",
    footprint: { widthFt: 36, depthFt: 36 },
    area: 1296,
    rooms: [
      { id: "foyer", name: "Foyer", widthFt: 12, depthFt: 9, x: 0, y: 0 },
      { id: "lounge", name: "Lounge", widthFt: 24, depthFt: 18, x: 12, y: 0 },
      { id: "kitchen", name: "Kitchen", widthFt: 18, depthFt: 9, x: 0, y: 9 },
      { id: "study", name: "Study", widthFt: 12, depthFt: 9, x: 18, y: 18 },
      {
        id: "suite",
        name: "Master Suite",
        widthFt: 18,
        depthFt: 18,
        x: 0,
        y: 18,
      },
      { id: "terrace", name: "Terrace", widthFt: 18, depthFt: 9, x: 18, y: 27 },
    ],
    agentNotes: [
      "Layout Agent: duplex circulation mapped.",
      "Estimate Agent: investor-friendly cost model loaded.",
      "Morph Engine: split-view demo ready.",
    ],
  },
  hotel: {
    id: "hotel",
    name: "Planned Hotel",
    subtitle: "Hospitality block, 144′ × 72′",
    footprint: { widthFt: 144, depthFt: 72 },
    area: 10368,
    rooms: [
      { id: "lobby", name: "Lobby", widthFt: 72, depthFt: 24, x: 0, y: 0 },
      { id: "dining", name: "Dining", widthFt: 72, depthFt: 24, x: 72, y: 0 },
      {
        id: "rooms1",
        name: "Guest Wing A",
        widthFt: 48,
        depthFt: 24,
        x: 0,
        y: 24,
      },
      {
        id: "rooms2",
        name: "Guest Wing B",
        widthFt: 48,
        depthFt: 24,
        x: 48,
        y: 24,
      },
      {
        id: "rooms3",
        name: "Guest Wing C",
        widthFt: 48,
        depthFt: 24,
        x: 96,
        y: 24,
      },
      {
        id: "spa",
        name: "Spa + Services",
        widthFt: 72,
        depthFt: 24,
        x: 0,
        y: 48,
      },
      {
        id: "back",
        name: "Back-of-House",
        widthFt: 72,
        depthFt: 24,
        x: 72,
        y: 48,
      },
    ],
    agentNotes: [
      "Layout Agent: hotel zoning mapped by public/private bands.",
      "Estimate Agent: premium hospitality cost model loaded.",
      "Cloud Sync Agent: collaboration-ready handoff prepared.",
    ],
  },
};

const tools = [
  { id: "wall", label: "Wall", icon: Box, size: '24" × 96"' },
  { id: "door", label: "Door", icon: DoorOpen, size: '36" × 84"' },
  { id: "window", label: "Window", icon: Wind, size: '48" × 48"' },
];

const workflowSteps = [
  {
    id: 1,
    title: "Start a project",
    helper: "Pick a preset building type so the agents know the footprint.",
  },
  {
    id: 2,
    title: "Build the blueprint",
    helper: "Select a tool, then click or drop it onto the grid.",
  },
  {
    id: 3,
    title: "See the 3D morph",
    helper: "Switch between free and premium render styles.",
  },
  {
    id: 4,
    title: "Export the handover",
    helper: "Review the summary and print the engineering sheet.",
  },
];

function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("Workspace context is missing");
  return value;
}

function formatFeet(ft) {
  const feet = Math.floor(ft);
  const inches = Math.round((ft - feet) * 12);
  return `${feet}′${String(inches).padStart(2, "0")}″`;
}

function roomLabel(room) {
  return `${formatFeet(room.widthFt)} × ${formatFeet(room.depthFt)}`;
}

function currency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function WorkspaceProvider({ children }) {
  const [activeStep, setActiveStep] = useState(1);
  const [activePreset, setActivePreset] = useState("house");
  const [activeTool, setActiveTool] = useState("wall");
  const [tier, setTier] = useState("premium");
  const [viewMode, setViewMode] = useState("split");
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [placedElements, setPlacedElements] = useState([
    { id: "seed-door", type: "door", x: 22, y: 56 },
    { id: "seed-window", type: "window", x: 62, y: 18 },
  ]);
  const [agentFeed, setAgentFeed] = useState([
    "Agents are standing by.",
    "Layout Agent will measure the selected preset.",
    "Estimate Agent will update cost as you place elements.",
  ]);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const preset = presets[activePreset];

  const estimate = useMemo(() => {
    const rate = tier === "premium" ? 92 : 64;
    return Math.round(preset.area * rate);
  }, [preset.area, tier]);

  const summary = useMemo(() => {
    const roomCount = preset.rooms.length;
    const elementCount = placedElements.length;
    const perimeter = 2 * (preset.footprint.widthFt + preset.footprint.depthFt);

    return {
      roomCount,
      elementCount,
      perimeter,
      totalArea: preset.area,
      estimate,
    };
  }, [
    estimate,
    placedElements.length,
    preset.area,
    preset.footprint.depthFt,
    preset.footprint.widthFt,
    preset.rooms.length,
  ]);

  function pushAgentLog(message) {
    setAgentFeed((current) => [message, ...current].slice(0, 5));
  }

  function selectPreset(nextPreset) {
    setActivePreset(nextPreset);
    setActiveStep(2);
    setPlacedElements((current) => current.slice(0, 2));
    pushAgentLog(
      `Preset changed to ${presets[nextPreset].name}. Layout Agent recalculated the envelope.`,
    );
  }

  function placeElement(type, x, y) {
    const tool = tools.find((item) => item.id === type) ?? tools[0];
    const nextId = `${type}-${Date.now()}`;
    setPlacedElements((current) => [
      ...current,
      { id: nextId, type: tool.id, x, y },
    ]);
    setSelectedElementId(nextId);
    pushAgentLog(
      `${tool.label} placed. Estimate Agent updated the material count.`,
    );
  }

  function selectElement(elementId) {
    setSelectedElementId(elementId);
    const selected = placedElements.find((element) => element.id === elementId);
    if (selected) {
      pushAgentLog(
        `Selected ${selected.type}. You can delete it from the canvas.`,
      );
    }
  }

  function deleteElement(elementId) {
    const target = placedElements.find((element) => element.id === elementId);
    if (!target) return;

    setPlacedElements((current) =>
      current.filter((element) => element.id !== elementId),
    );
    setSelectedElementId((current) => (current === elementId ? null : current));
    pushAgentLog(`Deleted ${target.type}. Layout Agent refreshed the canvas.`);
  }

  function handleToolDragStart(event, toolId) {
    event.dataTransfer.setData("text/plain", toolId);
    event.dataTransfer.effectAllowed = "copy";
    setActiveTool(toolId);
  }

  function handleCanvasMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  }

  function handleCanvasDrop(event) {
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const toolId = event.dataTransfer.getData("text/plain") || activeTool;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    placeElement(toolId, x, y);
  }

  function handleCanvasClick(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSelectedElementId(null);
    placeElement(activeTool, x, y);
  }

  function handleExport() {
    pushAgentLog("Engineering handover sheet opened for PDF export.");
    window.print();
  }

  const value = {
    activeStep,
    activePreset,
    activeTool,
    agentFeed,
    estimate,
    handleCanvasClick,
    handleCanvasDrop,
    handleCanvasMove,
    handleExport,
    handleToolDragStart,
    deleteElement,
    placeElement,
    selectElement,
    pointer,
    preset,
    presets,
    roomLabel,
    selectPreset,
    setActiveStep,
    setActiveTool,
    setTier,
    setViewMode,
    summary,
    tier,
    tools,
    viewMode,
    selectedElementId,
    placedElements,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

function StepPill({ step }) {
  const { activeStep } = useWorkspace();
  const active = activeStep === step.id;

  return (
    <div
      className={`rounded-2xl border p-4 transition ${active ? "border-cyan-400 bg-cyan-400/10" : "border-slate-800 bg-slate-950/70"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">
            Step {step.id}
          </p>
          <h3 className="mt-1 text-sm font-semibold text-slate-50">
            {step.title}
          </h3>
        </div>
        <div
          className={`h-3 w-3 rounded-full ${active ? "bg-cyan-400" : "bg-slate-600"}`}
        />
      </div>
      <p className="mt-2 text-sm text-slate-400">{step.helper}</p>
    </div>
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

function PresetCard({ presetId }) {
  const { activePreset, selectPreset, presets } = useWorkspace();
  const preset = presets[presetId];
  const active = activePreset === presetId;

  return (
    <button
      type="button"
      onClick={() => selectPreset(presetId)}
      className={`w-full rounded-2xl border p-4 text-left transition ${active ? "border-cyan-400 bg-cyan-400/10" : "border-slate-800 bg-slate-950/70 hover:border-slate-700"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
            Project preset
          </p>
          <h4 className="mt-1 text-lg font-semibold text-slate-50">
            {preset.name}
          </h4>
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
}

function ToolboxItem({ tool }) {
  const { activeTool, handleToolDragStart, setActiveTool } = useWorkspace();
  const Icon = tool.icon;
  const active = activeTool === tool.id;

  return (
    <div
      draggable
      onDragStart={(event) => handleToolDragStart(event, tool.id)}
      onClick={() => setActiveTool(tool.id)}
      className={`cursor-grab rounded-2xl border p-3 transition ${active ? "border-cyan-400 bg-cyan-400/10" : "border-slate-800 bg-slate-950/70"}`}
    >
      <div className="flex items-center gap-3">
        <div className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-cyan-300">
          <Icon size={18} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-slate-50">{tool.label}</p>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
              {tool.size}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Click or drag to place on the canvas.
          </p>
        </div>
      </div>
    </div>
  );
}

function AgentFeed() {
  const { agentFeed } = useWorkspace();

  return (
    <div className="space-y-2">
      {agentFeed.map((item, index) => (
        <div
          key={`${index}-${item}`}
          className="rounded-2xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-sm text-slate-300"
        >
          {item}
        </div>
      ))}
    </div>
  );
}

function BlueprintCanvas() {
  const {
    activePreset,
    deleteElement,
    handleCanvasClick,
    handleCanvasDrop,
    handleCanvasMove,
    placedElements,
    pointer,
    preset,
    selectElement,
    selectedElementId,
    roomLabel,
  } = useWorkspace();

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
            Step 2
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-50">
            Blueprint canvas
          </h3>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <LayoutGrid size={16} className="text-cyan-300" />
          {preset.name}
        </div>
      </div>

      <div
        onClick={handleCanvasClick}
        onDrop={handleCanvasDrop}
        onDragOver={(event) => event.preventDefault()}
        onMouseMove={handleCanvasMove}
        className="relative mt-4 min-h-112 cursor-crosshair overflow-hidden rounded-2xl border border-cyan-400/20 bg-[linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px)] bg-size-[28px_28px]"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <rect
            x="3"
            y="3"
            width="94"
            height="94"
            rx="4"
            fill="rgba(2, 6, 23, 0.65)"
            stroke="rgba(56,189,248,0.35)"
            strokeWidth="0.6"
          />

          {preset.rooms.map((room) => (
            <g key={room.id}>
              <rect
                x={room.x}
                y={room.y}
                width={room.widthFt * (100 / preset.footprint.widthFt)}
                height={room.depthFt * (100 / preset.footprint.depthFt)}
                fill="rgba(14, 165, 233, 0.12)"
                stroke="rgba(125, 211, 252, 0.8)"
                strokeWidth="0.4"
              />
              <text
                x={room.x + 1.2}
                y={room.y + 3.2}
                fill="#e2e8f0"
                fontSize="1.8"
                fontWeight="700"
              >
                {room.name}
              </text>
              <text
                x={room.x + 1.2}
                y={room.y + 5.9}
                fill="#7dd3fc"
                fontSize="1.2"
                fontWeight="600"
              >
                {roomLabel(room)}
              </text>
            </g>
          ))}

          {placedElements.map((element, index) => (
            <g
              key={element.id}
              transform={`translate(${element.x}, ${element.y})`}
              onClick={(event) => {
                event.stopPropagation();
                selectElement(element.id);
              }}
              onDoubleClick={(event) => {
                event.stopPropagation();
                deleteElement(element.id);
              }}
              style={{ cursor: "pointer" }}
            >
              <rect
                x="-2.7"
                y="-2.7"
                width="5.4"
                height="5.4"
                rx="1.4"
                fill={
                  selectedElementId === element.id
                    ? "rgba(34,211,238,0.2)"
                    : "transparent"
                }
                stroke={
                  selectedElementId === element.id ? "#22d3ee" : "transparent"
                }
                strokeWidth="0.2"
              />
              <circle
                cx="0"
                cy="0"
                r="1.2"
                fill={
                  element.type === "door"
                    ? "#f59e0b"
                    : element.type === "window"
                      ? "#60a5fa"
                      : "#22d3ee"
                }
              />
              <text x="2" y="0.6" fill="#f8fafc" fontSize="1.1">
                {element.type}
              </text>
              <text x="2" y="2.2" fill="#94a3b8" fontSize="0.9">
                #{index + 1}
              </text>
            </g>
          ))}
        </svg>

        <div className="absolute left-4 top-4 rounded-2xl border border-cyan-400/20 bg-slate-950/85 px-3 py-2 text-xs text-slate-300 backdrop-blur">
          Layout Agent measuring the selected preset.
        </div>

        {selectedElementId && (
          <button
            type="button"
            onClick={() => deleteElement(selectedElementId)}
            className="absolute right-4 top-4 rounded-full border border-rose-400/40 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25"
          >
            Delete selected
          </button>
        )}

        <div className="absolute inset-x-4 bottom-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-700 bg-slate-950/85 px-3 py-2 text-sm text-slate-300 backdrop-blur">
            <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Cursor
            </div>
            <div className="mt-1 font-semibold text-cyan-200">
              {pointer.x.toFixed(1)} / {pointer.y.toFixed(1)}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950/85 px-3 py-2 text-sm text-slate-300 backdrop-blur">
            <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Preset
            </div>
            <div className="mt-1 font-semibold text-cyan-200">
              {activePreset.toUpperCase()}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-950/85 px-3 py-2 text-sm text-slate-300 backdrop-blur">
            <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Elements
            </div>
            <div className="mt-1 font-semibold text-cyan-200">
              {placedElements.length}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Tip: click an added wall or door to select it, then double-click or use
        the delete button.
      </p>
    </div>
  );
}

function ThreeDPreview() {
  const { preset, placedElements, tier, viewMode, setTier, setViewMode } =
    useWorkspace();

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
            Step 3
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-50">
            2D to 3D preview
          </h3>
        </div>
        <div className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300">
          {viewMode === "split"
            ? "Split"
            : viewMode === "2d"
              ? "2D only"
              : "3D only"}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setViewMode("split")}
          className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${viewMode === "split" ? "border-cyan-400 bg-cyan-400/10 text-cyan-200" : "border-slate-800 bg-slate-900/60 text-slate-300"}`}
        >
          Split view
          <span className="block text-xs font-normal text-slate-400">
            Show blueprint and 3D together.
          </span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode("3d")}
          className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${viewMode === "3d" ? "border-cyan-400 bg-cyan-400/10 text-cyan-200" : "border-slate-800 bg-slate-900/60 text-slate-300"}`}
        >
          3D only
          <span className="block text-xs font-normal text-slate-400">
            Focus on the morph engine.
          </span>
        </button>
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
    </div>
  );
}

function ExportSheet() {
  const { handleExport, preset, summary, tier } = useWorkspace();

  return (
    <div className="rounded-3xl border border-cyan-400/20 bg-[linear-gradient(180deg,rgba(8,47,73,0.95),rgba(7,89,133,0.55))] p-4 text-cyan-50">
      <div className="flex items-center justify-between gap-3 border-b border-cyan-200/10 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
            Step 4
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white">
            Engineering handover
          </h3>
        </div>
        <Building2 size={18} className="text-cyan-200" />
      </div>

      <div className="mt-4 rounded-2xl border border-cyan-200/15 bg-cyan-950/20 p-4">
        <div className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">
          BUILD by OMA Tech
        </div>
        <div className="mt-1 text-xl font-semibold">{preset.name}</div>
        <div className="mt-1 text-sm text-cyan-100/80">
          Communicating designers&apos; thoughts to engineers through
          intelligent agents.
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
    </div>
  );
}

function FlowControls() {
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

function WorkspaceShell() {
  const { activeStep, activePreset, presets, summary, tools, setActiveStep } =
    useWorkspace();

  return (
    <main className="min-h-screen px-4 py-6 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-2xl shadow-slate-950/40">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-200">
                Microsoft Build 2026 • Ibadan Localhost • AgentCamp
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
                <Sparkles size={14} /> BUILD
              </div>
              <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white md:text-5xl">
                A simple AI flow for turning building ideas into engineer-ready
                plans
              </h1>
              <p className="mt-3 max-w-3xl text-base text-slate-300">
                BUILD helps designers move from a preset project to a measured
                blueprint, a quick 3D preview, and a clean handover sheet. The
                demo is intentionally guided so judges can understand it in
                seconds.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:w-md">
              <StatCard label="Preset" value={presets[activePreset].name} />
              <StatCard label="Rooms" value={summary.roomCount} />
              <StatCard label="Elements" value={summary.elementCount} />
            </div>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)_280px]">
          <aside className="space-y-4">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                Demo flow
              </p>
              <div className="mt-4 space-y-3">
                {workflowSteps.map((step) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className={`w-full text-left ${activeStep === step.id ? "ring-1 ring-cyan-400" : ""}`}
                  >
                    <StepPill step={step} />
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                Agent log
              </p>
              <div className="mt-4">
                <AgentFeed />
              </div>
            </div>
          </aside>

          <div className="space-y-4">
            <FlowControls />

            {activeStep === 1 && (
              <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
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
                  {Object.keys(presets).map((presetId) => (
                    <PresetCard key={presetId} presetId={presetId} />
                  ))}
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_280px]">
                <BlueprintCanvas />

                <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-4 text-white">
                    <Box size={18} className="text-cyan-300" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                        Toolbox
                      </p>
                      <h2 className="text-lg font-semibold">Place elements</h2>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    {tools.map((tool) => (
                      <ToolboxItem key={tool.id} tool={tool} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeStep === 3 && <ThreeDPreview />}

            {activeStep === 4 && <ExportSheet />}
          </div>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/75 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                Quick summary
              </p>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
                  Area: {summary.totalArea.toLocaleString()} ft²
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
                  Perimeter: {summary.perimeter.toLocaleString()} ft
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
                  Estimate: {currency(summary.estimate)}
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

export default function WorkspaceContainer() {
  return (
    <WorkspaceProvider>
      <WorkspaceShell />
    </WorkspaceProvider>
  );
}
