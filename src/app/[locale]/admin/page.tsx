"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FolderKanban, Users, Building2, Package, HardHat,
  Wrench, Receipt, Coins, Brain, Database, FileText,
} from "lucide-react";

const adminSections = [
  { key: "projects", icon: FolderKanban, color: "text-blue-500" },
  { key: "users", icon: Users, color: "text-green-500" },
  { key: "companies", icon: Building2, color: "text-purple-500" },
  { key: "materialPrices", icon: Package, color: "text-orange-500" },
  { key: "labourRates", icon: HardHat, color: "text-yellow-500" },
  { key: "equipment", icon: Wrench, color: "text-red-500" },
  { key: "taxes", icon: Receipt, color: "text-pink-500" },
  { key: "currencies", icon: Coins, color: "text-cyan-500" },
  { key: "aiSettings", icon: Brain, color: "text-indigo-500" },
  { key: "backups", icon: Database, color: "text-teal-500" },
] as const;

export default function AdminPage() {
  const t = useTranslations("admin");

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p className="text-muted-foreground">Multi-company administration panel</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {adminSections.map(({ key, icon: Icon, color }) => (
          <Card key={key} className="cursor-pointer transition-all hover:border-primary/30 hover:shadow-md">
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
              <div className={`rounded-lg bg-muted p-2 ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <CardTitle className="text-base">{t(key)}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {key === "companies"
                  ? "Logo, Address, Phone, Email, Tax, Currency"
                  : "Manage & configure"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Multi-Company Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Each company has its own logo, address, phone, email, tax settings, currency,
            material prices, workers, projects, and clients — fully isolated.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {["CosteEst Mogadishu", "Hargeisa Builders", "Garowe Construction"].map((name) => (
              <div key={name} className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">
                  {name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-xs text-muted-foreground">Active • USD • 5% Tax</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
