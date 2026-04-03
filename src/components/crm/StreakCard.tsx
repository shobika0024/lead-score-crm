import { Flame, TrendingUp, Calendar, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface StreakCardProps {
  currentStreak: number;
  longestStreak: number;
  todayActions: number;
  weeklyTarget: number;
  weeklyDone: number;
}

export function StreakCard({ currentStreak, longestStreak, todayActions, weeklyTarget, weeklyDone }: StreakCardProps) {
  const weeklyPct = Math.min((weeklyDone / weeklyTarget) * 100, 100);
  const isOnFire = currentStreak >= 7;

  return (
    <div className={cn(
      "rounded-xl p-5 relative overflow-hidden transition-all duration-500",
      isOnFire ? "gradient-streak shadow-glow-streak" : "gradient-primary shadow-elevated"
    )}>
      {/* Background decoration */}
      <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/5" />
      <div className="absolute -right-2 -bottom-8 w-24 h-24 rounded-full bg-white/5" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center",
              isOnFire ? "bg-white/20" : "bg-white/10"
            )}>
              <Flame className={cn("w-5 h-5 text-white", isOnFire && "animate-score-pulse")} />
            </div>
            <div>
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider">Current Streak</p>
              <p className="text-white text-2xl font-bold font-heading leading-none mt-0.5">
                {currentStreak} <span className="text-sm font-normal text-white/60">days</span>
              </p>
            </div>
          </div>
          {isOnFire && (
            <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider animate-score-pulse">
              🔥 On Fire
            </span>
          )}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white/10 rounded-lg p-2.5 text-center">
            <TrendingUp className="w-3.5 h-3.5 text-white/60 mx-auto mb-1" />
            <p className="text-white text-sm font-bold">{longestStreak}</p>
            <p className="text-white/50 text-[10px]">Best Streak</p>
          </div>
          <div className="bg-white/10 rounded-lg p-2.5 text-center">
            <Zap className="w-3.5 h-3.5 text-white/60 mx-auto mb-1" />
            <p className="text-white text-sm font-bold">{todayActions}</p>
            <p className="text-white/50 text-[10px]">Today</p>
          </div>
          <div className="bg-white/10 rounded-lg p-2.5 text-center">
            <Calendar className="w-3.5 h-3.5 text-white/60 mx-auto mb-1" />
            <p className="text-white text-sm font-bold">{weeklyDone}/{weeklyTarget}</p>
            <p className="text-white/50 text-[10px]">This Week</p>
          </div>
        </div>

        {/* Weekly progress bar */}
        <div>
          <div className="flex justify-between text-[10px] text-white/50 mb-1.5">
            <span>Weekly Goal</span>
            <span>{Math.round(weeklyPct)}%</span>
          </div>
          <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-white/80 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${weeklyPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
