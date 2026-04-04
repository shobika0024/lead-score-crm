import { useMemo, useState } from "react";
import { Flame, Mail, Phone, Target, Trophy, TrendingUp, TrendingDown, Minus, CheckCircle, Circle, Zap, ArrowRight, ChevronUp, ChevronDown, BarChart3, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Lead } from "@/data/mockLeads";
import { SALESPERSON_STREAKS, generateLeadStreaks, type Streak, type LeadStreak } from "@/data/streakData";

interface StreakSystemProps {
  leads: Lead[];
}

export function StreakSystem({ leads, onNavigate }: { leads: Lead[]; onNavigate?: (view: string) => void }) {
  const [activeTab, setActiveTab] = useState<"my-streaks" | "lead-streaks">("my-streaks");
  const leadStreaks = useMemo(() => generateLeadStreaks(leads), [leads]);

  const totalActiveStreaks = SALESPERSON_STREAKS.filter(s => s.isActive).length;
  const totalStreakDays = SALESPERSON_STREAKS.reduce((s, st) => s + st.currentStreak, 0);
  const milestonesAchieved = SALESPERSON_STREAKS.reduce(
    (s, st) => s + st.milestones.filter(m => m.achieved).length, 0
  );

  return (
    <div className="space-y-10 animate-fade-up max-w-5xl mx-auto">
      {/* Header Stats — Impactful Design */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={<Flame className="w-8 h-8 text-rose-500 animate-pulse" />}
          value={totalActiveStreaks}
          label="Active Streaks"
          gradient="from-rose-500/20 to-transparent"
        />
        <StatCard
          icon={<Zap className="w-8 h-8 text-amber-500" />}
          value={totalStreakDays}
          label="Cumulative Days"
          gradient="from-amber-500/20 to-transparent"
        />
        <StatCard
          icon={<Trophy className="w-8 h-8 text-indigo-500" />}
          value={milestonesAchieved}
          label="Milestones Hit"
          gradient="from-indigo-500/20 to-transparent"
        />
      </div>

      {/* Navigation Tabs — Premium Toggle */}
      <div className="flex justify-center">
        <div className="bg-slate-900/60 p-1.5 rounded-[2rem] border border-white/5 backdrop-blur-xl flex gap-1">
          {[
            { id: "my-streaks", label: "My Activity", emoji: "🔥" },
            { id: "lead-streaks", label: "Lead Engagement", emoji: "📧" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-7 py-3 rounded-[1.5rem] text-sm font-black transition-all duration-300 flex items-center gap-2",
                activeTab === tab.id
                  ? "bg-gradient-to-r from-rose-500 to-orange-600 text-white shadow-xl shadow-rose-500/20"
                  : "text-slate-500 hover:text-white"
              )}
            >
              <span className="text-lg">{tab.emoji}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "my-streaks" && (
        <div className="grid grid-cols-1 gap-6">
          {SALESPERSON_STREAKS.map((streak, idx) => (
            <StreakDetailCard key={streak.id} streak={streak} index={idx} />
          ))}
        </div>
      )}

      {activeTab === "lead-streaks" && (
        <div className="space-y-4">
          <div className="rounded-[2.5rem] border border-white/10 bg-slate-900/40 backdrop-blur-3xl overflow-hidden">
            <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Mail className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="font-heading font-black text-lg text-white">Lead Engagement Streaks</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest">{leadStreaks.length} Hot Channels</span>
            </div>
            <div className="divide-y divide-white/5">
              {leadStreaks.map((ls, idx) => (
                <LeadStreakRow key={ls.leadId} leadStreak={ls} index={idx} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, value, label, gradient }: { icon: React.ReactNode, value: number, label: string, gradient: string }) {
  return (
    <div className={cn(
      "group relative overflow-hidden rounded-[2rem] border border-white/5 bg-slate-900/40 backdrop-blur-xl p-6 transition-all hover:-translate-y-1 hover:border-white/10",
    )}>
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity", gradient)} />
      <div className="relative z-10 flex flex-col items-center text-center space-y-3">
        <div className="p-3 rounded-2xl bg-white/5 border border-white/5 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div>
          <p className="text-3xl font-black text-white font-heading tracking-tight">{value}</p>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">{label}</p>
        </div>
      </div>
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
        "group relative rounded-[2rem] border transition-all duration-500 overflow-hidden",
        expanded
          ? "bg-slate-900/60 border-white/10 shadow-2xl"
          : "bg-slate-900/20 border-white/5 hover:bg-slate-900/40"
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className={cn(
        "absolute inset-0 bg-gradient-to-r from-rose-500/10 to-transparent transition-opacity",
        expanded ? "opacity-100" : "opacity-0 group-hover:opacity-100"
      )} />

      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="relative z-10 w-full flex items-center gap-6 px-7 py-6 text-left"
      >
        <div className={cn(
          "w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-2xl border transition-all duration-500",
          streak.isActive
            ? "bg-gradient-to-br from-rose-500 to-orange-600 border-rose-400/50 shadow-lg shadow-rose-500/30"
            : "bg-slate-800 border-white/5"
        )}>
          {streak.emoji}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-black text-lg text-white group-hover:text-rose-400 transition-colors">{streak.label}</h3>
          <p className="text-xs text-slate-500 font-medium">{streak.description}</p>
        </div>

        <div className="text-right">
          <div className="flex items-baseline gap-1 justify-end leading-none">
            <span className="text-3xl font-black text-white font-heading">{streak.currentStreak}</span>
            <span className="text-rose-500 font-bold text-sm uppercase tracking-widest">Days</span>
          </div>
          {streak.isActive && (
            <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mt-1">Live 🔥</span>
          )}
        </div>

        <div className="p-2 rounded-xl bg-white/5 text-slate-500 group-hover:text-white transition-colors">
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {expanded && (
        <div className="relative z-10 px-8 pb-8 space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* History Tracker */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-rose-500" />
                30-Day Velocity
              </h4>
              <div className="p-5 rounded-[2rem] bg-slate-950/60 border border-white/5">
                <div className="grid grid-cols-10 gap-2">
                  {streak.history.map((active, i) => (
                    <div
                      key={i}
                      className={cn(
                        "aspect-square rounded-lg flex items-center justify-center text-[8px] font-black transition-all",
                        active
                          ? "bg-rose-500/80 text-white shadow-glow-streak hover:scale-110"
                          : "bg-white/5 text-slate-600 border border-white/5"
                      )}
                    >
                      {active ? "✓" : i + 1}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <span>Active: {streak.history.filter(Boolean).length} Days</span>
                  <span>Best: {streak.longestStreak} Days</span>
                </div>
              </div>
            </div>

            {/* Milestones & Progress */}
            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                Mission Progress
              </h4>

              {nextMilestone && (
                <div className="relative p-[1px] rounded-[2rem] bg-gradient-to-br from-indigo-500/40 to-purple-500/40 group/milestone">
                  <div className="bg-slate-950 rounded-[2rem] p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl group-hover/milestone:scale-125 transition-transform">{nextMilestone.emoji}</span>
                        <div>
                          <p className="text-xs font-black text-white">{nextMilestone.label}</p>
                          <p className="text-[10px] text-slate-500 font-medium">Goal: Reach {nextMilestone.days} days</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-indigo-400">{Math.round(progressToNext)}%</p>
                        <p className="text-[9px] text-slate-600 font-bold uppercase">{nextMilestone.days - streak.currentStreak} left</p>
                      </div>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000"
                        style={{ width: `${progressToNext}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black text-indigo-300 bg-indigo-500/10 px-3 py-2 rounded-xl border border-indigo-500/20">
                      <Sparkles className="w-3 h-3" />
                      Reward: {nextMilestone.reward}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {streak.milestones.map((m, i) => (
                  <div key={i} className={cn(
                    "shrink-0 px-4 py-2 rounded-xl text-[10px] font-black flex items-center gap-2 border transition-all",
                    m.achieved
                      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                      : "bg-white/5 border-white/5 text-slate-600"
                  )}>
                    {m.achieved ? <CheckCircle className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
                    {m.emoji} {m.days}d
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LeadStreakRow({ leadStreak, index, onNavigate }: { leadStreak: LeadStreak; index: number; onNavigate?: (view: string) => void }) {
  const typeIcon = {
    "email-open": <Mail className="w-4 h-4" />,
    "link-click": <Target className="w-4 h-4" />,
    "reply": <Zap className="w-4 h-4" />,
  };

  const trendIcon = {
    rising: <TrendingUp className="w-4 h-4 text-emerald-400" />,
    stable: <Minus className="w-4 h-4 text-slate-600" />,
    declining: <TrendingDown className="w-4 h-4 text-rose-500" />,
  };

  const streakLabel =
    leadStreak.streak >= 7 ? "High Orbit" :
      leadStreak.streak >= 4 ? "Stationary" : "Launching";

  return (
    <div
      onClick={() => onNavigate?.("leads")}
      className={cn(
        "group flex items-center gap-6 px-8 py-5 hover:bg-white/[0.02] transition-colors animate-slide-in cursor-pointer",
        leadStreak.streak >= 7 && "bg-rose-500/[0.02]"
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 text-slate-400 group-hover:text-white group-hover:border-white/20 transition-all">
        {typeIcon[leadStreak.type]}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-black text-white leading-tight">{leadStreak.leadName}</p>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">{leadStreak.company}</p>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5 font-heading font-black text-lg text-white">
              {leadStreak.streak}
              <Flame className={cn("w-4 h-4", leadStreak.streak >= 7 ? "text-rose-500" : "text-amber-500")} />
            </div>
            <p className="text-[8px] text-slate-600 font-black uppercase tracking-widest leading-none">Day Streak</p>
          </div>
          {trendIcon[leadStreak.trend]}
        </div>

        <div className={cn(
          "w-24 text-center py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all",
          leadStreak.streak >= 7 ? "bg-rose-500/10 border-rose-500/20 text-rose-500 shadow-glow-streak" :
            leadStreak.streak >= 4 ? "bg-amber-500/10 border-amber-500/20 text-amber-500" : "bg-white/5 border-white/10 text-slate-500"
        )}>
          {streakLabel}
        </div>
      </div>
    </div>
  );
}
