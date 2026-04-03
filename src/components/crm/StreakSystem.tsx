import { useMemo, useState } from "react";
import { Flame, Mail, Phone, Target, Trophy, TrendingUp, TrendingDown, Minus, CheckCircle, Circle, Zap, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Lead } from "@/data/mockLeads";
import { SALESPERSON_STREAKS, generateLeadStreaks, type Streak, type LeadStreak } from "@/data/streakData";

interface StreakSystemProps {
  leads: Lead[];
}

export function StreakSystem({ leads }: StreakSystemProps) {
  const [activeTab, setActiveTab] = useState<"my-streaks" | "lead-streaks">("my-streaks");
  const leadStreaks = useMemo(() => generateLeadStreaks(leads), [leads]);

  const totalActiveStreaks = SALESPERSON_STREAKS.filter(s => s.isActive).length;
  const totalStreakDays = SALESPERSON_STREAKS.reduce((s, st) => s + st.currentStreak, 0);
  const milestonesAchieved = SALESPERSON_STREAKS.reduce(
    (s, st) => s + st.milestones.filter(m => m.achieved).length, 0
  );

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass rounded-xl p-5 shadow-elevated text-center">
          <Flame className="w-8 h-8 text-destructive mx-auto mb-2 animate-score-pulse" />
          <p className="text-2xl font-bold font-heading text-card-foreground">{totalActiveStreaks}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Active Streaks</p>
        </div>
        <div className="glass rounded-xl p-5 shadow-elevated text-center">
          <Zap className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold font-heading text-card-foreground">{totalStreakDays}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Total Streak Days</p>
        </div>
        <div className="glass rounded-xl p-5 shadow-elevated text-center">
          <Trophy className="w-8 h-8 text-info mx-auto mb-2" />
          <p className="text-2xl font-bold font-heading text-card-foreground">{milestonesAchieved}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Milestones Hit</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab("my-streaks")}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "my-streaks"
              ? "bg-primary text-primary-foreground shadow-lg"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
        >
          🔥 My Streaks
        </button>
        <button
          onClick={() => setActiveTab("lead-streaks")}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "lead-streaks"
              ? "bg-primary text-primary-foreground shadow-lg"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
        >
          📧 Lead Engagement Streaks
        </button>
      </div>

      {activeTab === "my-streaks" && (
        <div className="space-y-4">
          {SALESPERSON_STREAKS.map((streak, idx) => (
            <StreakDetailCard key={streak.id} streak={streak} index={idx} />
          ))}
        </div>
      )}

      {activeTab === "lead-streaks" && (
        <div className="space-y-3">
          <div className="glass rounded-xl shadow-elevated overflow-hidden">
            <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
              <Mail className="w-4 h-4 text-info" />
              <h3 className="font-heading font-bold text-sm text-card-foreground">Lead Engagement Streaks</h3>
              <span className="ml-auto text-[10px] text-muted-foreground">{leadStreaks.length} active</span>
            </div>
            <div className="divide-y divide-border/30">
              {leadStreaks.map((ls, idx) => (
                <LeadStreakRow key={ls.leadId} leadStreak={ls} index={idx} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StreakDetailCard({ streak, index }: { streak: Streak; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const nextMilestone = streak.milestones.find(m => !m.achieved);
  const progressToNext = nextMilestone
    ? Math.min(100, (streak.currentStreak / nextMilestone.days) * 100)
    : 100;

  return (
    <div
      className={cn(
        "glass rounded-xl shadow-elevated overflow-hidden animate-slide-in",
        streak.isActive && streak.currentStreak >= 7 && "ring-1 ring-destructive/20"
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 px-5 py-4 hover:bg-muted/30 transition-colors text-left"
      >
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center text-xl",
          streak.isActive ? "gradient-streak shadow-glow-streak" : "bg-muted"
        )}>
          {streak.emoji}
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-heading font-semibold text-sm text-card-foreground">{streak.label}</p>
          <p className="text-[10px] text-muted-foreground">{streak.description}</p>
        </div>

        <div className="text-right">
          <p className="text-2xl font-bold font-heading text-card-foreground">{streak.currentStreak}</p>
          <p className="text-[9px] text-muted-foreground uppercase tracking-wider">days</p>
        </div>

        {streak.isActive && (
          <span className="px-2 py-0.5 text-[9px] rounded-full bg-success/10 text-success font-bold uppercase">Active</span>
        )}
      </button>

      {expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-border/30 pt-4 animate-fade-up">
          {/* 30-day history calendar */}
          <div>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mb-2">Last 30 Days</p>
            <div className="flex gap-1 flex-wrap">
              {streak.history.map((active, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-5 h-5 rounded-sm transition-all",
                    active ? "bg-success/70 hover:bg-success" : "bg-muted/60 hover:bg-muted"
                  )}
                  title={`Day ${i + 1}: ${active ? "Active ✓" : "Missed ✗"}`}
                />
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <p className="text-lg font-bold text-card-foreground font-heading">{streak.longestStreak}</p>
              <p className="text-[10px] text-muted-foreground">Best Streak</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <p className="text-lg font-bold text-card-foreground font-heading">
                {streak.history.filter(Boolean).length}/30
              </p>
              <p className="text-[10px] text-muted-foreground">Active Days</p>
            </div>
          </div>

          {/* Next Milestone */}
          {nextMilestone && (
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{nextMilestone.emoji}</span>
                  <span className="text-xs font-semibold text-card-foreground">{nextMilestone.label}</span>
                </div>
                <span className="text-[10px] text-muted-foreground">{streak.currentStreak}/{nextMilestone.days} days</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-700"
                  style={{ width: `${progressToNext}%` }}
                />
              </div>
              <div className="flex items-center gap-1 mt-2">
                <ArrowRight className="w-3 h-3 text-primary" />
                <p className="text-[10px] text-muted-foreground">Reward: {nextMilestone.reward}</p>
              </div>
            </div>
          )}

          {/* Milestones */}
          <div>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mb-2">Milestones</p>
            <div className="space-y-1.5">
              {streak.milestones.map((m, i) => (
                <div key={i} className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-xs",
                  m.achieved ? "bg-success/5" : "bg-muted/30"
                )}>
                  {m.achieved
                    ? <CheckCircle className="w-3.5 h-3.5 text-success shrink-0" />
                    : <Circle className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  }
                  <span className="text-sm">{m.emoji}</span>
                  <span className={cn("font-medium", m.achieved ? "text-card-foreground" : "text-muted-foreground")}>
                    {m.label} ({m.days} days)
                  </span>
                  <span className="ml-auto text-[10px] text-muted-foreground">{m.reward}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LeadStreakRow({ leadStreak, index }: { leadStreak: LeadStreak; index: number }) {
  const typeIcon = {
    "email-open": <Mail className="w-3.5 h-3.5 text-info" />,
    "link-click": <Target className="w-3.5 h-3.5 text-accent" />,
    "reply": <Phone className="w-3.5 h-3.5 text-success" />,
  };

  const trendIcon = {
    rising: <TrendingUp className="w-3.5 h-3.5 text-success" />,
    stable: <Minus className="w-3.5 h-3.5 text-muted-foreground" />,
    declining: <TrendingDown className="w-3.5 h-3.5 text-destructive" />,
  };

  const streakLabel =
    leadStreak.streak >= 7 ? "🔥 Highly Engaged" :
    leadStreak.streak >= 4 ? "⚡ Engaged" : "👀 Watching";

  return (
    <div
      className={cn(
        "flex items-center gap-4 px-5 py-3.5 hover:bg-muted/30 transition-colors animate-slide-in",
        leadStreak.streak >= 7 && "bg-destructive/5"
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {typeIcon[leadStreak.type]}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-card-foreground">{leadStreak.leadName}</p>
        <p className="text-[10px] text-muted-foreground">{leadStreak.company}</p>
      </div>

      <span className="px-2 py-0.5 text-[9px] rounded-full bg-muted font-medium text-muted-foreground">
        {leadStreak.type.replace("-", " ")}
      </span>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <Flame className={cn("w-3.5 h-3.5", leadStreak.streak >= 7 ? "text-destructive" : "text-accent")} />
          <span className="text-sm font-bold text-card-foreground font-mono">{leadStreak.streak}d</span>
        </div>
        {trendIcon[leadStreak.trend]}
      </div>

      <span className={cn(
        "px-2 py-0.5 text-[9px] rounded-full font-bold",
        leadStreak.streak >= 7 ? "bg-destructive/10 text-destructive" :
        leadStreak.streak >= 4 ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"
      )}>
        {streakLabel}
      </span>
    </div>
  );
}
