import { useMemo, useState } from "react";
import { Brain, Sparkles, TrendingUp, AlertTriangle, ChevronDown, ChevronUp, Lightbulb, BarChart3 } from "lucide-react";
import { ScoreBadge } from "./ScoreBadge";
import type { Lead } from "@/data/mockLeads";
import { cn } from "@/lib/utils";

interface AIScoringProps {
  leads: Lead[];
  onNavigate?: (view: string) => void;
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

export function AIScoring({ leads, onNavigate }: AIScoringProps) {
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
    s === "positive" ? "text-emerald-400" : s === "neutral" ? "text-amber-400" : "text-rose-400";

  const getSentimentBg = (s: AIInsight["sentiment"]) =>
    s === "positive" ? "bg-emerald-500/10 border-emerald-500/20" : 
    s === "neutral" ? "bg-amber-500/10 border-amber-500/20" : 
    "bg-rose-500/10 border-rose-500/20";

  return (
    <div className="space-y-8 animate-fade-up max-w-5xl mx-auto">
      {/* AI Header — Premium Glassmorphism Card */}
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900/40 backdrop-blur-3xl p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] -ml-32 -mb-32" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex items-center gap-5 flex-1">
            <div className="w-16 h-16 rounded-[2rem] bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-black text-2xl text-white tracking-tight">AI Scoring Engine</h3>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-[0.2em] mt-1">Predictive Intelligence v2.4</p>
            </div>
          </div>
          
          <div className="flex gap-6 items-center">
            <div className="text-right">
              <div className="flex items-baseline gap-1 justify-end">
                <span className="text-4xl font-black text-white font-heading">{avgProbability}</span>
                <span className="text-indigo-400 font-bold text-lg">%</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Global Conv. Probability</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "High", val: insights.filter(i => i.insight.sentiment === "positive").length, color: "text-emerald-400" },
                { label: "Mid", val: insights.filter(i => i.insight.sentiment === "neutral").length, color: "text-amber-400" },
                { label: "Low", val: insights.filter(i => i.insight.sentiment === "declining").length, color: "text-rose-400" }
              ].map(stat => (
                <div key={stat.label} className="text-center px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
                  <p className={cn("text-sm font-black", stat.color)}>{stat.val}</p>
                  <p className="text-[8px] text-slate-500 font-bold uppercase">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lead Grid/Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em]">Analysis Pipeline</h4>
          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
            <Sparkles className="w-3 h-3 text-indigo-400" />
            LIVE UPDATES ACTIVE
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {insights.map(({ lead, insight }, idx) => {
            const isExpanded = expandedLead === lead.id;
            return (
              <div
                key={lead.id}
                className={cn(
                  "group relative rounded-[2rem] border transition-all duration-500 overflow-hidden",
                  isExpanded 
                    ? "bg-slate-900/60 border-white/10 shadow-2xl scale-[1.01]" 
                    : "bg-slate-900/20 border-white/5 hover:bg-slate-900/40 hover:border-white/10"
                )}
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-br transition-opacity duration-500 opacity-0 group-hover:opacity-10",
                  insight.conversionProbability >= 70 ? "from-indigo-500" : 
                  insight.conversionProbability >= 40 ? "from-amber-500" : "from-rose-500",
                  "to-transparent"
                )} />

                {/* Summary Row */}
                <button
                  onClick={() => setExpandedLead(isExpanded ? null : lead.id)}
                  className="relative z-10 w-full flex flex-col md:flex-row items-center gap-6 px-7 py-5 text-left"
                >
                  <div className="flex items-center gap-5 flex-1 min-w-0">
                    <div className="relative">
                      <ScoreBadge score={lead.score} level={lead.scoreLevel} size="md" pulse={insight.conversionProbability >= 70} />
                      {insight.conversionProbability >= 80 && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center border-2 border-slate-900">
                          <Sparkles className="w-2 h-2 text-white" />
                        </div>
                      )}
                    </div>
                    <div 
                      onClick={(e) => { e.stopPropagation(); onNavigate?.("leads"); }}
                      className="cursor-pointer"
                    >
                      <p className="font-heading font-bold text-base text-white group-hover:text-indigo-300 transition-colors">{lead.name}</p>
                      <p className="text-[11px] text-slate-500 font-medium">{lead.company} · {lead.title}</p>
                    </div>
                  </div>

                  <div 
                    onClick={() => onNavigate?.("leads")}
                    className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end cursor-pointer"
                  >
                    {/* Prob Chart Mini */}
                    <div className="flex flex-col items-end">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-black text-white">{insight.conversionProbability}%</span>
                        <TrendingUp className={cn("w-4 h-4", insight.conversionProbability >= 60 ? "text-emerald-400" : "text-rose-400")} />
                      </div>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Confidence Score</p>
                    </div>

                    <div className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border transition-all",
                      getSentimentBg(insight.sentiment),
                      getSentimentColor(insight.sentiment)
                    )}>
                      {insight.sentiment}
                    </div>

                    <div className="p-2 rounded-xl bg-white/5 text-slate-500 group-hover:text-white transition-colors">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="relative z-10 px-7 pb-7 space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Score Factors */}
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                           <BarChart3 className="w-4 h-4 text-indigo-400" />
                           Behavioral Insights
                        </h4>
                        <div className="space-y-3">
                          {insight.factors.map((f, i) => (
                            <div key={i} className="group/factor p-3 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs text-white font-bold">{f.name}</span>
                                <span className={cn(
                                  "text-[10px] font-black px-2 py-0.5 rounded-lg",
                                  f.impact > 0 ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
                                )}>
                                  {f.impact > 0 ? "+" : ""}{f.impact}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{f.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Prediction Engine Details */}
                      <div className="space-y-4">
                         <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Brain className="w-4 h-4 text-purple-400" />
                            ML Prediction Layer
                         </h4>
                         
                         <div className="grid grid-cols-2 gap-3">
                            <div className="p-4 rounded-[1.5rem] bg-slate-950/60 border border-white/5 space-y-1">
                               <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Est. Close</p>
                               <p className="text-sm font-black text-white">{insight.predictedTimeline}</p>
                            </div>
                            <div className="p-4 rounded-[1.5rem] bg-slate-950/60 border border-white/5 space-y-1">
                               <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Best Reachout</p>
                               <p className="text-sm font-black text-white">{insight.bestContactTime}</p>
                            </div>
                         </div>

                         {/* AI Recommendation Box */}
                         <div className="relative group/rec p-[1px] rounded-[1.5rem] bg-gradient-to-br from-indigo-500/50 to-purple-600/50">
                            <div className="bg-slate-950 rounded-[1.5rem] p-5">
                               <div className="flex items-start gap-4">
                                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20">
                                     <Lightbulb className="w-5 h-5 text-indigo-400" />
                                  </div>
                                  <div>
                                     <p className="text-[9px] text-indigo-400 font-black uppercase tracking-[0.2em] mb-1">Strategist Advice</p>
                                     <p className="text-xs text-slate-200 font-medium leading-relaxed">{insight.recommendation}</p>
                                  </div>
                               </div>
                            </div>
                         </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
