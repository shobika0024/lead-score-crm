import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; positive: boolean };
  className?: string;
  accentColor?: "primary" | "accent" | "success" | "destructive" | "info" | "streak";
}

const accentStyles: Record<string, { iconBg: string; iconText: string; glow: string }> = {
  primary: { iconBg: "bg-primary/10", iconText: "text-primary", glow: "" },
  accent: { iconBg: "gradient-accent", iconText: "text-accent-foreground", glow: "shadow-glow-accent" },
  success: { iconBg: "bg-success/10", iconText: "text-success", glow: "" },
  destructive: { iconBg: "bg-destructive/10", iconText: "text-destructive", glow: "" },
  info: { iconBg: "bg-info/10", iconText: "text-info", glow: "" },
  streak: { iconBg: "gradient-streak", iconText: "text-streak-foreground", glow: "shadow-glow-streak" },
};

export function MetricCard({ title, value, subtitle, icon: Icon, trend, className, accentColor = "primary" }: MetricCardProps) {
  const style = accentStyles[accentColor];

  return (
    <div className={cn(
      "glass rounded-xl p-5 animate-fade-up hover:shadow-elevated transition-all duration-300 group",
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="space-y-1.5">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-bold font-heading text-card-foreground tracking-tight">{value}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          {trend && (
            <div className={cn(
              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold",
              trend.positive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
            )}>
              {trend.positive ? "↑" : "↓"} {Math.abs(trend.value)}%
            </div>
          )}
        </div>
        <div className={cn(
          "p-3 rounded-xl transition-transform duration-300 group-hover:scale-110",
          style.iconBg
        )}>
          <Icon className={cn("w-5 h-5", style.iconText)} />
        </div>
      </div>
    </div>
  );
}
