"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Brain,
  Settings,
  Shield,
  Building2,
  Search,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { localeNames, type Locale } from "@/i18n/config";
import { useState } from "react";

const navItems = [
  { href: "", icon: LayoutDashboard, key: "dashboard" },
  { href: "/projects", icon: FolderKanban, key: "projects" },
  { href: "/reports", icon: FileText, key: "reports" },
  { href: "/ai", icon: Brain, key: "ai" },
  { href: "/admin", icon: Shield, key: "admin" },
  { href: "/settings", icon: Settings, key: "settings" },
];

export function Sidebar() {
  const t = useTranslations("nav");
  const tApp = useTranslations("app");
  const pathname = usePathname();
  const locale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    const full = `/${locale}${href}`;
    return href === "" ? pathname === `/${locale}` || pathname === `/${locale}/` : pathname.startsWith(full);
  };

  const NavContent = () => (
    <>
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <p className="font-bold leading-none">{tApp("name")}</p>
          <p className="text-[10px] text-muted-foreground">Construction Estimator</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navItems.map(({ href, icon: Icon, key }) => (
          <Link
            key={key}
            href={`/${locale}${href}`}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive(href)
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            {t(key as "dashboard")}
          </Link>
        ))}
      </nav>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            CE
          </div>
          <div className="flex-1 truncate">
            <p className="text-sm font-medium">CosteEst Demo</p>
            <p className="text-xs text-muted-foreground">Mogadishu, SO</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="fixed left-4 top-4 z-50 lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-sidebar transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <NavContent />
      </aside>
    </>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:pl-[calc(16rem+1.5rem)]">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder={t("search")} className="pl-9 bg-muted/50" />
      </div>

      <div className="flex items-center gap-2">
        <div className="flex rounded-lg border border-border p-0.5">
          {(["so", "en", "ar"] as Locale[]).map((l) => (
            <Link
              key={l}
              href={`/${l}`}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                locale === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {localeNames[l]}
            </Link>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
