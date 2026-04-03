import { useState, useMemo } from "react";
import { Users, Mail, Target, Flame, TrendingUp, Award } from "lucide-react";
import { CRMSidebar } from "@/components/crm/CRMSidebar";
import { MetricCard } from "@/components/crm/MetricCard";
import { LeadTable } from "@/components/crm/LeadTable";
import { PipelineView } from "@/components/crm/PipelineView";
import { ScoringRulesView } from "@/components/crm/ScoringRulesView";
import { ScoreBadge } from "@/components/crm/ScoreBadge";
import { StreakCard } from "@/components/crm/StreakCard";
import { ActivityHeatmap } from "@/components/crm/ActivityHeatmap";
import { AnalyticsDashboard } from "@/components/crm/AnalyticsDashboard";
import { Gamification } from "@/components/crm/Gamification";
import { AIScoring } from "@/components/crm/AIScoring";
import { StreakSystem } from "@/components/crm/StreakSystem";
import { MOCK_LEADS } from "@/data/mockLeads";
import { STREAK_DATA, HEATMAP_DATA } from "@/data/streakData";

type View = "dashboard" | "leads" | "pipeline" | "scoring" | "analytics" | "gamification" | "ai-scoring" | "streaks";

const Index = () => {
  const [activeView, setActiveView] = useState<View>("dashboard");

  const metrics = useMemo(() => {
    const total = MOCK_LEADS.length;
    const hot = MOCK_LEADS.filter(l => l.scoreLevel === "hot").length;
    const avgScore = Math.round(MOCK_LEADS.reduce((sum, l) => sum + l.score, 0) / total);
    const totalInteractions = MOCK_LEADS.reduce((sum, l) => sum + l.interactions.length, 0);
    const wonDeals = MOCK_LEADS.filter(l => l.status === "won").length;
    return { total, hot, avgScore, totalInteractions, wonDeals };
  }, []);

  const topLeads = useMemo(() =>
    [...MOCK_LEADS].sort((a, b) => b.score - a.score).slice(0, 5),
  []);

  return (
    <div className="flex min-h-screen bg-background">
      <CRMSidebar activeView={activeView} onViewChange={setActiveView} />

      <main className="flex-1 overflow-auto">
        <div className="px-8 py-5 border-b glass-strong">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading font-bold text-xl text-foreground tracking-tight">
                {activeView === "dashboard" && "Dashboard"}
                {activeView === "leads" && "All Leads"}
                {activeView === "pipeline" && "Sales Pipeline"}
                {activeView === "scoring" && "Scoring Rules"}
                {activeView === "analytics" && "Analytics"}
                {activeView === "gamification" && "Leaderboard"}
                {activeView === "ai-scoring" && "AI Lead Scoring"}
                {activeView === "streaks" && "Streak System"}
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                {activeView === "dashboard" && "Overview of your sales performance & streaks"}
                {activeView === "leads" && "Manage and track all your leads"}
                {activeView === "pipeline" && "Visualize your sales funnel"}
                {activeView === "scoring" && "Configure lead scoring criteria"}
                {activeView === "analytics" && "Deep insights into your sales performance"}
                {activeView === "gamification" && "Sales team competition & achievements"}
                {activeView === "ai-scoring" && "AI-powered conversion predictions & explainable scoring"}
                {activeView === "streaks" && "Track engagement streaks for sales reps & leads"}
              </p>
            </div>
            {activeView === "dashboard" && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-success animate-score-pulse" />
                {STREAK_DATA.currentStreak} day streak
              </div>
            )}
          </div>
        </div>

        <div className="p-8 space-y-6">
          {activeView === "dashboard" && (
            <>
              {/* Metrics row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard title="Total Leads" value={metrics.total} icon={Users} trend={{ value: 12, positive: true }} />
                <MetricCard title="Hot Leads" value={metrics.hot} icon={Flame} subtitle="Score ≥ 60" trend={{ value: 8, positive: true }} accentColor="accent" />
                <MetricCard title="Avg Score" value={metrics.avgScore} icon={Target} trend={{ value: 5, positive: true }} accentColor="info" />
                <MetricCard title="Won Deals" value={metrics.wonDeals} icon={Award} trend={{ value: 23, positive: true }} accentColor="success" />
              </div>

              {/* Streak + Heatmap row */}
              <div className="grid lg:grid-cols-3 gap-4">
                <StreakCard {...STREAK_DATA} />
                <div className="lg:col-span-2">
                  <ActivityHeatmap data={HEATMAP_DATA} />
                </div>
              </div>

              {/* Leads + Top scored */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <h2 className="font-heading font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    Recent Leads
                  </h2>
                  <LeadTable leads={MOCK_LEADS} />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                    Top Scored Leads
                  </h2>
                  <div className="glass rounded-xl divide-y divide-border/50 shadow-elevated animate-fade-up">
                    {topLeads.map((lead, idx) => (
                      <div key={lead.id} className="flex items-center gap-3 px-4 py-3.5 animate-slide-in hover:bg-muted/30 transition-colors" style={{ animationDelay: `${idx * 60}ms` }}>
                        <span className="text-xs font-bold text-muted-foreground w-5 font-mono">#{idx + 1}</span>
                        <ScoreBadge score={lead.score} level={lead.scoreLevel} size="sm" pulse={idx === 0} />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-card-foreground truncate">{lead.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{lead.company}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeView === "leads" && <LeadTable leads={MOCK_LEADS} />}
          {activeView === "pipeline" && <PipelineView leads={MOCK_LEADS} />}
          {activeView === "scoring" && <ScoringRulesView />}
          {activeView === "analytics" && <AnalyticsDashboard leads={MOCK_LEADS} />}
          {activeView === "gamification" && <Gamification leads={MOCK_LEADS} />}
          {activeView === "ai-scoring" && <AIScoring leads={MOCK_LEADS} />}
          {activeView === "streaks" && <StreakSystem leads={MOCK_LEADS} />}
        </div>
      </main>
    </div>
  );
};

export default Index;
