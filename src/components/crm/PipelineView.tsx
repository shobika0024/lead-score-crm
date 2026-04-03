import { PIPELINE_STAGES, type Lead } from "@/data/mockLeads";
import { ScoreBadge } from "./ScoreBadge";
import { cn } from "@/lib/utils";

export function PipelineView({ leads }: { leads: Lead[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 animate-fade-up">
      {PIPELINE_STAGES.map(stage => {
        const stageLeads = leads.filter(l => l.status === stage.key);
        return (
          <div key={stage.key} className="bg-card rounded-lg border p-3">
            <div className="flex items-center gap-2 mb-3">
              <div className={cn("w-2 h-2 rounded-full", stage.color)} />
              <span className="text-xs font-semibold text-card-foreground uppercase tracking-wide">{stage.label}</span>
              <span className="text-xs text-muted-foreground ml-auto">{stageLeads.length}</span>
            </div>
            <div className="space-y-2">
              {stageLeads.map(lead => (
                <div key={lead.id} className="bg-muted/40 rounded-md p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-card-foreground truncate">{lead.name}</p>
                    <ScoreBadge score={lead.score} level={lead.scoreLevel} size="sm" />
                  </div>
                  <p className="text-[10px] text-muted-foreground truncate">{lead.company}</p>
                </div>
              ))}
              {stageLeads.length === 0 && (
                <p className="text-[10px] text-muted-foreground text-center py-4">No leads</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
