"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConstructionTimeline } from "@/components/dashboard/construction-timeline";
import { QuickEstimate } from "@/components/projects/quick-estimate";
import { estimateFullProject } from "@/lib/formulas/project-estimator";
import { calculateGrandTotal } from "@/lib/formulas";
import { Plus, Building } from "lucide-react";

export default function ProjectsPage() {
  const t = useTranslations("project");
  const tDash = useTranslations("dashboard");
  const [selectedInputs, setSelectedInputs] = useState({
    length: 12, width: 10, floors: 2, floorHeight: 3,
    foundationDepth: 1.2, columnCount: 8, columnWidth: 0.3,
    columnDepth: 0.3, slabThickness: 0.15, roofPitch: 15,
  });

  const { phases, phaseCosts, grandTotal } = useMemo(() => {
    const phases = estimateFullProject(selectedInputs);
    const phaseCosts = Object.fromEntries(phases.map((p) => [p.phase, p.subtotal]));
    return { phases, phaseCosts, grandTotal: calculateGrandTotal(phases) };
  }, [selectedInputs]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("new")}</h1>
          <p className="text-muted-foreground">Full house cost — qodista ilaa dhammaadka</p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          {t("new")}
        </Button>
      </div>

      <QuickEstimate onCalculate={(inputs) => setSelectedInputs(inputs)} />

      <div>
        <h2 className="mb-4 text-lg font-semibold flex items-center gap-2">
          <Building className="h-5 w-5" />
          {tDash("constructionTimeline")}
        </h2>
        <ConstructionTimeline phaseCosts={phaseCosts} totalCost={grandTotal} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Phase Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 text-left">Phase</th>
                  <th className="pb-2 text-right">Week</th>
                  <th className="pb-2 text-right">Materials</th>
                  <th className="pb-2 text-right">Labour</th>
                  <th className="pb-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {phases.map((p) => (
                  <tr key={p.phase} className="border-b border-border/50">
                    <td className="py-2 capitalize font-medium">{p.phase}</td>
                    <td className="py-2 text-right">{p.week}</td>
                    <td className="py-2 text-right">
                      ${p.materials.reduce((s, m) => s + m.total, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-2 text-right">
                      ${p.labour.reduce((s, l) => s + l.total, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-2 text-right font-semibold text-primary">
                      ${p.subtotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                  </tr>
                ))}
                <tr className="font-bold">
                  <td colSpan={4} className="py-3 text-right">{t("grandTotal")}</td>
                  <td className="py-3 text-right text-primary text-lg">
                    ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
