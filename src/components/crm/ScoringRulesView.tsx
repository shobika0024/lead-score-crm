import { SCORE_RULES } from "@/data/mockLeads";
import { Mail, MousePointerClick, Reply, Send, AlertTriangle, FileText, Eye, Presentation } from "lucide-react";

const ruleIcons: Record<string, typeof Mail> = {
  email_sent: Send,
  email_opened: Mail,
  email_clicked: MousePointerClick,
  email_replied: Reply,
  email_bounced: AlertTriangle,
  form_submitted: FileText,
  page_visited: Eye,
  demo_requested: Presentation,
};

export function ScoringRulesView() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h2 className="font-heading font-black text-2xl text-white tracking-tight">Lead Scoring Rules</h2>
        <p className="text-sm text-white/60 font-medium mt-1">Points assigned to leads based on their interactions</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(SCORE_RULES).map(([key, points]) => {
          const Icon = ruleIcons[key] || Mail;
          const isNegative = points < 0;
          return (
            <div key={key} className="bg-card rounded-lg border p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isNegative ? "bg-destructive/10" : "bg-primary/10"}`}>
                <Icon className={`w-5 h-5 ${isNegative ? "text-destructive" : "text-primary"}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-card-foreground capitalize">{key.replace(/_/g, " ")}</p>
                <p className={`text-lg font-bold font-heading ${isNegative ? "text-destructive" : "text-success"}`}>
                  {points > 0 ? "+" : ""}{points} pts
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-card rounded-lg border p-5">
        <h3 className="font-heading font-semibold text-sm text-card-foreground mb-3">Score Thresholds</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-score-hot" />
            <span className="text-sm text-card-foreground font-medium">Hot Lead</span>
            <span className="text-xs text-muted-foreground ml-auto">60+ points</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-score-warm" />
            <span className="text-sm text-card-foreground font-medium">Warm Lead</span>
            <span className="text-xs text-muted-foreground ml-auto">30–59 points</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-score-cold" />
            <span className="text-sm text-card-foreground font-medium">Cold Lead</span>
            <span className="text-xs text-muted-foreground ml-auto">0–29 points</span>
          </div>
        </div>
      </div>
    </div>
  );
}
