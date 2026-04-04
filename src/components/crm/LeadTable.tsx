import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { ScoreBadge } from "./ScoreBadge";
import { StatusBadge } from "./StatusBadge";
import { LeadDetailPanel } from "./LeadDetailPanel";
import type { Lead, LeadStatus } from "@/data/mockLeads";
import { cn } from "@/lib/utils";

interface LeadTableProps {
  leads: Lead[];
  onUpdateLead?: (leadId: string, updates: Partial<Lead>) => void;
  onSendEmail?: (lead: Lead) => void;
}

type SortKey = "score" | "name" | "lastActivity";

export function LeadTable({ leads, onUpdateLead, onSendEmail }: LeadTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const filtered = useMemo(() => {
    let result = leads.filter(l =>
      (statusFilter === "all" || l.status === statusFilter) &&
      (l.name.toLowerCase().includes(search.toLowerCase()) ||
       l.company.toLowerCase().includes(search.toLowerCase()) ||
       l.email.toLowerCase().includes(search.toLowerCase()))
    );
    result.sort((a, b) => {
      const dir = sortAsc ? 1 : -1;
      if (sortKey === "score") return (a.score - b.score) * dir;
      if (sortKey === "name") return a.name.localeCompare(b.name) * dir;
      return (new Date(a.lastActivity).getTime() - new Date(b.lastActivity).getTime()) * dir;
    });
    return result;
  }, [leads, search, statusFilter, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  };

  const statuses: (LeadStatus | "all")[] = ["all", "new", "contacted", "qualified", "proposal", "won", "lost"];

  return (
    <>
      <div className="bg-card rounded-lg border animate-fade-up">
        {/* Toolbar */}
        <div className="p-4 border-b space-y-3">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search leads by name, company, or email..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-muted/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{filtered.length} leads</span>
            </div>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {statuses.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={cn(
                  "px-3 py-1 text-xs rounded-full font-medium transition-colors border",
                  statusFilter === s
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted/50 text-muted-foreground border-transparent hover:bg-muted"
                )}
              >
                {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-muted-foreground border-b">
                <th className="text-left px-4 py-3 font-medium">
                  <button onClick={() => toggleSort("score")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                    Score <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-medium">
                  <button onClick={() => toggleSort("name")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                    Lead <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Company</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Status</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Source</th>
                <th className="text-left px-4 py-3 font-medium hidden xl:table-cell">Assigned</th>
                <th className="text-left px-4 py-3 font-medium">
                  <button onClick={() => toggleSort("lastActivity")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                    Last Activity <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead, idx) => (
                <tr
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="border-b last:border-0 hover:bg-muted/30 cursor-pointer transition-colors animate-fade-up"
                  style={{ animationDelay: `${idx * 30}ms` }}
                >
                  <td className="px-4 py-3">
                    <ScoreBadge score={lead.score} level={lead.scoreLevel} size="sm" />
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{lead.company}</td>
                  <td className="px-4 py-3 hidden lg:table-cell"><StatusBadge status={lead.status} /></td>
                  <td className="px-4 py-3 text-sm text-muted-foreground hidden lg:table-cell">{lead.source}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground hidden xl:table-cell">{lead.assignedTo}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{lead.lastActivity}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-muted-foreground text-sm">No leads found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedLead && (
        <LeadDetailPanel 
          lead={selectedLead} 
          onClose={() => setSelectedLead(null)} 
          onUpdateLead={onUpdateLead}
          onSendEmail={onSendEmail}
        />
      )}
    </>
  );
}
