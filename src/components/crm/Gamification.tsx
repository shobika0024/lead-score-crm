import { useMemo } from "react";
import { Trophy, Medal, Star, Flame, Target, Zap, Crown, Award } from "lucide-react";
import type { Lead } from "@/data/mockLeads";

interface GamificationProps {
  leads: Lead[];
}

interface SalesRep {
  name: string;
  avatar: string;
  points: number;
  conversions: number;
  leadsHandled: number;
  badges: Badge[];
  rank: number;
}

interface Badge {
  name: string;
  icon: typeof Trophy;
  color: string;
  description: string;
}

const ALL_BADGES: Badge[] = [
  { name: "🏆 Top Seller", icon: Crown, color: "text-accent", description: "Most conversions this week" },
  { name: "🔥 On Fire", icon: Flame, color: "text-destructive", description: "5+ deals in a streak" },
  { name: "⚡ Speed Demon", icon: Zap, color: "text-info", description: "Fastest response time" },
  { name: "🎯 Sharpshooter", icon: Target, color: "text-success", description: "80%+ conversion rate" },
  { name: "⭐ Rising Star", icon: Star, color: "text-accent", description: "Most improved this month" },
  { name: "🏅 Veteran", icon: Medal, color: "text-primary", description: "100+ leads handled" },
];

export function Gamification({ leads }: GamificationProps) {
  const leaderboard = useMemo(() => {
    const repMap: Record<string, { conversions: number; leads: number; interactions: number }> = {};
    leads.forEach(l => {
      if (!repMap[l.assignedTo]) repMap[l.assignedTo] = { conversions: 0, leads: 0, interactions: 0 };
      repMap[l.assignedTo].leads++;
      repMap[l.assignedTo].interactions += l.interactions.length;
      if (l.status === "won") repMap[l.assignedTo].conversions++;
    });

    const reps: SalesRep[] = Object.entries(repMap)
      .map(([name, data]) => {
        const points = data.conversions * 100 + data.interactions * 5 + data.leads * 10;
        const badges: Badge[] = [];
        if (data.conversions >= 1) badges.push(ALL_BADGES[0]);
        if (data.interactions >= 10) badges.push(ALL_BADGES[1]);
        if (data.leads >= 3) badges.push(ALL_BADGES[2]);
        const rate = data.leads > 0 ? data.conversions / data.leads : 0;
        if (rate >= 0.3) badges.push(ALL_BADGES[3]);
        if (data.interactions >= 5) badges.push(ALL_BADGES[4]);
        return {
          name,
          avatar: name.split(" ").map(w => w[0]).join(""),
          points,
          conversions: data.conversions,
          leadsHandled: data.leads,
          badges,
          rank: 0,
        };
      })
      .sort((a, b) => b.points - a.points)
      .map((rep, idx) => ({ ...rep, rank: idx + 1 }));

    return reps;
  }, [leads]);

  const teamStats = useMemo(() => {
    const totalPoints = leaderboard.reduce((s, r) => s + r.points, 0);
    const totalConversions = leaderboard.reduce((s, r) => s + r.conversions, 0);
    const totalBadges = leaderboard.reduce((s, r) => s + r.badges.length, 0);
    return { totalPoints, totalConversions, totalBadges };
  }, [leaderboard]);

  const getRankStyles = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-r from-accent/20 to-accent/5 border-accent/30";
    if (rank === 2) return "bg-gradient-to-r from-muted/80 to-muted/30 border-border";
    if (rank === 3) return "bg-gradient-to-r from-amber-900/10 to-amber-900/5 border-amber-700/20";
    return "bg-card border-border";
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-accent" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-muted-foreground" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />;
    return <span className="text-sm font-bold text-muted-foreground font-mono">#{rank}</span>;
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Team Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass rounded-xl p-5 shadow-elevated text-center">
          <Trophy className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold font-heading text-card-foreground">{teamStats.totalPoints.toLocaleString()}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Total Team Points</p>
        </div>
        <div className="glass rounded-xl p-5 shadow-elevated text-center">
          <Target className="w-8 h-8 text-success mx-auto mb-2" />
          <p className="text-2xl font-bold font-heading text-card-foreground">{teamStats.totalConversions}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Total Conversions</p>
        </div>
        <div className="glass rounded-xl p-5 shadow-elevated text-center">
          <Star className="w-8 h-8 text-info mx-auto mb-2" />
          <p className="text-2xl font-bold font-heading text-card-foreground">{teamStats.totalBadges}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Badges Earned</p>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="glass rounded-xl shadow-elevated overflow-hidden">
        <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-accent" />
          <h3 className="font-heading font-bold text-sm text-card-foreground">Sales Leaderboard</h3>
          <span className="ml-auto text-[10px] text-muted-foreground uppercase tracking-wider">This Week</span>
        </div>
        <div className="divide-y divide-border/30">
          {leaderboard.map((rep, idx) => (
            <div
              key={rep.name}
              className={`flex items-center gap-4 px-5 py-4 transition-all duration-300 border-l-2 ${getRankStyles(rep.rank)} animate-slide-in`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="w-8 flex justify-center">{getRankIcon(rep.rank)}</div>

              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground shadow-lg">
                {rep.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-heading font-semibold text-sm text-card-foreground">{rep.name}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-[10px] text-muted-foreground">{rep.leadsHandled} leads</span>
                  <span className="text-[10px] text-success font-medium">{rep.conversions} won</span>
                </div>
              </div>

              {/* Badges */}
              <div className="flex gap-1 flex-wrap max-w-[140px]">
                {rep.badges.slice(0, 3).map(badge => (
                  <span
                    key={badge.name}
                    className="px-1.5 py-0.5 text-[9px] rounded-md bg-muted font-medium text-muted-foreground"
                    title={badge.description}
                  >
                    {badge.name}
                  </span>
                ))}
              </div>

              {/* Points */}
              <div className="text-right">
                <p className="text-lg font-bold font-heading text-card-foreground">{rep.points.toLocaleString()}</p>
                <p className="text-[10px] text-muted-foreground">pts</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Badges */}
      <div className="glass rounded-xl p-5 shadow-elevated">
        <h3 className="font-heading font-bold text-sm text-card-foreground mb-4 flex items-center gap-2">
          <Star className="w-4 h-4 text-accent" />
          Available Badges
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_BADGES.map(badge => (
            <div key={badge.name} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/80 transition-colors">
              <badge.icon className={`w-5 h-5 ${badge.color}`} />
              <div>
                <p className="text-xs font-semibold text-card-foreground">{badge.name}</p>
                <p className="text-[10px] text-muted-foreground">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
