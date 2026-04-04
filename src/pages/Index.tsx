import { useState, useCallback } from "react";
import { CRMSidebar } from "@/components/crm/CRMSidebar";
import { LeadTable } from "@/components/crm/LeadTable";
import { PipelineView } from "@/components/crm/PipelineView";
import { ScoringRulesView } from "@/components/crm/ScoringRulesView";
import { AnalyticsDashboard } from "@/components/crm/AnalyticsDashboard";
import { Gamification } from "@/components/crm/Gamification";
import { AIScoring } from "@/components/crm/AIScoring";
import { StreakSystem } from "@/components/crm/StreakSystem";
import { GlobalDesktop } from "@/components/crm/GlobalDesktop";
import { HomeDashboard } from "@/components/crm/HomeDashboard";
import { AddLeadDialog } from "@/components/crm/AddLeadDialog";
import { SendEmailDialog } from "@/components/crm/SendEmailDialog";
import { MOCK_LEADS, getScoreLevel, type Lead } from "@/data/mockLeads";
import { Plus, ChevronLeft } from "lucide-react";

type View = "dashboard" | "global-desktop" | "leads" | "pipeline" | "scoring" | "analytics" | "gamification" | "ai-scoring" | "streaks";

const PAGE_META: Record<View, { title: string; subtitle: string }> = {
  dashboard: { title: "Dashboard", subtitle: "Overview of your sales performance & streaks" },
  "global-desktop": { title: "Global Matrix", subtitle: "Real-time interaction stream & performance command" },
  leads: { title: "All Leads", subtitle: "Manage and track all your leads" },
  pipeline: { title: "Sales Pipeline", subtitle: "Visualize your sales funnel" },
  scoring: { title: "Scoring Rules", subtitle: "Configure lead scoring criteria" },
  analytics: { title: "Analytics", subtitle: "Deep insights into your sales performance" },
  gamification: { title: "Leaderboard", subtitle: "Sales team competition & achievements" },
  "ai-scoring": { title: "AI Lead Scoring", subtitle: "AI-powered conversion predictions & explainable scoring" },
  streaks: { title: "Streak System", subtitle: "Track engagement streaks for sales reps & leads" },
};

const Index = () => {
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [isSendEmailOpen, setIsSendEmailOpen] = useState(false);
  const [emailTargetLead, setEmailTargetLead] = useState<Lead | null>(null);

  const meta = PAGE_META[activeView];

  const handleUpdateLead = useCallback((leadId: string, updates: Partial<Lead>) => {
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        const updatedLead = { ...l, ...updates };
        // Recalculate score level if score changed
        if (updates.score !== undefined) {
          updatedLead.scoreLevel = getScoreLevel(updates.score);
        }
        return updatedLead;
      }
      return l;
    }));
  }, []);

  const handleAddLead = useCallback((newLeadData: Partial<Lead>) => {
    const newLead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      name: newLeadData.name || "New Lead",
      email: newLeadData.email || "",
      company: newLeadData.company || "Unknown",
      title: "Marketing Manager", // Default
      phone: "+1 (555) 000-0000", // Default
      status: "new",
      score: 10, // Default score as requested
      scoreLevel: getScoreLevel(10),
      source: newLeadData.source || "Website",
      assignedTo: "Alex Rivera",
      createdAt: new Date().toISOString().split("T")[0],
      lastActivity: new Date().toISOString().split("T")[0],
      interactions: [],
      tags: ["new-lead"],
    };

    setLeads(prev => [newLead, ...prev]);
  }, []);

  const triggerEmail = (lead: Lead) => {
    setEmailTargetLead(lead);
    setIsSendEmailOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-50 font-body selection:bg-indigo-500/30">
      <CRMSidebar activeView={activeView} onViewChange={setActiveView} />

      <main className="flex-1 overflow-auto flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Dashboard gets its own full-screen layout; all other views use the shared header */}
        {activeView === "dashboard" ? (
          <HomeDashboard
            leads={leads}
            onNavigate={(v) => setActiveView(v as View)}
            onAddLead={() => setIsAddLeadOpen(true)}
            onSendEmail={() => triggerEmail(leads[0])}
          />
        ) : (
          <>
            {/* Shared top header for non-dashboard views */}
            <div className="px-8 py-5 border-b border-white/5 bg-slate-950/40 backdrop-blur-xl sticky top-0 z-10 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button
                  onClick={() => setActiveView("dashboard")}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all duration-300 group"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                </button>
                <div>
                  <h1 className="font-heading font-bold text-xl text-white tracking-tight">{meta.title}</h1>
                  <p className="text-xs text-slate-400 mt-0.5">{meta.subtitle}</p>
                </div>
              </div>

              {activeView === "leads" && (
                <button
                  onClick={() => setIsAddLeadOpen(true)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 group shrink-0"
                >
                  <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
                  Add New Lead
                </button>
              )}
            </div>

            <div className="p-8 space-y-6 flex-1">
              {activeView === "leads" && <LeadTable leads={leads} onUpdateLead={handleUpdateLead} onSendEmail={triggerEmail} />}
              {activeView === "pipeline" && <PipelineView leads={leads} />}
              {activeView === "global-desktop" && <GlobalDesktop />}
              {activeView === "scoring" && <ScoringRulesView />}
              {activeView === "analytics" && <AnalyticsDashboard leads={leads} />}
              {activeView === "gamification" && <Gamification leads={leads} />}
              {activeView === "ai-scoring" && <AIScoring leads={leads} onNavigate={(v) => setActiveView(v as View)} />}
              {activeView === "streaks" && <StreakSystem leads={leads} onNavigate={(v) => setActiveView(v as View)} />}
            </div>
          </>
        )}
      </main>

      <AddLeadDialog
        isOpen={isAddLeadOpen}
        onClose={() => setIsAddLeadOpen(false)}
        onAdd={handleAddLead}
      />

      {emailTargetLead && (
        <SendEmailDialog
          lead={emailTargetLead}
          isOpen={isSendEmailOpen}
          onClose={() => { setIsSendEmailOpen(false); setEmailTargetLead(null); }}
          onUpdateLead={handleUpdateLead}
        />
      )}
    </div>
  );
};

export default Index;
