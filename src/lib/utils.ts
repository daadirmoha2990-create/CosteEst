import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, symbol = "$"): string {
  return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatNumber(n: number, decimals = 2): string {
  return n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function getRiskColor(risk: "low" | "medium" | "high"): string {
  const colors = {
    low: "text-success bg-success/10 border-success/20",
    medium: "text-warning bg-warning/10 border-warning/20",
    high: "text-destructive bg-destructive/10 border-destructive/20",
  };
  return colors[risk];
}

export function getRiskLabel(risk: "low" | "medium" | "high", locale: string): string {
  const labels: Record<string, Record<string, string>> = {
    so: { low: "Hoose", medium: "Dhexe", high: "Sare" },
    en: { low: "Low", medium: "Medium", high: "High" },
    ar: { low: "منخفض", medium: "متوسط", high: "مرتفع" },
  };
  return labels[locale]?.[risk] ?? labels.en[risk];
}
