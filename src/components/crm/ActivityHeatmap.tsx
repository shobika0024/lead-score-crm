import { cn } from "@/lib/utils";
import { useMemo } from "react";

interface ActivityHeatmapProps {
  data: { date: string; count: number }[];
}

export function ActivityHeatmap({ data }: ActivityHeatmapProps) {
  const { weeks, maxCount } = useMemo(() => {
    const map = new Map(data.map(d => [d.date, d.count]));
    const today = new Date();
    const days: { date: string; count: number; dayOfWeek: number }[] = [];

    for (let i = 83; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split("T")[0];
      days.push({ date: key, count: map.get(key) || 0, dayOfWeek: d.getDay() });
    }

    const weeks: typeof days[] = [];
    let currentWeek: typeof days = [];
    days.forEach(day => {
      if (day.dayOfWeek === 0 && currentWeek.length > 0) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      currentWeek.push(day);
    });
    if (currentWeek.length) weeks.push(currentWeek);

    const maxCount = Math.max(...days.map(d => d.count), 1);
    return { weeks, maxCount };
  }, [data]);

  const getIntensity = (count: number) => {
    if (count === 0) return "bg-muted/60";
    const ratio = count / maxCount;
    if (ratio <= 0.25) return "bg-success/20";
    if (ratio <= 0.5) return "bg-success/40";
    if (ratio <= 0.75) return "bg-success/70";
    return "bg-success";
  };

  const dayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];

  return (
    <div className="glass rounded-xl p-5 shadow-elevated">
      <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Activity Heatmap</h3>
      <div className="flex gap-1">
        <div className="flex flex-col gap-1 mr-1.5">
          {dayLabels.map((label, i) => (
            <div key={i} className="h-3 flex items-center">
              <span className="text-[9px] text-muted-foreground w-5">{label}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-[3px] flex-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {Array.from({ length: 7 }).map((_, di) => {
                const day = week.find(d => d.dayOfWeek === di);
                return (
                  <div
                    key={di}
                    className={cn(
                      "w-3 h-3 rounded-[3px] transition-colors",
                      day ? getIntensity(day.count) : "bg-transparent"
                    )}
                    title={day ? `${day.date}: ${day.count} actions` : ""}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-1.5 mt-3 justify-end">
        <span className="text-[9px] text-muted-foreground">Less</span>
        {["bg-muted/60", "bg-success/20", "bg-success/40", "bg-success/70", "bg-success"].map((cls, i) => (
          <div key={i} className={cn("w-3 h-3 rounded-[3px]", cls)} />
        ))}
        <span className="text-[9px] text-muted-foreground">More</span>
      </div>
    </div>
  );
}
