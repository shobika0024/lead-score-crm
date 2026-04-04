import { X, Building2, Mail, Phone, Calendar, Tag, User, Sparkles } from "lucide-react";
import { ScoreBadge } from "./ScoreBadge";
import { StatusBadge } from "./StatusBadge";
import { InteractionTimeline } from "./InteractionTimeline";
import type { Lead } from "@/data/mockLeads";
import { SCORE_RULES } from "@/data/mockLeads";
import { cn } from "@/lib/utils";

interface LeadDetailPanelProps {
  lead: Lead;
  onClose: () => void;
  onUpdateLead?: (leadId: string, updates: Partial<Lead>) => void;
  onSendEmail?: (lead: Lead) => void;
}

export function LeadDetailPanel({ lead, onClose, onUpdateLead, onSendEmail }: LeadDetailPanelProps) {
  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-slate-900 border-l border-white/5 shadow-2xl z-50 overflow-y-auto animate-slide-in">
      <div className="sticky top-0 bg-slate-900/80 backdrop-blur-md border-b border-white/5 px-5 py-4 flex items-center justify-between z-10">
        <h2 className="font-heading font-black text-lg text-white">Lead Details</h2>
        <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/5 transition-colors text-slate-400">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5 space-y-6">
        {/* Header Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => onSendEmail?.(lead)}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black transition-all shadow-lg shadow-indigo-600/20"
          >
            <Mail className="w-4 h-4" />
            Send Email
          </button>
          <button className="flex-1 py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-black transition-all border border-white/5">
            Set Reminder
          </button>
        </div>

        {/* Lead Profile */}
        <div className="flex items-center gap-4">
          <ScoreBadge score={lead.score} level={lead.scoreLevel} size="lg" pulse />
          <div>
            <h3 className="font-heading font-black text-xl text-white tracking-tight">{lead.name}</h3>
            <p className="text-sm text-slate-400 font-medium">{lead.title}</p>
            <div className="mt-1.5"><StatusBadge status={lead.status} /></div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 gap-3 bg-slate-950/40 rounded-[1.5rem] p-5 border border-white/5">
          <InfoRow icon={<Building2 className="w-4 h-4 text-indigo-400" />} label="Company" value={lead.company} />
          <InfoRow icon={<Mail className="w-4 h-4 text-indigo-400" />} label="Email" value={lead.email} />
          <InfoRow icon={<Phone className="w-4 h-4 text-indigo-400" />} label="Phone" value={lead.phone} />
          <InfoRow icon={<User className="w-4 h-4 text-indigo-400" />} label="Assigned" value={lead.assignedTo} />
          <InfoRow icon={<Calendar className="w-4 h-4 text-indigo-400" />} label="Joined" value={lead.createdAt} />
          <InfoRow icon={<Tag className="w-4 h-4 text-indigo-400" />} label="Source" value={lead.source} />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {lead.tags.map(tag => (
            <span key={tag} className="px-3 py-1 text-[10px] rounded-full bg-white/5 text-slate-300 font-black uppercase tracking-widest border border-white/5 hover:border-indigo-500/30 transition-all cursor-default">
              {tag}
            </span>
          ))}
        </div>

        {/* Score Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Intelligence Metrics
            </h4>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(SCORE_RULES).map(([key, points]) => {
              const count = lead.interactions.filter(i => i.type === key.replace("email_", "")).length;
              const hasData = count > 0;
              return (
                <div
                  key={key}
                  className={cn(
                    "relative overflow-hidden rounded-2xl p-3 border transition-all",
                    hasData ? "bg-slate-800/40 border-white/10" : "bg-slate-900/20 border-white/5 opacity-50"
                  )}
                >
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-tight truncate">{key.replace(/_/g, " ").replace("email ", "")}</p>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-sm font-black text-white">{count}x</span>
                    <span className={cn("text-[10px] font-bold", hasData ? "text-emerald-400" : "text-slate-600")}>
                      +{count * points}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-400" />
            Activity Log
          </h4>
          <div className="p-1 rounded-[2rem] bg-white/5 border border-white/5 overflow-hidden">
            <InteractionTimeline interactions={lead.interactions} />
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-all shadow-sm">
        {icon}
      </div>
      <div>
        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">{label}</p>
        <p className="text-sm text-slate-200 font-medium leading-none">{value}</p>
      </div>
    </div>
  );
}
