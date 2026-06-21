"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { estimateFullProject } from "@/lib/formulas/project-estimator";
import { calculateGrandTotal } from "@/lib/formulas";
import type { BuildingInputs } from "@/types/project";
import { Calculator, Download } from "lucide-react";

const defaultInputs: BuildingInputs = {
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

interface QuickEstimateProps {
  onCalculate?: (inputs: BuildingInputs, total: number) => void;
}

export function QuickEstimate({ onCalculate }: QuickEstimateProps) {
  const t = useTranslations("project");
  const [inputs, setInputs] = useState<BuildingInputs>(defaultInputs);
  const [total, setTotal] = useState<number | null>(null);

  const handleCalculate = () => {
    const phases = estimateFullProject(inputs);
    const grandTotal = calculateGrandTotal(phases);
    setTotal(grandTotal);
    onCalculate?.(inputs, grandTotal);
  };

  const update = (field: keyof BuildingInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-primary" />
          <CardTitle>{t("dimensions")}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">{t("length")}</label>
            <Input
              type="number"
              value={inputs.length}
              onChange={(e) => update("length", parseFloat(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">{t("width")}</label>
            <Input
              type="number"
              value={inputs.width}
              onChange={(e) => update("width", parseFloat(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">{t("floors")}</label>
            <Input
              type="number"
              value={inputs.floors}
              onChange={(e) => update("floors", parseInt(e.target.value) || 1)}
            />
          </div>
        </div>

        <Button onClick={handleCalculate} className="w-full sm:w-auto">
          {t("calculate")}
        </Button>

        {total !== null && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
            <p className="text-sm text-muted-foreground">{t("grandTotal")}</p>
            <p className="mt-1 text-3xl font-bold text-primary">
              ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function ExportButtons() {
  const t = useTranslations("reports");

  return (
    <div className="flex flex-wrap gap-2">
      {(["exportPdf", "exportExcel", "exportCsv", "print"] as const).map((key) => (
        <Button key={key} variant="outline" size="sm">
          <Download className="h-3.5 w-3.5" />
          {t(key)}
        </Button>
      ))}
    </div>
  );
}
