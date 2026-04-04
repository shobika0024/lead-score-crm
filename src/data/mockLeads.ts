export type LeadStatus = "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";
export type ScoreLevel = "hot" | "warm" | "cold";

export interface EmailInteraction {
  id: string;
  type: "sent" | "opened" | "clicked" | "replied" | "bounced";
  subject: string;
  date: string;
  points: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  phone: string;
  status: LeadStatus;
  score: number;
  scoreLevel: ScoreLevel;
  source: string;
  assignedTo: string;
  createdAt: string;
  lastActivity: string;
  interactions: EmailInteraction[];
  tags: string[];
}

export const SCORE_RULES = {
  email_sent: 1,
  email_opened: 5,
  email_clicked: 10,
  email_replied: 25,
  email_bounced: -10,
  form_submitted: 15,
  page_visited: 3,
  demo_requested: 30,
};

export function getScoreLevel(score: number): ScoreLevel {
  if (score >= 60) return "hot";
  if (score >= 30) return "warm";
  return "cold";
}

export const MOCK_LEADS: Lead[] = [
  {
    id: "1", name: "Sneha Reddy", email: "sneha.reddy@techcorp.in", company: "TechCorp India",
    title: "VP of Marketing", phone: "+1 (555) 123-4567", status: "qualified", score: 85,
    scoreLevel: "hot", source: "Website", assignedTo: "Alex Rivera",
    createdAt: "2024-01-15", lastActivity: "2024-03-28",
    interactions: [
      { id: "i1", type: "sent", subject: "Introduction to Our Platform", date: "2024-01-16", points: 1 },
      { id: "i2", type: "opened", subject: "Introduction to Our Platform", date: "2024-01-16", points: 5 },
      { id: "i3", type: "clicked", subject: "Introduction to Our Platform", date: "2024-01-17", points: 10 },
      { id: "i4", type: "replied", subject: "Re: Introduction to Our Platform", date: "2024-01-18", points: 25 },
      { id: "i5", type: "sent", subject: "Case Study: 3x ROI", date: "2024-02-01", points: 1 },
      { id: "i6", type: "opened", subject: "Case Study: 3x ROI", date: "2024-02-01", points: 5 },
      { id: "i7", type: "clicked", subject: "Case Study: 3x ROI", date: "2024-02-02", points: 10 },
      { id: "i8", type: "replied", subject: "Re: Case Study", date: "2024-02-03", points: 25 },
    ],
    tags: ["enterprise", "high-priority"],
  },
  {
    id: "2", name: "Arjun Mehta", email: "arjun.mehta@innovate.co.in", company: "InnovateCo",
    title: "CTO", phone: "+1 (555) 234-5678", status: "proposal", score: 72,
    scoreLevel: "hot", source: "LinkedIn", assignedTo: "Jordan Kim",
    createdAt: "2024-02-01", lastActivity: "2024-03-25",
    interactions: [
      { id: "i9", type: "sent", subject: "Product Demo Invite", date: "2024-02-02", points: 1 },
      { id: "i10", type: "opened", subject: "Product Demo Invite", date: "2024-02-02", points: 5 },
      { id: "i11", type: "replied", subject: "Re: Product Demo", date: "2024-02-03", points: 25 },
      { id: "i12", type: "sent", subject: "Proposal: Enterprise Plan", date: "2024-03-10", points: 1 },
      { id: "i13", type: "opened", subject: "Proposal: Enterprise Plan", date: "2024-03-10", points: 5 },
      { id: "i14", type: "clicked", subject: "Proposal: Enterprise Plan", date: "2024-03-11", points: 10 },
    ],
    tags: ["startup", "demo-completed"],
  },
  {
    id: "3", name: "Ananya Iyer", email: "ananya.iyer@globalretail.in", company: "Global Retail India",
    title: "Director of Sales", phone: "+1 (555) 345-6789", status: "contacted", score: 42,
    scoreLevel: "warm", source: "Referral", assignedTo: "Alex Rivera",
    createdAt: "2024-02-15", lastActivity: "2024-03-20",
    interactions: [
      { id: "i15", type: "sent", subject: "Welcome to Our Newsletter", date: "2024-02-16", points: 1 },
      { id: "i16", type: "opened", subject: "Welcome to Our Newsletter", date: "2024-02-17", points: 5 },
      { id: "i17", type: "sent", subject: "New Feature Announcement", date: "2024-03-01", points: 1 },
      { id: "i18", type: "opened", subject: "New Feature Announcement", date: "2024-03-01", points: 5 },
      { id: "i19", type: "clicked", subject: "New Feature Announcement", date: "2024-03-02", points: 10 },
      { id: "i20", type: "replied", subject: "Re: Feature Question", date: "2024-03-05", points: 25 },
    ],
    tags: ["retail", "mid-market"],
  },
  {
    id: "4", name: "Rahul Deshmukh", email: "rahul.d@startupxyz.in", company: "StartupXYZ Mumbai",
    title: "Founder & CEO", phone: "+1 (555) 456-7890", status: "new", score: 18,
    scoreLevel: "cold", source: "Cold Email", assignedTo: "Jordan Kim",
    createdAt: "2024-03-01", lastActivity: "2024-03-15",
    interactions: [
      { id: "i21", type: "sent", subject: "Intro: How We Help Startups", date: "2024-03-02", points: 1 },
      { id: "i22", type: "opened", subject: "Intro: How We Help Startups", date: "2024-03-03", points: 5 },
      { id: "i23", type: "sent", subject: "Follow Up", date: "2024-03-10", points: 1 },
      { id: "i24", type: "opened", subject: "Follow Up", date: "2024-03-11", points: 5 },
      { id: "i25", type: "clicked", subject: "Follow Up", date: "2024-03-12", points: 10 },
    ],
    tags: ["startup", "early-stage"],
  },
  {
    id: "5", name: "Kavita Nair", email: "kavita.nair@megafinance.com", company: "MegaFinance Bangalore",
    title: "Head of Operations", phone: "+1 (555) 567-8901", status: "won", score: 95,
    scoreLevel: "hot", source: "Conference", assignedTo: "Alex Rivera",
    createdAt: "2024-01-05", lastActivity: "2024-03-30",
    interactions: [
      { id: "i26", type: "sent", subject: "Great Meeting at FinTech Summit", date: "2024-01-06", points: 1 },
      { id: "i27", type: "replied", subject: "Re: Great Meeting", date: "2024-01-07", points: 25 },
      { id: "i28", type: "sent", subject: "Custom Demo for MegaFinance", date: "2024-01-20", points: 1 },
      { id: "i29", type: "opened", subject: "Custom Demo for MegaFinance", date: "2024-01-20", points: 5 },
      { id: "i30", type: "clicked", subject: "Custom Demo for MegaFinance", date: "2024-01-21", points: 10 },
      { id: "i31", type: "replied", subject: "Re: Demo Feedback", date: "2024-01-25", points: 25 },
      { id: "i32", type: "sent", subject: "Contract & Onboarding", date: "2024-02-15", points: 1 },
      { id: "i33", type: "replied", subject: "Re: Contract Signed!", date: "2024-02-20", points: 25 },
    ],
    tags: ["enterprise", "finance", "champion"],
  },
  {
    id: "6", name: "Vikram Singh", email: "vikram.singh@cloudsystems.net.in", company: "CloudSystems Delhi",
    title: "IT Manager", phone: "+1 (555) 678-9012", status: "contacted", score: 12,
    scoreLevel: "cold", source: "Website", assignedTo: "Jordan Kim",
    createdAt: "2024-03-10", lastActivity: "2024-03-18",
    interactions: [
      { id: "i34", type: "sent", subject: "Welcome!", date: "2024-03-11", points: 1 },
      { id: "i35", type: "opened", subject: "Welcome!", date: "2024-03-12", points: 5 },
      { id: "i36", type: "sent", subject: "Product Overview", date: "2024-03-15", points: 1 },
      { id: "i37", type: "opened", subject: "Product Overview", date: "2024-03-16", points: 5 },
    ],
    tags: ["smb"],
  },
  {
    id: "7", name: "Priya Sharma", email: "priya@healthplus.org", company: "HealthPlus",
    title: "VP of Technology", phone: "+1 (555) 789-0123", status: "qualified", score: 58,
    scoreLevel: "warm", source: "Webinar", assignedTo: "Alex Rivera",
    createdAt: "2024-02-10", lastActivity: "2024-03-22",
    interactions: [
      { id: "i38", type: "sent", subject: "Webinar Recording", date: "2024-02-11", points: 1 },
      { id: "i39", type: "opened", subject: "Webinar Recording", date: "2024-02-11", points: 5 },
      { id: "i40", type: "clicked", subject: "Webinar Recording", date: "2024-02-12", points: 10 },
      { id: "i41", type: "sent", subject: "Healthcare Solutions Guide", date: "2024-02-25", points: 1 },
      { id: "i42", type: "opened", subject: "Healthcare Solutions Guide", date: "2024-02-26", points: 5 },
      { id: "i43", type: "clicked", subject: "Healthcare Solutions Guide", date: "2024-02-26", points: 10 },
      { id: "i44", type: "replied", subject: "Re: Compliance Question", date: "2024-03-01", points: 25 },
    ],
    tags: ["healthcare", "compliance"],
  },
  {
    id: "8", name: "Rohan Das", email: "rohan.das@buildright.co.in", company: "BuildRight Kolkata",
    title: "Sales Manager", phone: "+1 (555) 890-1234", status: "lost", score: 8,
    scoreLevel: "cold", source: "Cold Email", assignedTo: "Jordan Kim",
    createdAt: "2024-01-20", lastActivity: "2024-02-10",
    interactions: [
      { id: "i45", type: "sent", subject: "Sales Tools for Growing Teams", date: "2024-01-21", points: 1 },
      { id: "i46", type: "bounced", subject: "Sales Tools for Growing Teams", date: "2024-01-21", points: -10 },
      { id: "i47", type: "sent", subject: "Try Again: Sales Tools", date: "2024-02-01", points: 1 },
      { id: "i48", type: "opened", subject: "Try Again: Sales Tools", date: "2024-02-02", points: 5 },
    ],
    tags: ["construction"],
  },
];

export const PIPELINE_STAGES: { key: LeadStatus; label: string; color: string }[] = [
  { key: "new", label: "New", color: "bg-info" },
  { key: "contacted", label: "Contacted", color: "bg-muted-foreground" },
  { key: "qualified", label: "Qualified", color: "bg-warning" },
  { key: "proposal", label: "Proposal", color: "bg-accent" },
  { key: "won", label: "Won", color: "bg-success" },
  { key: "lost", label: "Lost", color: "bg-destructive" },
];
