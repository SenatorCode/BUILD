import { useMemo, useState } from "react";
import { presets, tools } from "./workspaceData";
import { WorkspaceContext } from "./useWorkspace";

export function WorkspaceProvider({ children }) {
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
    setAgentFeed((current) => [message, ...current].slice(0, 4));
  }

  function roomLabel(room) {
    const feet = Math.floor(room.widthFt);
    const inches = Math.round((room.widthFt - feet) * 12);
    const width = `${feet}′${String(inches).padStart(2, "0")}″`;

    const depthFeet = Math.floor(room.depthFt);
    const depthInches = Math.round((room.depthFt - depthFeet) * 12);
    const depth = `${depthFeet}′${String(depthInches).padStart(2, "0")}″`;

    return `${width} × ${depth}`;
  }

  function selectPreset(nextPreset) {
    setActivePreset(nextPreset);
    setActiveStep(2);
    setPlacedElements((current) => current.slice(0, 2));
    setSelectedElementId(null);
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
    deleteElement,
    estimate,
    handleCanvasClick,
    handleCanvasDrop,
    handleCanvasMove,
    handleExport,
    handleToolDragStart,
    placedElements,
    pointer,
    preset,
    presets,
    roomLabel,
    selectElement,
    selectPreset,
    selectedElementId,
    setActiveStep,
    setActiveTool,
    setTier,
    setViewMode,
    summary,
    tier,
    tools,
    viewMode,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}
