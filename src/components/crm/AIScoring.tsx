import { useMemo, useState } from "react";
import { Brain, Sparkles, TrendingUp, AlertTriangle, ChevronDown, ChevronUp, Lightbulb, BarChart3 } from "lucide-react";
import { ScoreBadge } from "./ScoreBadge";
import type { Lead } from "@/data/mockLeads";

interface AIScoringProps {
  leads: Lead[];
}

interface AIInsight {
  leadId: string;
  conversionProbability: number;
  predictedTimeline: string;
  sentiment: "positive" | "neutral" | "declining";
  factors: ScoringFactor[];
  recommendation: string;
  bestContactTime: string;
}

interface ScoringFactor {
  name: string;
  impact: number;
  direction: "positive" | "negative" | "neutral";
  description: string;
}

function generateAIInsight(lead: Lead): AIInsight {
  const interactionCount = lead.interactions.length;
  const replies = lead.interactions.filter(i => i.type === "replied").length;
  const clicks = lead.interactions.filter(i => i.type === "clicked").length;
  const bounces = lead.interactions.filter(i => i.type === "bounced").length;
  const opens = lead.interactions.filter(i => i.type === "opened").length;

  // Simulate ML model output
  let probability = Math.min(95, Math.max(5,
    20 + replies * 18 + clicks * 8 + opens * 3 - bounces * 15 + (lead.status === "won" ? 30 : 0)
  ));

  const factors: ScoringFactor[] = [];

  if (replies > 0) factors.push({
    name: "Email Replies",
    impact: replies * 25,
    direction: "positive",
    description: `${replies} reply${replies > 1 ? "ies" : ""} show active engagement`,
  });

  if (clicks > 0) factors.push({
    name: "Link Clicks",
    impact: clicks * 10,
    direction: "positive",
    description: `${clicks} link click${clicks > 1 ? "s" : ""} indicate content interest`,
  });

  if (opens > 0) factors.push({
    name: "Email Opens",
    impact: opens * 5,
    direction: "positive",
    description: `${opens} email${opens > 1 ? "s" : ""} opened — awareness confirmed`,
  });

  if (bounces > 0) factors.push({
    name: "Bounced Emails",
    impact: bounces * -10,
    direction: "negative",
    description: `${bounces} bounce${bounces > 1 ? "s" : ""} — may have invalid contact`,
  });

  const daysSinceActivity = Math.floor(
    (Date.now() - new Date(lead.lastActivity).getTime()) / 86400000
  );

  if (daysSinceActivity > 30) {
    factors.push({
      name: "Inactivity",
      impact: -15,
      direction: "negative",
      description: `${daysSinceActivity} days since last activity`,
    });
    probability = Math.max(5, probability - 15);
  } else {
    factors.push({
      name: "Recent Activity",
      impact: 10,
      direction: "positive",
      description: `Active ${daysSinceActivity} days ago`,
    });
  }

  if (lead.tags.includes("enterprise")) {
    factors.push({
      name: "Enterprise Account",
      impact: 15,
      direction: "positive",
      description: "Enterprise accounts convert 40% higher",
    });
    probability = Math.min(95, probability + 10);
  }

  const sentiment: AIInsight["sentiment"] =
    probability >= 60 ? "positive" : probability >= 30 ? "neutral" : "declining";

  const timeline =
    probability >= 70 ? "1-2 weeks" :
    probability >= 40 ? "3-4 weeks" : "6+ weeks";

  const recommendations = [
    probability >= 70 ? "Schedule a demo call — high conversion likelihood" :
    probability >= 40 ? "Send targeted case study to nurture interest" :
    "Re-engage with new value proposition or remove from pipeline",
  ];

  const times = ["9:00 AM", "10:30 AM", "2:00 PM", "11:00 AM"];
  const bestTime = times[Math.floor(lead.name.length % times.length)];

  return {
    leadId: lead.id,
    conversionProbability: probability,
    predictedTimeline: timeline,
    sentiment,
    factors: factors.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact)),
    recommendation: recommendations[0],
    bestContactTime: `${bestTime} (${["Mon", "Tue", "Wed", "Thu"][lead.name.length % 4]})`,
  };
}

export function AIScoring({ leads }: AIScoringProps) {
  const [expandedLead, setExpandedLead] = useState<string | null>(null);

  const insights = useMemo(
    () => leads.map(l => ({ lead: l, insight: generateAIInsight(l) }))
      .sort((a, b) => b.insight.conversionProbability - a.insight.conversionProbability),
    [leads]
  );

  const avgProbability = useMemo(
    () => Math.round(insights.reduce((s, i) => s + i.insight.conversionProbability, 0) / insights.length),
    [insights]
  );

  const getSentimentColor = (s: AIInsight["sentiment"]) =>
    s === "positive" ? "text-success" : s === "neutral" ? "text-accent" : "text-destructive";

  const getSentimentBg = (s: AIInsight["sentiment"]) =>
    s === "positive" ? "bg-success/10" : s === "neutral" ? "bg-accent/10" : "bg-destructive/10";

  return (
    <div className="space-y-6 animate-fade-up">
      {/* AI Header */}
      <div className="glass rounded-xl p-5 shadow-elevated bg-gradient-to-r from-primary/5 to-info/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Brain className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-sm text-card-foreground">AI Lead Scoring Engine</h3>
            <p className="text-[10px] text-muted-foreground">Powered by behavioral analysis & predictive modeling</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-2xl font-bold text-card-foreground font-heading">{avgProbability}%</p>
            <p className="text-[10px] text-muted-foreground">Avg Conversion Probability</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-2 rounded-lg bg-success/10">
            <p className="text-lg font-bold text-success">{insights.filter(i => i.insight.sentiment === "positive").length}</p>
            <p className="text-[9px] text-muted-foreground uppercase">High Intent</p>
          </div>
          <div className="text-center p-2 rounded-lg bg-accent/10">
            <p className="text-lg font-bold text-accent">{insights.filter(i => i.insight.sentiment === "neutral").length}</p>
            <p className="text-[9px] text-muted-foreground uppercase">Nurturing</p>
          </div>
          <div className="text-center p-2 rounded-lg bg-destructive/10">
            <p className="text-lg font-bold text-destructive">{insights.filter(i => i.insight.sentiment === "declining").length}</p>
            <p className="text-[9px] text-muted-foreground uppercase">At Risk</p>
          </div>
        </div>
      </div>

      {/* Lead Cards */}
      <div className="space-y-3">
        {insights.map(({ lead, insight }, idx) => {
          const isExpanded = expandedLead === lead.id;
          return (
            <div
              key={lead.id}
              className="glass rounded-xl shadow-elevated overflow-hidden animate-slide-in"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              {/* Summary Row */}
              <button
                onClick={() => setExpandedLead(isExpanded ? null : lead.id)}
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-muted/30 transition-colors text-left"
              >
                <ScoreBadge score={lead.score} level={lead.scoreLevel} size="sm" pulse={insight.conversionProbability >= 70} />

                <div className="flex-1 min-w-0">
                  <p className="font-heading font-semibold text-sm text-card-foreground">{lead.name}</p>
                  <p className="text-[10px] text-muted-foreground">{lead.company} · {lead.title}</p>
                </div>

                {/* AI Probability */}
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-info" />
                  <div className="text-right">
                    <p className="text-lg font-bold font-heading text-card-foreground">{insight.conversionProbability}%</p>
                    <p className="text-[9px] text-muted-foreground">conversion</p>
                  </div>
                </div>

                <span className={`px-2 py-0.5 text-[10px] rounded-full font-medium ${getSentimentBg(insight.sentiment)} ${getSentimentColor(insight.sentiment)}`}>
                  {insight.sentiment}
                </span>

                {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-5 pb-5 space-y-4 border-t border-border/30 pt-4 animate-fade-up">
                  {/* Score Factors */}
                  <div>
                    <h4 className="text-xs font-semibold text-card-foreground mb-2 flex items-center gap-1.5">
                      <BarChart3 className="w-3.5 h-3.5 text-muted-foreground" />
                      Why this score?
                    </h4>
                    <div className="space-y-2">
                      {insight.factors.map((f, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            f.direction === "positive" ? "bg-success" :
                            f.direction === "negative" ? "bg-destructive" : "bg-muted-foreground"
                          }`} />
                          <div className="flex-1">
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-card-foreground font-medium">{f.name}</span>
                              <span className={`text-xs font-mono font-bold ${
                                f.impact > 0 ? "text-success" : f.impact < 0 ? "text-destructive" : "text-muted-foreground"
                              }`}>
                                {f.impact > 0 ? "+" : ""}{f.impact} pts
                              </span>
                            </div>
                            <p className="text-[10px] text-muted-foreground">{f.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Insights Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <TrendingUp className="w-3.5 h-3.5 text-info mb-1" />
                      <p className="text-[10px] text-muted-foreground">Est. Timeline</p>
                      <p className="text-xs font-semibold text-card-foreground">{insight.predictedTimeline}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <Sparkles className="w-3.5 h-3.5 text-accent mb-1" />
                      <p className="text-[10px] text-muted-foreground">Best Contact</p>
                      <p className="text-xs font-semibold text-card-foreground">{insight.bestContactTime}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <AlertTriangle className="w-3.5 h-3.5 text-accent mb-1" />
                      <p className="text-[10px] text-muted-foreground">Risk Level</p>
                      <p className={`text-xs font-semibold ${getSentimentColor(insight.sentiment)}`}>
                        {insight.sentiment === "positive" ? "Low" : insight.sentiment === "neutral" ? "Medium" : "High"}
                      </p>
                    </div>
                  </div>

                  {/* AI Recommendation */}
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <Lightbulb className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">AI Recommendation</p>
                      <p className="text-xs text-card-foreground mt-0.5">{insight.recommendation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
