import type { Lead } from "./mockLeads";

export type StreakType = "sales-activity" | "lead-engagement" | "follow-up" | "conversion";

export interface Streak {
  id: string;
  type: StreakType;
  label: string;
  emoji: string;
  description: string;
  currentStreak: number;
  longestStreak: number;
  isActive: boolean;
  lastActionDate: string;
  milestones: StreakMilestone[];
  history: boolean[]; // last 30 days, true = active
}

export interface StreakMilestone {
  days: number;
  label: string;
  emoji: string;
  reward: string;
  achieved: boolean;
}

export interface LeadStreak {
  leadId: string;
  leadName: string;
  company: string;
  streak: number;
  type: "email-open" | "link-click" | "reply";
  lastDate: string;
  trend: "rising" | "stable" | "declining";
}

const MILESTONES: Record<StreakType, StreakMilestone[]> = {
  "sales-activity": [
    { days: 3, label: "Getting Started", emoji: "🌱", reward: "+5 bonus points", achieved: true },
    { days: 7, label: "On a Roll", emoji: "🔥", reward: "+15 bonus points", achieved: true },
    { days: 14, label: "Unstoppable", emoji: "⚡", reward: "+30 bonus points", achieved: false },
    { days: 30, label: "Legend", emoji: "🏆", reward: "Gold Badge", achieved: false },
  ],
  "lead-engagement": [
    { days: 3, label: "Curious", emoji: "👀", reward: "Priority lead flag", achieved: true },
    { days: 5, label: "Interested", emoji: "💡", reward: "Auto-notify sales rep", achieved: true },
    { days: 7, label: "Highly Engaged", emoji: "🔥", reward: "Hot lead upgrade", achieved: false },
    { days: 14, label: "Champion", emoji: "🌟", reward: "VIP status", achieved: false },
  ],
  "follow-up": [
    { days: 5, label: "Consistent", emoji: "📞", reward: "+10 bonus points", achieved: true },
    { days: 10, label: "Dedicated", emoji: "💪", reward: "+25 bonus points", achieved: true },
    { days: 20, label: "Relentless", emoji: "🎯", reward: "+50 bonus points", achieved: false },
    { days: 30, label: "Follow-Up King", emoji: "👑", reward: "Special Badge", achieved: false },
  ],
  "conversion": [
    { days: 2, label: "Closer", emoji: "🤝", reward: "+20 bonus points", achieved: true },
    { days: 5, label: "Deal Machine", emoji: "⚙️", reward: "+50 bonus points", achieved: false },
    { days: 7, label: "Sales Titan", emoji: "🏅", reward: "Titan Badge", achieved: false },
    { days: 10, label: "Revenue King", emoji: "💰", reward: "Diamond Badge", achieved: false },
  ],
};

function generateHistory(streak: number): boolean[] {
  const history: boolean[] = [];
  for (let i = 29; i >= 0; i--) {
    if (i < streak) {
      history.push(true);
    } else {
      history.push(Math.random() > 0.4);
    }
  }
  // Ensure last `streak` days are true
  for (let i = 0; i < streak && i < 30; i++) {
    history[29 - i] = true;
  }
  return history;
}

export const SALESPERSON_STREAKS: Streak[] = [
  {
    id: "s1",
    type: "sales-activity",
    label: "Sales Activity Streak",
    emoji: "🔥",
    description: "Login, update leads & send emails daily",
    currentStreak: 12,
    longestStreak: 23,
    isActive: true,
    lastActionDate: new Date().toISOString().split("T")[0],
    milestones: MILESTONES["sales-activity"],
    history: generateHistory(12),
  },
  {
    id: "s2",
    type: "follow-up",
    label: "Follow-Up Streak",
    emoji: "📞",
    description: "Follow up with at least one lead every day",
    currentStreak: 8,
    longestStreak: 15,
    isActive: true,
    lastActionDate: new Date().toISOString().split("T")[0],
    milestones: MILESTONES["follow-up"],
    history: generateHistory(8),
  },
  {
    id: "s3",
    type: "conversion",
    label: "Conversion Streak",
    emoji: "🎯",
    description: "Close at least one deal per day",
    currentStreak: 3,
    longestStreak: 7,
    isActive: true,
    lastActionDate: new Date().toISOString().split("T")[0],
    milestones: MILESTONES["conversion"],
    history: generateHistory(3),
  },
];

export function generateLeadStreaks(leads: Lead[]): LeadStreak[] {
  return leads
    .filter(l => l.interactions.length >= 3)
    .map(l => {
      const opens = l.interactions.filter(i => i.type === "opened").length;
      const clicks = l.interactions.filter(i => i.type === "clicked").length;
      const replies = l.interactions.filter(i => i.type === "replied").length;

      let type: LeadStreak["type"] = "email-open";
      let streak = opens;
      if (replies > 0) { type = "reply"; streak = replies * 3; }
      else if (clicks > 1) { type = "link-click"; streak = clicks * 2; }

      const trend: LeadStreak["trend"] =
        l.scoreLevel === "hot" ? "rising" : l.scoreLevel === "warm" ? "stable" : "declining";

      return {
        leadId: l.id,
        leadName: l.name,
        company: l.company,
        streak: Math.min(streak, 14),
        type,
        lastDate: l.lastActivity,
        trend,
      };
    })
    .sort((a, b) => b.streak - a.streak);
}

// Re-export existing streak data for backward compat
export function generateHeatmapData(): { date: string; count: number }[] {
  const data: { date: string; count: number }[] = [];
  const today = new Date();

  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const base = isWeekend ? 1 : 4;
    const variance = isWeekend ? 3 : 8;
    const count = Math.max(0, Math.floor(Math.random() * variance) + (Math.random() > 0.15 ? base : 0));
    data.push({ date: d.toISOString().split("T")[0], count });
  }

  return data;
}

export const STREAK_DATA = {
  currentStreak: 12,
  longestStreak: 23,
  todayActions: 7,
  weeklyTarget: 35,
  weeklyDone: 28,
};

export const HEATMAP_DATA = generateHeatmapData();
