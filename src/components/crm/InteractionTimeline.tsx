import { Mail, MousePointerClick, Reply, Send, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EmailInteraction } from "@/data/mockLeads";

const interactionConfig = {
  sent: { icon: Send, label: "Sent", className: "text-muted-foreground bg-muted" },
  opened: { icon: Mail, label: "Opened", className: "text-info bg-info/15" },
  clicked: { icon: MousePointerClick, label: "Clicked", className: "text-warning bg-warning/15" },
  replied: { icon: Reply, label: "Replied", className: "text-success bg-success/15" },
  bounced: { icon: AlertTriangle, label: "Bounced", className: "text-destructive bg-destructive/15" },
};

export function InteractionTimeline({ interactions }: { interactions: EmailInteraction[] }) {
  const sorted = [...interactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-3">
      {sorted.map((interaction, idx) => {
        const config = interactionConfig[interaction.type];
        const Icon = config.icon;
        return (
          <div key={interaction.id} className={cn("flex items-start gap-3 animate-slide-in")} style={{ animationDelay: `${idx * 50}ms` }}>
            <div className={cn("p-1.5 rounded-md mt-0.5", config.className)}>
              <Icon className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-card-foreground">{config.label}</span>
                <span className={cn(
                  "text-xs font-semibold px-1.5 py-0.5 rounded",
                  interaction.points > 0 ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
                )}>
                  {interaction.points > 0 ? "+" : ""}{interaction.points} pts
                </span>
              </div>
              <p className="text-xs text-muted-foreground truncate">{interaction.subject}</p>
              <p className="text-xs text-muted-foreground/60">{interaction.date}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
