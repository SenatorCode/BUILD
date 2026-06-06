import { Box, DoorOpen, Wind } from "lucide-react";
import { useWorkspace } from "../useWorkspace";

const iconMap = { Box, DoorOpen, Wind };

export default function StepTwo() {
  const {
    activePreset,
    deleteElement,
    handleCanvasClick,
    handleCanvasDrop,
    handleCanvasMove,
    placedElements,
    pointer,
    preset,
    presets,
    selectElement,
    selectedElementId,
    roomLabel,
    tools,
  } = useWorkspace();

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 md:p-6">
        <div className="flex flex-col gap-4 border-b border-slate-800 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Step 2
            </p>
            <h2 className="mt-1 text-3xl font-black tracking-[-0.03em] text-white md:text-4xl">
              Build the blueprint
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              This is the working canvas. Choose a tool, place it on the grid,
              and watch the layout update.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300">
              <span className="text-slate-500">Preset:</span> {preset.name}
            </div>
            <div className="rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300">
              <span className="text-slate-500">Rooms:</span>{" "}
              {preset.rooms.length}
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_320px]">
          <div className="space-y-4">
            <div
              onClick={handleCanvasClick}
              onDrop={handleCanvasDrop}
              onDragOver={(event) => event.preventDefault()}
              onMouseMove={handleCanvasMove}
              className="relative min-h-136 overflow-hidden rounded-3xl border border-cyan-400/20 bg-[linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px)] bg-size-[28px_28px] shadow-inner shadow-cyan-950/20 cursor-crosshair"
            >
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
              >
                <rect
                  x="3"
                  y="3"
                  width="94"
                  height="94"
                  rx="4"
                  fill="rgba(2, 6, 23, 0.72)"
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
                          ? "rgba(34,211,238,0.18)"
                          : "transparent"
                      }
                      stroke={
                        selectedElementId === element.id
                          ? "#22d3ee"
                          : "transparent"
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

              <div className="absolute left-4 top-4 max-w-sm rounded-2xl border border-cyan-400/20 bg-slate-950/90 px-3 py-2 text-xs text-slate-300 backdrop-blur">
                Layout Agent is measuring the selected preset.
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
                <div className="rounded-2xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-slate-300 backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Cursor
                  </div>
                  <div className="mt-1 font-semibold text-cyan-200">
                    {pointer.x.toFixed(1)} / {pointer.y.toFixed(1)}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-slate-300 backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Preset
                  </div>
                  <div className="mt-1 font-semibold text-cyan-200">
                    {activePreset.toUpperCase()}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-slate-300 backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Elements
                  </div>
                  <div className="mt-1 font-semibold text-cyan-200">
                    {placedElements.length}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Tip: click a placed element to select it, then double-click or use
              delete.
            </p>
          </div>

          <aside className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-4 text-white">
              <Box size={18} className="text-cyan-300" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                  Toolbox
                </p>
                <h3 className="text-lg font-semibold">Place elements</h3>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {tools.map((tool) => {
                const Icon = iconMap[tool.icon] || Box;
                return (
                  <div
                    key={tool.id}
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", tool.id);
                      event.dataTransfer.effectAllowed = "copy";
                    }}
                    className="cursor-grab rounded-2xl border border-slate-800 bg-slate-900/60 p-3 transition hover:border-cyan-400/40 hover:bg-slate-900/90"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-cyan-300">
                        <Icon size={18} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-semibold text-slate-50">
                            {tool.label}
                          </p>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                            {tool.size}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">
                          Drag or click to place on the canvas.
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-slate-800 bg-slate-900/50 p-3 text-sm text-slate-300">
              <div className="font-semibold text-slate-50">Current preset</div>
              <div>{presets[activePreset].name}</div>
              <div>{presets[activePreset].rooms.length} measured spaces</div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
