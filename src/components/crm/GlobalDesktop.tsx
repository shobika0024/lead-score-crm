import React from "react";
import { 
  Mail, Send, Eye, MousePointer2, Reply, MessageSquare, Globe, Activity, TrendingUp, Users, Target, ShieldCheck, 
  Instagram, Facebook, Linkedin, Twitter, Zap 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_ACTIVITY } from "@/data/emailData";
import { MOCK_LEADS } from "@/data/mockLeads";

export function GlobalDesktop() {
  const [isMaximized, setIsMaximized] = React.useState(false);
  const activities = MOCK_ACTIVITY;
  const recentLeads = MOCK_LEADS.slice(0, 4);

  return (
    <div className="flex gap-6 h-[calc(100vh-160px)] animate-fade-up">
      {/* ── LEFT: INTERACTION STREAM ──────────────────────────────────────── */}
      <div className={cn(
        "flex flex-col bg-slate-900/40 border border-white/5 rounded-[2.5rem] overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-500",
        isMaximized ? "flex-1 w-full" : "flex-1"
      )}>
         <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-glow-accent">
                  <Globe className="w-5 h-5 text-indigo-400" />
               </div>
               <div>
                  <h3 className="text-sm font-black text-white tracking-[0.2em] uppercase">Global Matrix</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Real-time interaction stream</p>
               </div>
            </div>
            
            <div className="flex items-center gap-3">
              {isMaximized && (
                <button 
                   onClick={() => setIsMaximized(false)}
                   className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-black text-slate-400 hover:text-white uppercase tracking-widest transition-all"
                >
                   Minimize Workspace
                </button>
              )}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Live Sync</span>
              </div>
            </div>
         </div>

         <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
            {activities.map((e, i) => (
               <div
                  key={e.id}
                  className={cn(
                    "group flex gap-6 p-6 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500",
                    isMaximized ? "max-w-4xl mx-auto" : ""
                  )}
                  style={{ animationDelay: `${i * 80}ms` }}
               >
                  <div className="w-14 h-14 rounded-2xl bg-slate-950 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-indigo-500/30 transition-all shadow-inner">
                     {e.platform === "instagram" && <Instagram className="w-6 h-6 text-pink-500" />}
                     {e.platform === "facebook" && <Facebook className="w-6 h-6 text-blue-600" />}
                     {e.platform === "linkedin" && <Linkedin className="w-6 h-6 text-blue-500" />}
                     {e.platform === "twitter" && <Twitter className="w-6 h-6 text-sky-400" />}
                     {e.platform === "email" && (
                        <>
                           {e.type === "replied" && <Reply className="w-6 h-6 text-indigo-400" />}
                           {e.type === "clicked" && <MousePointer2 className="w-6 h-6 text-amber-500" />}
                           {e.type === "opened" && <Eye className="w-6 h-6 text-emerald-500" />}
                           {e.type === "sent" && <Send className="w-6 h-6 text-blue-500" />}
                        </>
                     )}
                     {!e.platform && <Activity className="w-6 h-6 text-slate-500" />}
                  </div>

                  <div className="flex-1 min-w-0">
                     <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                           <h4 className="text-sm font-black text-white uppercase tracking-tight group-hover:text-indigo-400 transition-colors">{e.leadName}</h4>
                           {e.platform && (
                              <span className="text-[8px] px-1.5 py-0.5 rounded bg-white/5 text-slate-500 font-black uppercase tracking-tighter border border-white/5">
                                 {e.platform}
                              </span>
                           )}
                        </div>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{e.time}</span>
                     </div>
                     <p className="text-[13px] text-slate-300 font-medium leading-relaxed mb-3">{e.subject}</p>
                     <div className="flex items-center gap-4">
                        <span className={cn(
                           "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border",
                           e.type === "replied" || e.type === "social_dm" ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" :
                              e.type === "clicked" || e.type === "social_mention" || e.type === "social_comment" ? "bg-amber-500/10 border-amber-500/20 text-amber-400" : 
                              e.type === "lead_ad" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" :
                              "bg-white/5 border-white/10 text-slate-500"
                        )}>
                           {e.type.replace("_", " ")} SIGNAL
                        </span>
                        <div className="h-4 w-px bg-white/5" />
                        <span className="text-[11px] font-black text-emerald-400">+{e.points} INFLUENCE PTS</span>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* ── RIGHT: PERFORMANCE DESKTOP ──────────────────────────────────── */}
      {!isMaximized && (
        <div className="w-[400px] flex flex-col gap-6 animate-in slide-in-from-right duration-500">
           {/* Live Performance Card */}
           <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -mr-10 -mt-10 rounded-full" />
              <div className="relative z-10">
                 <h4 className="text-[10px] font-black uppercase tracking-[.3em] opacity-70 mb-6">Global Velocity</h4>
                 <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-black font-heading">14,205</span>
                    <span className="text-indigo-200 text-sm font-bold tracking-widest">PTS</span>
                 </div>
                 <p className="text-xs text-indigo-100 font-medium mb-6">Top 2% of Global Sales Cadence</p>

                 <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                    <div>
                       <p className="text-[9px] font-black opacity-60 uppercase mb-1">Win Probability</p>
                       <p className="text-lg font-black text-emerald-300">82%</p>
                    </div>
                    <div>
                       <p className="text-[9px] font-black opacity-60 uppercase mb-1">Deal Momentum</p>
                       <p className="text-lg font-black text-amber-300">+12.4%</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* Hot Targets Quick List */}
           <div className="flex-1 bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-8 backdrop-blur-xl overflow-hidden flex flex-col shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                 <h4 className="text-[10px] font-black text-white uppercase tracking-[.2em] flex items-center gap-2">
                    <Target className="w-4 h-4 text-rose-500" />
                    Primary Targets
                 </h4>
                 <Users className="w-4 h-4 text-slate-600" />
              </div>

              <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                 {recentLeads.map((l) => (
                    <div key={l.id} className="flex items-center justify-between group cursor-pointer">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-black text-white group-hover:bg-indigo-600 transition-all">
                             {l.name[0]}
                          </div>
                          <div>
                             <p className="text-[12px] font-bold text-white group-hover:text-indigo-400 transition-colors uppercase">{l.name}</p>
                             <p className="text-[10px] text-slate-500 font-medium">{l.company}</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-xs font-black text-white">{l.score}</p>
                          <div className={cn(
                             "w-1.5 h-1.5 rounded-full ml-auto mt-1",
                             l.score >= 60 ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]" : "bg-amber-500"
                          )} />
                       </div>
                    </div>
                 ))}
              </div>

              <button 
                onClick={() => setIsMaximized(true)}
                className="w-full mt-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-[10px] font-black text-slate-400 hover:text-white uppercase tracking-widest flex items-center justify-center gap-2"
              >
                 <Activity className="w-4 h-4" />
                 Maximize Workspace
              </button>
           </div>
        </div>
      )}
    </div>
  );
}
