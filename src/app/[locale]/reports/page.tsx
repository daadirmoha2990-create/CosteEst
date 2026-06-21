"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExportButtons } from "@/components/projects/quick-estimate";
import { estimateFullProject } from "@/lib/formulas/project-estimator";
import { buildReportData, buildBOQ, buildMaterialSchedule, buildLabourSchedule, exportToCSV } from "@/lib/reports";
import { generateCashFlow } from "@/lib/ai/analysis";
import type { Company, Project } from "@/types/project";
import { FileText, Package, Users, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";

const demoCompany: Company = {
  id: "1",
  name: "CosteEst Construction",
  address: "Wadada Maka Al-Mukarama, Muqdisho",
  phone: "+252 61 000 0000",
  email: "info@costeest.so",
  taxRate: 5,
  currency: "USD",
  currencySymbol: "$",
};

const demoProject: Project = {
  id: "1",
  name: "Villa Muqdisho",
  client: "Ahmed Hassan",
  engineer: "Eng. Mohamed Ali",
  location: "Muqdisho, Somalia",
  status: "active",
  inputs: {
    length: 12, width: 10, floors: 2, floorHeight: 3,
    foundationDepth: 1.2, columnCount: 8, columnWidth: 0.3,
    columnDepth: 0.3, slabThickness: 0.15, roofPitch: 15,
  },
  companyId: "1",
  createdAt: new Date(),
  updatedAt: new Date(),
};

export default function ReportsPage() {
  const t = useTranslations("reports");

  const reportData = useMemo(() => {
    const phases = estimateFullProject(demoProject.inputs);
    return buildReportData(demoCompany, demoProject, phases);
  }, []);

  const boq = useMemo(() => buildBOQ(reportData), [reportData]);
  const materials = useMemo(() => buildMaterialSchedule(reportData), [reportData]);
  const labour = useMemo(() => buildLabourSchedule(reportData), [reportData]);
  const cashFlow = useMemo(() => generateCashFlow(reportData.phases), [reportData]);

  const reportTypes = [
    { key: "estimateReport", icon: FileText, count: reportData.phases.length },
    { key: "boq", icon: Package, count: boq.length },
    { key: "materialSchedule", icon: Package, count: materials.length },
    { key: "labourSchedule", icon: Users, count: labour.length },
    { key: "cashFlow", icon: DollarSign, count: cashFlow.length },
    { key: "projectSummary", icon: FileText, count: 1 },
  ] as const;

  const handleExportCSV = () => {
    const csv = exportToCSV(reportData);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${demoProject.name}-estimate.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          <p className="text-muted-foreground">{demoProject.name} — {demoCompany.name}</p>
        </div>
        <ExportButtons />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reportTypes.map(({ key, icon: Icon, count }) => (
          <Card key={key} className="cursor-pointer transition-shadow hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base">{t(key)}</CardTitle>
              <Icon className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-xs text-muted-foreground">items</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("cashFlow")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 text-left font-medium">{t("title")}</th>
                  <th className="pb-2 text-right font-medium">Week</th>
                  <th className="pb-2 text-right font-medium">Amount</th>
                  <th className="pb-2 text-right font-medium">Cumulative</th>
                </tr>
              </thead>
              <tbody>
                {cashFlow.map((row) => (
                  <tr key={row.week} className="border-b border-border/50">
                    <td className="py-2 capitalize">{row.phase}</td>
                    <td className="py-2 text-right">{row.week}</td>
                    <td className="py-2 text-right">${row.amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                    <td className="py-2 text-right font-medium">${row.cumulative.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button onClick={handleExportCSV}>{t("exportCsv")}</Button>
        <p className="self-center text-sm text-muted-foreground">
          Grand Total: ${reportData.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })} + Tax: ${reportData.taxAmount.toFixed(2)} = ${reportData.totalWithTax.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
      </div>
    </div>
  );
}
