export const presets = {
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

export const tools = [
  { id: "wall", label: "Wall", icon: "Box", size: '24" × 96"' },
  { id: "door", label: "Door", icon: "DoorOpen", size: '36" × 84"' },
  { id: "window", label: "Window", icon: "Wind", size: '48" × 48"' },
];

export const workflowSteps = [
  { id: 1, title: "Choose a project", helper: "Pick a building preset." },
  {
    id: 2,
    title: "Build the blueprint",
    helper: "Place walls, doors, and windows.",
  },
  { id: 3, title: "Preview in 3D", helper: "Switch between free and premium." },
  { id: 4, title: "Export the handover", helper: "Generate the print sheet." },
];
