import React, { useState } from "react";
import { Mail, Send, Eye, MousePointer2, Reply, X, Inbox, Archive, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_EMAIL_ACTIVITY, type EmailInteraction } from "@/data/emailData";

interface EmailHubProps {
  onNavigate?: (view: string) => void;
}

export function EmailHub({ onNavigate }: EmailHubProps) {
  const [isOpen, setIsOpen] = useState(false);
  const activities = MOCK_EMAIL_ACTIVITY;

  const typeIcons: Record<EmailInteraction["type"], React.ReactNode> = {
    sent: <Send className="w-4 h-4 text-blue-400" />,
    opened: <Eye className="w-4 h-4 text-emerald-400" />,
    clicked: <MousePointer2 className="w-4 h-4 text-amber-400" />,
    replied: <Reply className="w-4 h-4 text-indigo-400" />,
  };

  const typeBg: Record<EmailInteraction["type"], string> = {
    sent: "bg-blue-500/10 border-blue-500/20 shadow-blue-500/20",
    opened: "bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/20",
    clicked: "bg-amber-500/10 border-amber-500/20 shadow-amber-500/20",
    replied: "bg-indigo-500/10 border-indigo-500/20 shadow-indigo-500/20",
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative p-2.5 rounded-2xl transition-all duration-300 border flex items-center justify-center",
          isOpen ? "bg-cyan-500/10 border-cyan-500/20 text-white" : "bg-white/5 border-white/5 text-slate-400 hover:text-white"
        )}
      >
        <Mail className="w-5 h-5" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cyan-500 text-[9px] font-black flex items-center justify-center text-white border-[2px] border-slate-950 shadow-lg">5</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-3 w-96 h-[520px] flex flex-col bg-[#0a1128]/95 border border-white/10 rounded-[2.5rem] shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-300 origin-top-right backdrop-blur-2xl">
            {/* Header */}
            <div className="px-8 py-7 border-b border-white/5 flex items-center justify-between shrink-0 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 shadow-glow-accent">
                    <Inbox className="w-5 h-5 text-cyan-400" />
                 </div>
                 <div>
                    <h3 className="text-xs font-black text-white tracking-[0.2em] uppercase leading-none">Email Matrix</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2 flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                       Active Interaction Loop
                    </p>
                 </div>
              </div>
              <div className="flex gap-2">
                 <button 
                   onClick={() => {
                     // Simulated archive action
                     setIsOpen(false);
                   }}
                   title="Archive All Signals"
                   className="p-2 rounded-xl hover:bg-white/5 text-slate-500 hover:text-amber-400 transition-colors border border-transparent hover:border-white/5"
                 >
                    <Archive className="w-4 h-4" />
                 </button>
                 <button onClick={() => setIsOpen(false)} className="p-2 rounded-xl hover:bg-white/5 text-slate-500 transition-colors border border-transparent hover:border-white/5">
                    <X className="w-5 h-5" />
                 </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-2">
              {activities.map((e, i) => (
                <div 
                  key={e.id}
                  className="group relative rounded-3xl border border-white/5 bg-white/[0.03] p-5 hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 backdrop-blur"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                   <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                         <div className={cn("w-10 h-10 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg", typeBg[e.type])}>
                            {typeIcons[e.type]}
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-slate-500 tracking-[0.1em] uppercase mb-0.5">{e.type}</p>
                            <h4 className="text-[13px] font-bold text-white group-hover:text-cyan-400 transition-colors">{e.leadName}</h4>
                         </div>
                      </div>
                      <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20">+{e.points} Pts</span>
                   </div>
                   <p className="text-[11px] text-slate-400 font-medium italic border-l-2 border-white/5 pl-3 mb-3">{e.subject}</p>
                   <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest">{e.time}</p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/5 bg-white/[0.01] shrink-0 text-center">
               <button 
                 onClick={() => {
                   onNavigate?.("global-desktop");
                   setIsOpen(false);
                 }}
                 className="text-[11px] font-black text-slate-400 hover:text-white uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 mx-auto group"
               >
                  Open Global Desktop Inbox
                  <Send className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
