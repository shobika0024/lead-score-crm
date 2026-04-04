import { cn } from "@/lib/utils";
import type { LeadStatus } from "@/data/mockLeads";

const statusConfig: Record<LeadStatus, { label: string; className: string }> = {
  new: { label: "New", className: "bg-info/15 text-info border-info/30" },
  contacted: { label: "Contacted", className: "bg-muted text-muted-foreground border-border" },
  qualified: { label: "Qualified", className: "bg-warning/15 text-warning border-warning/30" },
  proposal: { label: "Proposal", className: "bg-accent/15 text-accent border-accent/30" },
  won: { label: "Won", className: "bg-success/15 text-success border-success/30" },
  lost: { label: "Lost", className: "bg-destructive/15 text-destructive border-destructive/30" },
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", config.className)}>
      {config.label}
    </span>
  );
}
