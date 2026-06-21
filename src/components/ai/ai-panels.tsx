"use client";

import { useTranslations, useLocale } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn, getRiskColor, getRiskLabel } from "@/lib/utils";
import type { AIRiskAnalysis, AIPricePrediction } from "@/types/project";
import { AlertTriangle, TrendingUp, TrendingDown, Minus, Brain } from "lucide-react";

interface AIRiskPanelProps {
  risks: AIRiskAnalysis;
}

export function AIRiskPanel({ risks }: AIRiskPanelProps) {
  const t = useTranslations("ai");
  const locale = useLocale();

  const riskItems = [
    { key: "budgetRisk", label: t("budgetRisk"), value: risks.budgetRisk },
    { key: "weatherRisk", label: t("weatherRisk"), value: risks.weatherRisk },
    { key: "materialRisk", label: t("materialRisk"), value: risks.materialRisk },
    { key: "delayRisk", label: t("delayRisk"), value: risks.delayRisk },
    { key: "cashFlowRisk", label: t("cashFlowRisk"), value: risks.cashFlowRisk },
  ] as const;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <CardTitle>{t("riskAnalysis")}</CardTitle>
        </div>
        <CardDescription>{t("riskAnalysisDesc")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {riskItems.map(({ key, label, value }) => (
          <div key={key} className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{label}</span>
            <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-medium", getRiskColor(value))}>
              {getRiskLabel(value, locale)}
            </span>
          </div>
        ))}
        <p className="mt-4 rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">{risks.summary}</p>
      </CardContent>
    </Card>
  );
}

interface AIPricePanelProps {
  predictions: AIPricePrediction[];
}

export function AIPricePanel({ predictions }: AIPricePanelProps) {
  const t = useTranslations("ai");

  const TrendIcon = ({ trend }: { trend: "up" | "down" | "stable" }) => {
    if (trend === "up") return <TrendingUp className="h-4 w-4 text-destructive" />;
    if (trend === "down") return <TrendingDown className="h-4 w-4 text-success" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-warning" />
          <CardTitle>{t("pricePrediction")}</CardTitle>
        </div>
        <CardDescription>{t("pricePredictionDesc")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {predictions.map((p) => (
            <div key={p.material} className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="font-medium capitalize">{p.material}</p>
                <p className="text-xs text-muted-foreground">
                  ${p.currentPrice.toFixed(2)} → ${p.predictedPrice.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <TrendIcon trend={p.trend} />
                <span className="text-xs text-muted-foreground">{(p.confidence * 100).toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
