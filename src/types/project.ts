export interface BuildingInputs {
  length: number;
  width: number;
  floors: number;
  floorHeight: number;
  foundationDepth: number;
  columnCount: number;
  columnWidth: number;
  columnDepth: number;
  slabThickness: number;
  roofPitch: number;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  engineer: string;
  location: string;
  status: "draft" | "active" | "completed" | "archived";
  inputs: BuildingInputs;
  companyId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  taxRate: number;
  currency: string;
  currencySymbol: string;
}

export interface PhaseEstimate {
  phase: string;
  week: number;
  materials: MaterialLine[];
  labour: LabourLine[];
  subtotal: number;
}

export interface MaterialLine {
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
}

export interface LabourLine {
  trade: string;
  hours: number;
  rate: number;
  total: number;
}

export type ConstructionPhase =
  | "foundation"
  | "columns"
  | "beams"
  | "slab"
  | "walls"
  | "roof"
  | "plaster"
  | "electrical"
  | "painting"
  | "flooring"
  | "finishing";

export interface PhaseConfig {
  id: ConstructionPhase;
  week: number;
  icon: string;
  color: string;
}

export const CONSTRUCTION_PHASES: PhaseConfig[] = [
  { id: "foundation", week: 3, icon: "Layers", color: "bg-amber-500" },
  { id: "columns", week: 4, icon: "Columns3", color: "bg-orange-500" },
  { id: "beams", week: 5, icon: "Minus", color: "bg-yellow-500" },
  { id: "slab", week: 5, icon: "Square", color: "bg-lime-500" },
  { id: "walls", week: 6, icon: "BrickWall", color: "bg-green-500" },
  { id: "roof", week: 7, icon: "Home", color: "bg-teal-500" },
  { id: "plaster", week: 8, icon: "Paintbrush", color: "bg-cyan-500" },
  { id: "electrical", week: 9, icon: "Zap", color: "bg-blue-500" },
  { id: "painting", week: 10, icon: "Palette", color: "bg-indigo-500" },
  { id: "flooring", week: 11, icon: "Grid3x3", color: "bg-purple-500" },
  { id: "finishing", week: 12, icon: "CheckCircle", color: "bg-pink-500" },
];

export interface AIRiskAnalysis {
  budgetRisk: "low" | "medium" | "high";
  weatherRisk: "low" | "medium" | "high";
  materialRisk: "low" | "medium" | "high";
  delayRisk: "low" | "medium" | "high";
  cashFlowRisk: "low" | "medium" | "high";
  summary: string;
}

export interface AIPricePrediction {
  material: string;
  currentPrice: number;
  predictedPrice: number;
  trend: "up" | "down" | "stable";
  confidence: number;
}

export type ReportType =
  | "estimate"
  | "boq"
  | "material_schedule"
  | "labour_schedule"
  | "cash_flow"
  | "project_summary";

export type ExportFormat = "pdf" | "excel" | "csv" | "print";

export type Locale = "so" | "en" | "ar";
