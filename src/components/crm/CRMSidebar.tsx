import { LayoutDashboard, Users, GitBranch, Zap, Settings, Flame, BarChart3, Trophy, Brain } from "lucide-react";
import { cn } from "@/lib/utils";

type View = "dashboard" | "leads" | "pipeline" | "scoring" | "analytics" | "gamification" | "ai-scoring" | "streaks";

interface CRMSidebarProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

const navItems: { key: View; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "leads", label: "Leads", icon: Users },
  { key: "pipeline", label: "Pipeline", icon: GitBranch },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "ai-scoring", label: "AI Scoring", icon: Brain },
  { key: "streaks", label: "Streaks", icon: Flame },
  { key: "gamification", label: "Leaderboard", icon: Trophy },
  { key: "scoring", label: "Scoring Rules", icon: Zap },
];

export function CRMSidebar({ activeView, onViewChange }: CRMSidebarProps) {
  return (
    <aside className="w-60 bg-sidebar border-r flex flex-col min-h-screen shrink-0 relative">
      {/* Decorative gradient line */}
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-sidebar-primary/40 via-transparent to-sidebar-primary/20" />

      <div className="px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-accent flex items-center justify-center shadow-glow-accent">
            <Flame className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <h1 className="font-heading font-bold text-sm text-sidebar-accent-foreground tracking-tight">LeadScore</h1>
            <p className="text-[10px] text-sidebar-foreground/50 font-medium uppercase tracking-wider">Sales CRM</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => (
          <button
            key={item.key}
            onClick={() => onViewChange(item.key)}
            className={cn(
              "w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
              activeView === item.key
                ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-lg shadow-sidebar-accent/30"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/40 hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className={cn(
              "w-4 h-4 transition-transform duration-200",
              activeView === item.key && "scale-110"
            )} />
            {item.label}
            {activeView === item.key && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-sidebar-primary animate-score-pulse" />
            )}
          </button>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-sidebar-border">
        <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent/40 hover:text-sidebar-accent-foreground transition-all duration-200">
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
    </aside>
  );
}
