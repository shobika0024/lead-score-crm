import { PIPELINE_STAGES, type Lead } from "@/data/mockLeads";
import { ScoreBadge } from "./ScoreBadge";
import { cn } from "@/lib/utils";
import { User, Building2, Calendar, Target, ChevronRight } from "lucide-react";

export function PipelineView({ leads }: { leads: Lead[] }) {
  return (
    <div className="flex gap-6 overflow-x-auto pb-8 custom-scrollbar min-h-[700px] px-2 animate-in fade-in duration-1000">
      {PIPELINE_STAGES.map((stage, idx) => {
        const stageLeads = leads.filter(l => l.status === stage.key);
        
        return (
          <div 
            key={stage.key} 
            className="flex-shrink-0 w-[320px] flex flex-col animate-in slide-in-from-bottom-8 duration-700"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            {/* Glass Header */}
            <div className="relative mb-6 group">
              <div className={cn(
                "absolute inset-0 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full",
                stage.color.replace('bg-', 'bg-')
              )} />
              <div className="relative flex items-center justify-between bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className={cn("w-2.5 h-2.5 rounded-full shadow-[0_0_12px] shadow-current", stage.color)} />
                  <h3 className="text-[11px] font-black text-white uppercase tracking-[0.2em]">{stage.label}</h3>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-black text-indigo-400">
                  {stageLeads.length}
                </div>
              </div>
            </div>

            {/* Column Body */}
            <div className="flex-1 space-y-4 rounded-[2.5rem] bg-slate-950/20 border border-white/5 p-4 backdrop-blur-sm shadow-inner min-h-[500px]">
              {stageLeads.map((lead, lIdx) => (
                <div 
                  key={lead.id} 
                  className="group/card relative bg-slate-900/80 border border-white/5 rounded-[2rem] p-5 space-y-4 hover:bg-slate-800 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Target className="w-3 h-3 text-indigo-400" />
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{lead.company}</span>
                      </div>
                      <h4 className="text-sm font-black text-white uppercase tracking-tight group-hover/card:text-indigo-400 transition-colors">{lead.name}</h4>
                    </div>
                    <ScoreBadge score={lead.score} level={lead.scoreLevel} size="sm" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 rounded-xl p-2.5 border border-white/5 group-hover/card:border-white/10 transition-colors">
                      <p className="text-[8px] font-black text-slate-600 uppercase mb-1">Rep</p>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                          <User className="w-3 h-3 text-indigo-400" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-300">{lead.assignedTo.split(" ")[0]}</span>
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-2.5 border border-white/5 group-hover/card:border-white/10 transition-colors">
                      <p className="text-[8px] font-black text-slate-600 uppercase mb-1">Active</p>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        <span className="text-[10px] font-bold text-slate-300">{new Date(lead.lastActivity).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity pt-1">
                    <ChevronRight className="w-4 h-4 text-indigo-500 animate-pulse" />
                  </div>
                </div>
              ))}

              {stageLeads.length === 0 && (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 rounded-[2rem] border-2 border-dashed border-white/5 opacity-20 hover:opacity-40 transition-opacity">
                  <div className={cn("w-12 h-12 rounded-full mb-3 flex items-center justify-center bg-white/5", stage.color.replace('bg-', 'text-'))}>
                    <Target className="w-6 h-6 opacity-20" />
                  </div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Awaiting Pipeline Activity</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
