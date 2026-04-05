import { cn } from "@/lib/utils";
import type { ScoreLevel } from "@/data/mockLeads";

interface ScoreBadgeProps {
  score: number;
  level: ScoreLevel;
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
}

const sizeClasses = {
  sm: "w-9 h-9 text-xs",
  md: "w-11 h-11 text-sm",
  lg: "w-16 h-16 text-xl font-bold",
};

const levelClasses: Record<ScoreLevel, string> = {
  hot: "gradient-hot text-white shadow-[0_0_16px_hsl(var(--score-hot)/0.35)]",
  warm: "gradient-warm text-white shadow-[0_0_14px_hsl(var(--score-warm)/0.3)]",
  cold: "gradient-cold text-white shadow-[0_0_10px_hsl(var(--score-cold)/0.25)]",
};

export function ScoreBadge({ score, level, size = "md", pulse = false }: ScoreBadgeProps) {
  return (
    <div
      className={cn(
        "rounded-xl flex items-center justify-center font-semibold transition-all duration-300",
        sizeClasses[size],
        levelClasses[level],
        pulse && level === "hot" && "animate-score-pulse"
      )}
    >
      {score}
    </div>
  );
}
