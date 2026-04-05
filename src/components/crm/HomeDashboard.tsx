import { useMemo, useState } from "react";
import { NotificationBell } from "./NotificationBell";
import { EmailHub } from "./EmailHub";
import { ProfileDropdown } from "./ProfileDropdown";
import {
  Users, Flame, TrendingUp, Bell, Mail, UserCircle, Plus,
  BarChart3, ChevronRight, ArrowUpRight, Target, Award,
  ChevronDown, Zap, Rocket,
} from "lucide-react";
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { MOCK_LEADS, type Lead } from "@/data/mockLeads";
import { STREAK_DATA } from "@/data/streakData";
import { cn } from "@/lib/utils";

// ── chart data ──────────────────────────────────────────────────────────────
const MONTHLY_DATA = [
  { month: "Jan", leads: 160, conversions: 65 },
  { month: "Feb", leads: 195, conversions: 82 },
  { month: "Mar", leads: 230, conversions: 105 },
  { month: "Apr", leads: 275, conversions: 138 },
  { month: "May", leads: 255, conversions: 162 },
  { month: "Jun", leads: 310, conversions: 205 },
];

// ── heatmap data (7 cols × 4 rows) ──────────────────────────────────────────
const HEATMAP_DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const HEATMAP = Array.from({ length: 4 }, (_, row) =>
  Array.from({ length: 7 }, (_, col) => {
    const v = Math.random();
    return v > 0.7 ? "high" : v > 0.4 ? "mid" : v > 0.15 ? "low" : "none";
  })
);

// ── top performers ───────────────────────────────────────────────────────────
const TOP_PERFORMERS = [
  { name: "Sarah Johnson", deals: 15, initials: "SJ", color: "from-violet-500 to-purple-600" },
  { name: "Mark Williams", deals: 12, initials: "MW", color: "from-blue-500 to-cyan-500" },
  { name: "Emma Lee", deals: 10, initials: "EL", color: "from-emerald-500 to-teal-500" },
];

// ── status helpers ───────────────────────────────────────────────────────────
const STATUS_META: Record<string, { label: string; dot: string; text: string }> = {
  new: { label: "New Lead", dot: "bg-blue-400", text: "text-blue-300" },
  contacted: { label: "Contacted", dot: "bg-slate-400", text: "text-slate-300" },
  qualified: { label: "Qualified", dot: "bg-emerald-400", text: "text-emerald-300" },
  proposal: { label: "Proposal", dot: "bg-amber-400", text: "text-amber-300" },
  won: { label: "Won", dot: "bg-green-400", text: "text-green-300" },
  lost: { label: "Cold Lead", dot: "bg-red-400", text: "text-red-400" },
};

function relativeTime(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return `${Math.floor(days / 7)} weeks ago`;
}

// ── custom tooltip ─────────────────────────────────────────────────────────
const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800/95 border border-slate-700 rounded-xl px-4 py-3 shadow-2xl text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

// ── heatmap cell ────────────────────────────────────────────────────────────
const heatColor: Record<string, string> = {
  none: "bg-slate-800/60",
  low: "bg-cyan-900/70",
  mid: "bg-cyan-600/70",
  high: "bg-emerald-400/90",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export function HomeDashboard({
  onNavigate,
  onAddLead,
  onSendEmail,
  onUpdateLead,
  leads: propsLeads
}: {
  onNavigate?: (view: string) => void,
  onAddLead?: () => void,
  onSendEmail?: (lead: Lead) => void,
  onUpdateLead?: (lead: Lead) => void,
  leads?: Lead[]
}) {
  // Use props leads or fallback to mock
  const leads = propsLeads || MOCK_LEADS;

  const metrics = useMemo(() => {
    const total = leads.length;
    const hot = leads.filter(l => l.scoreLevel === "hot").length;
    const won = leads.filter(l => l.status === "won").length;
    const convRate = total > 0 ? Math.round((won / total) * 100) : 0;
    return { total, hot, convRate, streak: STREAK_DATA.currentStreak };
  }, [leads]);

  const recentLeads = useMemo(() =>
    [...leads].sort((a, b) =>
      new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
    ).slice(0, 5),
    [leads]);

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-y-auto">

      {/* ── TOP HEADER ─────────────────────────────────────────────────── */}


      <header className="flex items-center justify-between px-8 py-5 border-b border-white/5 bg-slate-950/60 backdrop-blur-md sticky top-0 z-20">
        {/* greeting */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/30">
              SH
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight leading-none mb-1">Welcome back, Shobika!</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none mt-1">Global Sales Command Center</p>
          </div>
        </div>

        {/* actions */}
        <div className="flex items-center gap-4">
          <NotificationBell />
          <EmailHub onNavigate={onNavigate} />
          <div className="h-6 w-px bg-white/5 mx-2" />
          <ProfileDropdown onNavigate={onNavigate} />
        </div>
      </header>

      {/* ── MAIN CONTENT ────────────────────────────────────────────────── */}
      <div className="flex-1 p-7 space-y-6">

        {/* ── METRIC CARDS ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Leads */}
          <MetricCard
            title="Total Leads"
            value="1,250"
            icon={<Users className="w-5 h-5 text-blue-300" />}
            iconBg="bg-blue-500/20 border border-blue-500/30"
            trend="+12%"
            gradient="from-blue-600/20 via-blue-500/10 to-transparent"
            glow="shadow-blue-500/10"
            onClick={() => onNavigate?.("leads")}
          />
          {/* Hot Leads */}
          <MetricCard
            title="Hot Leads"
            value={metrics.hot}
            icon={<Flame className="w-5 h-5 text-orange-300" />}
            iconBg="bg-orange-500/20 border border-orange-500/30"
            trend="+8%"
            gradient="from-orange-600/20 via-orange-500/10 to-transparent"
            glow="shadow-orange-500/10"
            onClick={() => onNavigate?.("ai-scoring")}
          />
          {/* Conversion Rate */}
          <MetricCard
            title="Conversion Rate"
            value={`${metrics.convRate}%`}
            icon={<TrendingUp className="w-5 h-5 text-emerald-300" />}
            iconBg="bg-emerald-500/20 border border-emerald-500/30"
            trend="+5%"
            gradient="from-emerald-600/20 via-emerald-500/10 to-transparent"
            glow="shadow-emerald-500/10"
            onClick={() => onNavigate?.("analytics")}
          />
          {/* Current Streak */}
          <MetricCard
            title="Current Streak"
            value={`🔥 ${metrics.streak} Days`}
            icon={<Zap className="w-5 h-5 text-violet-300" />}
            iconBg="bg-violet-500/20 border border-violet-500/30"
            gradient="from-violet-600/20 via-violet-500/10 to-transparent"
            glow="shadow-violet-500/10"
            valueClass="text-amber-400"
            onClick={() => onNavigate?.("streaks")}
          />
        </div>

        {/* ── CHARTS ROW ────────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-4">

          {/* Leads & Conversions Chart */}
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 backdrop-blur shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold text-white">Leads & Conversions</h3>
              <span className="text-xs text-slate-500 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">Last 6 months</span>
            </div>
            <ResponsiveContainer width="100%" height={210}>
              <ComposedChart data={MONTHLY_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Legend
                  wrapperStyle={{ paddingTop: 12 }}
                  formatter={(v) => <span style={{ color: "#94a3b8", fontSize: 11 }}>{v}</span>}
                />
                <Bar dataKey="leads" name="Leads" fill="#3b82f6" radius={[3, 3, 0, 0]} opacity={0.85} />
                <Line dataKey="conversions" name="Conversions" type="monotone" stroke="#10b981" strokeWidth={2.5} dot={{ fill: "#10b981", r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Activity Heatmap */}
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 backdrop-blur shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold text-white">Activity Heatmap</h3>
              <span className="text-xs text-slate-500 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">This month</span>
            </div>
            {/* days header */}
            <div className="grid grid-cols-7 gap-1.5 mb-2">
              {HEATMAP_DAYS.map((d, i) => (
                <div key={i} className="text-center text-[10px] text-slate-500 font-medium">{d}</div>
              ))}
            </div>
            {/* cells */}
            <div className="space-y-1.5">
              {HEATMAP.map((row, ri) => (
                <div key={ri} className="grid grid-cols-7 gap-1.5">
                  {row.map((v, ci) => (
                    <div
                      key={ci}
                      className={cn(
                        "h-8 rounded-md transition-transform hover:scale-110 cursor-default",
                        heatColor[v]
                      )}
                    />
                  ))}
                </div>
              ))}
            </div>
            {/* legend */}
            <div className="flex items-center justify-end gap-2 mt-4">
              <span className="text-[10px] text-slate-500">Low</span>
              <div className="flex gap-1">
                {["bg-slate-800/60", "bg-cyan-900/70", "bg-cyan-600/70", "bg-emerald-400/90"].map((c, i) => (
                  <div key={i} className={cn("w-4 h-4 rounded-sm", c)} />
                ))}
              </div>
              <span className="text-[10px] text-slate-500">High</span>
            </div>
          </div>
        </div>

        {/* ── BOTTOM ROW ────────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-3 gap-4">

          {/* Recent Leads table — takes 2 cols */}
          <div className="lg:col-span-2 bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 backdrop-blur shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Recent Leads</h3>
              <button
                onClick={() => onNavigate?.("leads")}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
              >
                View all <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-800">
                    <th className="text-left pb-3 font-medium">Name</th>
                    <th className="text-left pb-3 font-medium">Score</th>
                    <th className="text-left pb-3 font-medium">Status</th>
                    <th className="text-left pb-3 font-medium">Last Activity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {recentLeads.map((lead) => {
                    const sm = STATUS_META[lead.status] ?? STATUS_META["new"];
                    const initials = lead.name.split(" ").map(w => w[0]).join("").slice(0, 2);
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => onNavigate?.("leads")}
                        className="hover:bg-slate-800/30 transition-colors group cursor-pointer"
                      >
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
                              {initials}
                            </div>
                            <div>
                              <p className="text-slate-200 font-medium group-hover:text-white transition-colors">{lead.name}</p>
                              <p className="text-slate-600 text-[10px]">{lead.company}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4">
                          <span className={cn(
                            "font-bold text-sm",
                            lead.score >= 60 ? "text-orange-400" : lead.score >= 30 ? "text-amber-400" : "text-slate-400"
                          )}>
                            {lead.score}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          <span className="flex items-center gap-1.5">
                            <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", sm.dot)} />
                            <span className={sm.text}>{sm.label}</span>
                          </span>
                        </td>
                        <td className="py-3 text-slate-500">
                          {relativeTime(lead.lastActivity)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right column: Quick Actions + Top Performers */}
          <div className="flex flex-col gap-4">

            {/* Quick Actions */}
            <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 backdrop-blur shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white">Quick Actions</h3>
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </div>
              <div className="space-y-2.5">
                <button
                  onClick={() => onNavigate?.("leads")}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 group"
                >
                  <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
                  Add New Lead
                </button>
                <button
                  onClick={() => onSendEmail?.(leads[0])}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 border border-slate-700/40"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  Send Email
                </button>
                <button
                  onClick={() => onNavigate?.("analytics")}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white text-sm font-medium transition-all duration-200 border border-slate-700/40"
                >
                  <BarChart3 className="w-4 h-4 text-violet-400" />
                  View Analytics
                </button>
              </div>
            </div>

            {/* Top Performers */}
            <div
              onClick={() => onNavigate?.("gamification")}
              className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 backdrop-blur shadow-xl flex-1 cursor-pointer hover:border-slate-600/60 transition-all"
            >
              <h3 className="text-sm font-semibold text-white mb-4">Top Performers</h3>
              <div className="space-y-3">
                {TOP_PERFORMERS.map((p, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0",
                      p.color
                    )}>
                      {p.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-200 text-xs font-medium truncate">{p.name}</p>
                    </div>
                    <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
                      {p.deals} Deals
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ── Metric Card sub-component ────────────────────────────────────────────────
function MetricCard({
  title, value, icon, iconBg, trend, gradient, glow, valueClass, onClick
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  iconBg: string;
  trend?: string;
  gradient: string;
  glow: string;
  valueClass?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-2xl p-5 border border-slate-700/50 backdrop-blur shadow-xl transition-all duration-300 hover:scale-[1.02] hover:border-slate-600/60 cursor-pointer",
        `bg-gradient-to-br ${gradient}`,
        `shadow-lg ${glow}`,
        "bg-slate-900/70"
      )}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-[11px] text-slate-400 font-medium uppercase tracking-widest">{title}</p>
          <p className={cn("text-2xl font-bold tracking-tight", valueClass ?? "text-white")}>{value}</p>
          {trend && (
            <div className="flex items-center gap-1 text-emerald-400 text-[11px] font-semibold">
              <ArrowUpRight className="w-3 h-3" />
              {trend}
            </div>
          )}
        </div>
        <div className={cn("p-2.5 rounded-xl", iconBg)}>
          {icon}
        </div>
      </div>
    </div>
  );
}
