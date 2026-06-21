import type { Company, PhaseEstimate, Project } from "@/types/project";
import { formatCurrency } from "@/lib/utils";

export interface ReportData {
  company: Company;
  project: Project;
  phases: PhaseEstimate[];
  grandTotal: number;
  taxAmount: number;
  totalWithTax: number;
  generatedAt: Date;
}

export function buildReportData(
  company: Company,
  project: Project,
  phases: PhaseEstimate[]
): ReportData {
  const grandTotal = phases.reduce((s, p) => s + p.subtotal, 0);
  const taxAmount = grandTotal * (company.taxRate / 100);
  return {
    company,
    project,
    phases,
    grandTotal,
    taxAmount,
    totalWithTax: grandTotal + taxAmount,
    generatedAt: new Date(),
  };
}

export function exportToCSV(data: ReportData): string {
  const lines: string[] = [
    "Phase,Week,Material Total,Labour Total,Subtotal",
  ];
  for (const phase of data.phases) {
    const matTotal = phase.materials.reduce((s, m) => s + m.total, 0);
    const labTotal = phase.labour.reduce((s, l) => s + l.total, 0);
    lines.push(`${phase.phase},${phase.week},${matTotal.toFixed(2)},${labTotal.toFixed(2)},${phase.subtotal.toFixed(2)}`);
  }
  lines.push(`,,,Grand Total,${data.grandTotal.toFixed(2)}`);
  lines.push(`,,,Tax (${data.company.taxRate}%),${data.taxAmount.toFixed(2)}`);
  lines.push(`,,,Total,${data.totalWithTax.toFixed(2)}`);
  return lines.join("\n");
}

export function buildBOQ(data: ReportData): { item: string; unit: string; qty: number; rate: number; amount: number }[] {
  const items: { item: string; unit: string; qty: number; rate: number; amount: number }[] = [];
  for (const phase of data.phases) {
    for (const m of phase.materials) {
      items.push({
        item: `${phase.phase} — ${m.name}`,
        unit: m.unit,
        qty: m.quantity,
        rate: m.unitPrice,
        amount: m.total,
      });
    }
    for (const l of phase.labour) {
      items.push({
        item: `${phase.phase} — ${l.trade}`,
        unit: "hrs",
        qty: l.hours,
        rate: l.rate,
        amount: l.total,
      });
    }
  }
  return items;
}

export function buildMaterialSchedule(data: ReportData) {
  const schedule: Record<string, { quantity: number; unit: string; totalCost: number }> = {};
  for (const phase of data.phases) {
    for (const m of phase.materials) {
      if (schedule[m.name]) {
        schedule[m.name].quantity += m.quantity;
        schedule[m.name].totalCost += m.total;
      } else {
        schedule[m.name] = { quantity: m.quantity, unit: m.unit, totalCost: m.total };
      }
    }
  }
  return Object.entries(schedule).map(([name, data]) => ({ name, ...data }));
}

export function buildLabourSchedule(data: ReportData) {
  const schedule: Record<string, { hours: number; totalCost: number }> = {};
  for (const phase of data.phases) {
    for (const l of phase.labour) {
      if (schedule[l.trade]) {
        schedule[l.trade].hours += l.hours;
        schedule[l.trade].totalCost += l.total;
      } else {
        schedule[l.trade] = { hours: l.hours, totalCost: l.total };
      }
    }
  }
  return Object.entries(schedule).map(([trade, data]) => ({ trade, ...data }));
}

export function formatReportSummary(data: ReportData): string {
  return [
    `${data.company.name} — ${data.project.name}`,
    `Client: ${data.project.client}`,
    `Engineer: ${data.project.engineer}`,
    `Grand Total: ${formatCurrency(data.grandTotal, data.company.currencySymbol)}`,
    `Tax: ${formatCurrency(data.taxAmount, data.company.currencySymbol)}`,
    `Total: ${formatCurrency(data.totalWithTax, data.company.currencySymbol)}`,
  ].join("\n");
}
