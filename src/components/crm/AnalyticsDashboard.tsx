import { useMemo } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { TrendingUp, Eye, MousePointerClick, Mail, ArrowUpRight, Users } from "lucide-react";
import type { Lead } from "@/data/mockLeads";

interface AnalyticsDashboardProps {
  leads: Lead[];
}

const COLORS = [
  "hsl(222, 60%, 22%)",
  "hsl(38, 92%, 50%)",
  "hsl(152, 60%, 40%)",
  "hsl(210, 80%, 52%)",
  "hsl(0, 84%, 60%)",
  "hsl(265, 80%, 58%)",
];

export function AnalyticsDashboard({ leads }: AnalyticsDashboardProps) {
  const conversionData = useMemo(() => {
    const total = leads.length;
    const won = leads.filter(l => l.status === "won").length;
    const lost = leads.filter(l => l.status === "lost").length;
    const active = total - won - lost;
    return {
      rate: total > 0 ? Math.round((won / total) * 100) : 0,
      won, lost, active, total,
    };
  }, [leads]);

  const sourceData = useMemo(() => {
    const map: Record<string, { total: number; won: number }> = {};
    leads.forEach(l => {
      if (!map[l.source]) map[l.source] = { total: 0, won: 0 };
      map[l.source].total++;
      if (l.status === "won") map[l.source].won++;
    });
    return Object.entries(map).map(([name, d]) => ({
      name,
      leads: d.total,
      conversions: d.won,
      rate: d.total > 0 ? Math.round((d.won / d.total) * 100) : 0,
    }));
  }, [leads]);

  const emailStats = useMemo(() => {
    let sent = 0, opened = 0, clicked = 0, replied = 0, bounced = 0;
    leads.forEach(l => l.interactions.forEach(i => {
      if (i.type === "sent") sent++;
      if (i.type === "opened") opened++;
      if (i.type === "clicked") clicked++;
      if (i.type === "replied") replied++;
      if (i.type === "bounced") bounced++;
    }));
    return { sent, opened, clicked, replied, bounced,
      openRate: sent > 0 ? Math.round((opened / sent) * 100) : 0,
      clickRate: opened > 0 ? Math.round((clicked / opened) * 100) : 0,
      replyRate: sent > 0 ? Math.round((replied / sent) * 100) : 0,
    };
  }, [leads]);

  const funnelData = useMemo(() => {
    const stages = ["new", "contacted", "qualified", "proposal", "won"];
    return stages.map(stage => ({
      stage: stage.charAt(0).toUpperCase() + stage.slice(1),
      count: leads.filter(l => l.status === stage).length,
    }));
  }, [leads]);

  const monthlyData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar"];
    return months.map((m, idx) => ({
      month: m,
      newLeads: Math.max(1, leads.filter(l => {
        const d = new Date(l.createdAt);
        return d.getMonth() === idx;
      }).length),
      interactions: leads.reduce((sum, l) => sum + l.interactions.filter(i => {
        const d = new Date(i.date);
        return d.getMonth() === idx;
      }).length, 0),
    }));
  }, [leads]);

  const statusDistribution = useMemo(() => {
    const map: Record<string, number> = {};
    leads.forEach(l => { map[l.status] = (map[l.status] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1), value,
    }));
  }, [leads]);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard icon={TrendingUp} label="Conversion Rate" value={`${conversionData.rate}%`} sub={`${conversionData.won} of ${conversionData.total}`} color="success" />
        <KPICard icon={Eye} label="Email Open Rate" value={`${emailStats.openRate}%`} sub={`${emailStats.opened} opens`} color="info" />
        <KPICard icon={MousePointerClick} label="Click Rate" value={`${emailStats.clickRate}%`} sub={`${emailStats.clicked} clicks`} color="accent" />
        <KPICard icon={Mail} label="Reply Rate" value={`${emailStats.replyRate}%`} sub={`${emailStats.replied} replies`} color="primary" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Funnel */}
        <div className="glass rounded-xl p-5 shadow-elevated">
          <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Sales Funnel</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={funnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="stage" type="category" width={80} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, border: "1px solid hsl(220,13%,91%)" }} />
              <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                {funnelData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution Pie */}
        <div className="glass rounded-xl p-5 shadow-elevated">
          <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Lead Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                {statusDistribution.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Lead Source Performance */}
        <div className="glass rounded-xl p-5 shadow-elevated">
          <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Lead Source Performance</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sourceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="leads" fill="hsl(222, 60%, 22%)" radius={[4, 4, 0, 0]} name="Total Leads" />
              <Bar dataKey="conversions" fill="hsl(152, 60%, 40%)" radius={[4, 4, 0, 0]} name="Conversions" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trend */}
        <div className="glass rounded-xl p-5 shadow-elevated">
          <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Monthly Activity</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="newLeads" fill="hsl(210,80%,52%)" fillOpacity={0.2} stroke="hsl(210,80%,52%)" name="New Leads" />
              <Area type="monotone" dataKey="interactions" fill="hsl(265,80%,58%)" fillOpacity={0.2} stroke="hsl(265,80%,58%)" name="Interactions" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Email Engagement Details */}
      <div className="glass rounded-xl p-5 shadow-elevated">
        <h3 className="font-heading font-semibold text-sm text-card-foreground mb-4">Email Engagement Breakdown</h3>
        <div className="grid grid-cols-5 gap-3">
          {[
            { label: "Sent", value: emailStats.sent, color: "bg-primary" },
            { label: "Opened", value: emailStats.opened, color: "bg-info" },
            { label: "Clicked", value: emailStats.clicked, color: "bg-accent" },
            { label: "Replied", value: emailStats.replied, color: "bg-success" },
            { label: "Bounced", value: emailStats.bounced, color: "bg-destructive" },
          ].map(s => (
            <div key={s.label} className="text-center p-3 rounded-lg bg-muted/50">
              <div className={`w-3 h-3 rounded-full ${s.color} mx-auto mb-2`} />
              <p className="text-lg font-bold text-card-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KPICard({ icon: Icon, label, value, sub, color }: {
  icon: typeof TrendingUp; label: string; value: string; sub: string; color: string;
}) {
  return (
    <div className="glass rounded-xl p-4 shadow-elevated animate-slide-in">
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-8 h-8 rounded-lg bg-${color}/10 flex items-center justify-center`}>
          <Icon className={`w-4 h-4 text-${color}`} />
        </div>
        <span className="text-xs text-muted-foreground font-medium">{label}</span>
      </div>
      <p className="text-2xl font-bold text-card-foreground font-heading">{value}</p>
      <div className="flex items-center gap-1 mt-1">
        <ArrowUpRight className="w-3 h-3 text-success" />
        <span className="text-[10px] text-muted-foreground">{sub}</span>
      </div>
    </div>
  );
}
