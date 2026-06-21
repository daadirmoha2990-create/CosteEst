"use client";

import { useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { AIRiskPanel, AIPricePanel } from "@/components/ai/ai-panels";
import { analyzeProjectRisks, predictMaterialPrices } from "@/lib/ai/analysis";
import { estimateFullProject } from "@/lib/formulas/project-estimator";

const defaultInputs = {
  length: 12,
  width: 10,
  floors: 2,
  floorHeight: 3,
  foundationDepth: 1.2,
  columnCount: 8,
  columnWidth: 0.3,
  columnDepth: 0.3,
  slabThickness: 0.15,
  roofPitch: 15,
};

export default function AIPage() {
  const t = useTranslations("ai");
  const locale = useLocale();

  const { risks, predictions } = useMemo(() => {
    const phases = estimateFullProject(defaultInputs);
    const risks = analyzeProjectRisks(defaultInputs, phases, 150000);
    const predictions = predictMaterialPrices({
      cement: 8.5,
      steel: 1.2,
      blocks: 0.85,
      paint: 5,
      timber: 12,
    });
    return { risks, predictions };
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">{t("riskAnalysis")}</h1>
        <p className="text-muted-foreground">
          {locale === "so"
            ? "Falanqaynta khatarta iyo saadaasha qiimaha — AI ku shaqeysa"
            : "AI-powered risk analysis and price predictions"}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AIRiskPanel risks={risks} />
        <AIPricePanel predictions={predictions} />
      </div>
    </div>
  );
}
