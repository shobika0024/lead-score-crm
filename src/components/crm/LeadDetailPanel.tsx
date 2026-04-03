import { X, Building2, Mail, Phone, Calendar, Tag, User } from "lucide-react";
import { ScoreBadge } from "./ScoreBadge";
import { StatusBadge } from "./StatusBadge";
import { InteractionTimeline } from "./InteractionTimeline";
import type { Lead } from "@/data/mockLeads";
import { SCORE_RULES } from "@/data/mockLeads";

interface LeadDetailPanelProps {
  lead: Lead;
  onClose: () => void;
}

export function LeadDetailPanel({ lead, onClose }: LeadDetailPanelProps) {
  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l shadow-2xl z-50 overflow-y-auto animate-slide-in">
      <div className="sticky top-0 bg-card border-b px-5 py-4 flex items-center justify-between z-10">
        <h2 className="font-heading font-bold text-lg text-card-foreground">Lead Details</h2>
        <button onClick={onClose} className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <ScoreBadge score={lead.score} level={lead.scoreLevel} size="lg" pulse />
          <div>
            <h3 className="font-heading font-bold text-xl text-card-foreground">{lead.name}</h3>
            <p className="text-sm text-muted-foreground">{lead.title}</p>
            <StatusBadge status={lead.status} />
          </div>
        </div>

        {/* Info */}
        <div className="space-y-3 bg-muted/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-sm"><Building2 className="w-4 h-4 text-muted-foreground" /><span className="text-card-foreground">{lead.company}</span></div>
          <div className="flex items-center gap-2 text-sm"><Mail className="w-4 h-4 text-muted-foreground" /><span className="text-card-foreground">{lead.email}</span></div>
          <div className="flex items-center gap-2 text-sm"><Phone className="w-4 h-4 text-muted-foreground" /><span className="text-card-foreground">{lead.phone}</span></div>
          <div className="flex items-center gap-2 text-sm"><User className="w-4 h-4 text-muted-foreground" /><span className="text-card-foreground">{lead.assignedTo}</span></div>
          <div className="flex items-center gap-2 text-sm"><Calendar className="w-4 h-4 text-muted-foreground" /><span className="text-card-foreground">Created {lead.createdAt}</span></div>
          <div className="flex items-center gap-2 text-sm"><Tag className="w-4 h-4 text-muted-foreground" /><span className="text-card-foreground">{lead.source}</span></div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {lead.tags.map(tag => (
            <span key={tag} className="px-2 py-0.5 text-xs rounded-md bg-primary/10 text-primary font-medium">{tag}</span>
          ))}
        </div>

        {/* Score Breakdown */}
        <div>
          <h4 className="font-heading font-semibold text-sm text-card-foreground mb-3">Score Breakdown</h4>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(SCORE_RULES).map(([key, points]) => {
              const count = lead.interactions.filter(i => i.type === key.replace("email_", "")).length;
              return (
                <div key={key} className="flex justify-between items-center text-xs bg-muted/50 rounded px-2.5 py-1.5">
                  <span className="text-muted-foreground capitalize">{key.replace(/_/g, " ")}</span>
                  <span className="font-semibold text-card-foreground">{count > 0 ? `${count}× (+${count * points})` : "—"}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h4 className="font-heading font-semibold text-sm text-card-foreground mb-3">Email Interactions</h4>
          <InteractionTimeline interactions={lead.interactions} />
        </div>
      </div>
    </div>
  );
}
