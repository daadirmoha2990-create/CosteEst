import type { AIRiskAnalysis, AIPricePrediction, BuildingInputs, PhaseEstimate } from "@/types/project";
import { calculateGrandTotal } from "../formulas";

export function analyzeProjectRisks(
  inputs: BuildingInputs,
  phases: PhaseEstimate[],
  totalBudget?: number
): AIRiskAnalysis {
  const grandTotal = calculateGrandTotal(phases);
  const builtUpArea = inputs.length * inputs.width * inputs.floors;
  const complexity = inputs.floors > 2 ? 1.3 : inputs.floors > 1 ? 1.15 : 1;

  const budgetRisk =
    totalBudget && grandTotal > totalBudget * 1.1
      ? "high"
      : totalBudget && grandTotal > totalBudget * 0.95
        ? "medium"
        : "low";

  const weatherRisk = inputs.roofPitch < 10 ? "medium" : "low";

  const materialRisk =
    builtUpArea > 500 ? "high" : builtUpArea > 200 ? "medium" : "low";

  const delayRisk =
    complexity > 1.2 || inputs.floors > 3 ? "high" : complexity > 1 ? "medium" : "low";

  const cashFlowRisk =
    grandTotal > 100000 ? "high" : grandTotal > 50000 ? "medium" : "low";

  return {
    budgetRisk,
    weatherRisk,
    materialRisk,
    delayRisk,
    cashFlowRisk,
    summary: `Project complexity factor: ${complexity.toFixed(2)}. Total estimate: $${grandTotal.toLocaleString()}. Monitor material prices and weather during roof phase.`,
  };
}

export function predictMaterialPrices(
  currentPrices: Record<string, number>
): AIPricePrediction[] {
  const trends: Record<string, { trend: "up" | "down" | "stable"; change: number }> = {
    cement: { trend: "up", change: 0.05 },
    steel: { trend: "up", change: 0.08 },
    blocks: { trend: "stable", change: 0.02 },
    paint: { trend: "down", change: -0.03 },
    timber: { trend: "up", change: 0.06 },
  };

  return Object.entries(currentPrices).map(([material, currentPrice]) => {
    const t = trends[material] ?? { trend: "stable" as const, change: 0 };
    return {
      material,
      currentPrice,
      predictedPrice: currentPrice * (1 + t.change),
      trend: t.trend,
      confidence: 0.75 + Math.random() * 0.15,
    };
  });
}

export function generateCashFlow(phases: PhaseEstimate[]): { week: number; phase: string; amount: number; cumulative: number }[] {
  let cumulative = 0;
  return phases.map((p) => {
    cumulative += p.subtotal;
    return { week: p.week, phase: p.phase, amount: p.subtotal, cumulative };
  });
}
