"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConstructionTimeline } from "@/components/dashboard/construction-timeline";
import { QuickEstimate } from "@/components/projects/quick-estimate";
import { estimateFullProject } from "@/lib/formulas/project-estimator";
import { FolderKanban, DollarSign, TrendingUp, Clock } from "lucide-react";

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

export default function DashboardPage() {
  const t = useTranslations("dashboard");

  const { phases, phaseCosts, grandTotal } = useMemo(() => {
    const phases = estimateFullProject(defaultInputs);
    const phaseCosts = Object.fromEntries(phases.map((p) => [p.phase, p.subtotal]));
    const grandTotal = phases.reduce((s, p) => s + p.subtotal, 0);
    return { phases, phaseCosts, grandTotal };
  }, []);

  const stats = [
    { label: t("activeProjects"), value: "12", icon: FolderKanban, change: "+2" },
    { label: t("totalEstimate"), value: `$${(grandTotal / 1000).toFixed(0)}K`, icon: DollarSign, change: "+8%" },
    { label: t("thisMonth"), value: "4", icon: TrendingUp, change: "+1" },
    { label: "Avg. Duration", value: "12 wks", icon: Clock, change: "On track" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t("welcome")}</h1>
        <p className="text-muted-foreground">CosteEst — Professional Construction Cost Estimation</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, change }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{value}</div>
              <p className="text-xs text-muted-foreground">{change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">{t("constructionTimeline")}</h2>
        <ConstructionTimeline phaseCosts={phaseCosts} totalCost={grandTotal} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <QuickEstimate />
        <Card>
          <CardHeader>
            <CardTitle>{t("recentProjects")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Villa Muqdisho", client: "Ahmed Hassan", total: grandTotal * 0.9, status: "active" },
                { name: "Apartment Hargeisa", client: "Sahal Construction", total: grandTotal * 1.2, status: "draft" },
                { name: "Office Garowe", client: "Puntland Dev", total: grandTotal * 0.7, status: "completed" },
              ].map((p) => (
                <div key={p.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.client}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">${p.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                    <span className="text-[10px] uppercase text-muted-foreground">{p.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
