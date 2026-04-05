import { Mail, MousePointerClick, Reply, Send, AlertTriangle, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EmailInteraction } from "@/data/mockLeads";

const interactionConfig = {
  sent: { icon: Send, label: "Sent", className: "text-slate-400 bg-white/5" },
  opened: { icon: Mail, label: "Opened", className: "text-indigo-400 bg-indigo-500/10" },
  clicked: { icon: MousePointerClick, label: "Clicked", className: "text-amber-400 bg-amber-500/10" },
  replied: { icon: Reply, label: "Replied", className: "text-emerald-400 bg-emerald-500/10" },
  bounced: { icon: AlertTriangle, label: "Bounced", className: "text-rose-400 bg-rose-500/10" },
};

export function InteractionTimeline({ interactions }: { interactions: EmailInteraction[] }) {
  const sorted = [...interactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-5 py-2">
      {sorted.map((interaction, idx) => {
        const config = interactionConfig[interaction.type];
        const Icon = config.icon;
        const isPositive = interaction.points >= 0;
        
        return (
          <div key={interaction.id} className={cn("flex items-start gap-4 group animate-in slide-in-from-right-4 duration-500")} style={{ animationDelay: `${idx * 50}ms` }}>
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-white/5 shadow-lg transition-all group-hover:scale-110", config.className)}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-white">{config.label}</span>
                <span className={cn(
                  "text-[10px] font-black px-2 py-0.5 rounded-lg border",
                  isPositive ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : "text-rose-400 bg-rose-500/10 border-rose-500/20"
                )}>
                  {isPositive ? "+" : ""}{interaction.points} PTS
                </span>
              </div>
              <p className="text-xs font-bold text-slate-300 truncate mb-0.5">{interaction.subject}</p>
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                <Calendar className="w-3 h-3" />
                {interaction.date}
              </div>
            </div>
          </div>
        );
      })}
      {interactions.length === 0 && (
        <div className="py-8 text-center bg-white/5 border border-dashed border-white/10 rounded-2xl">
          <p className="text-xs font-medium text-slate-500">No email activity yet</p>
        </div>
      )}
    </div>
  );
}
