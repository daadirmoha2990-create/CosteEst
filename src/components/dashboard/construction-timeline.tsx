"use client";

import { useTranslations } from "next-intl";
import {
  Layers, Columns3, Minus, Square, BrickWall, Home,
  Paintbrush, Zap, Palette, Grid3x3, CheckCircle,
} from "lucide-react";
import { CONSTRUCTION_PHASES } from "@/types/project";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers, Columns3, Minus, Square, BrickWall, Home,
  Paintbrush, Zap, Palette, Grid3x3, CheckCircle,
};

interface ConstructionTimelineProps {
  activePhase?: string;
  phaseCosts?: Record<string, number>;
  totalCost?: number;
}

export function ConstructionTimeline({ activePhase, phaseCosts, totalCost }: ConstructionTimelineProps) {
  const t = useTranslations("phases");
  const tCommon = useTranslations("common");

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CONSTRUCTION_PHASES.map((phase, i) => {
          const Icon = iconMap[phase.icon] ?? Layers;
          const isActive = activePhase === phase.id;
          const cost = phaseCosts?.[phase.id];

          return (
            <div
              key={phase.id}
              className={cn(
                "group relative overflow-hidden rounded-xl border p-4 transition-all animate-fade-in hover:shadow-md",
                isActive ? "border-primary bg-primary/5 shadow-sm" : "border-border bg-card hover:border-primary/30"
              )}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg text-white", phase.color)}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {tCommon("week")} {phase.week}
                </span>
              </div>
              <h4 className="mt-3 font-semibold">{t(phase.id)}</h4>
              {cost !== undefined && (
                <p className="mt-1 text-sm font-medium text-primary">
                  ${cost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
              )}
              {totalCost && cost !== undefined && (
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn("h-full rounded-full transition-all", phase.color.replace("bg-", "bg-"))}
                    style={{ width: `${Math.min((cost / totalCost) * 100, 100)}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
