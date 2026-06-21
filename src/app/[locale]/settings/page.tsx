"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Bell, Mail, MessageSquare } from "lucide-react";

export default function SettingsPage() {
  const t = useTranslations("nav");

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">{t("settings")}</h1>
        <p className="text-muted-foreground">Appearance, notifications & preferences</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <span className="text-sm">Dark / Light Mode</span>
          <ThemeToggle />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { icon: Mail, label: "Email", desc: "Project updates & reports" },
            { icon: MessageSquare, label: "SMS", desc: "Critical alerts" },
            { icon: Bell, label: "WhatsApp", desc: "Estimate ready notifications" },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </div>
              <Switch defaultChecked={label === "Email"} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
