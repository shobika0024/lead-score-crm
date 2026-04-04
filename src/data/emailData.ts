export interface EmailInteraction {
  id: string;
  leadName: string;
  subject: string;
  type: "sent" | "opened" | "clicked" | "replied";
  time: string;
  points: number;
}

export const MOCK_EMAIL_ACTIVITY: EmailInteraction[] = [
  {
    id: "e1",
    leadName: "Sarah Chen",
    subject: "Re: Introduction to Our Platform",
    type: "replied",
    time: "5 minutes ago",
    points: 25,
  },
  {
    id: "e2",
    leadName: "Marcus Johnson",
    subject: "Proposal: Enterprise Plan",
    type: "clicked",
    time: "20 minutes ago",
    points: 10,
  },
  {
    id: "e3",
    leadName: "Marcus Johnson",
    subject: "Proposal: Enterprise Plan",
    type: "opened",
    time: "22 minutes ago",
    points: 5,
  },
  {
    id: "e4",
    leadName: "Emily Nakamura",
    subject: "Welcome to Our Newsletter",
    type: "opened",
    time: "1 hour ago",
    points: 5,
  },
  {
    id: "e5",
    leadName: "David Park",
    subject: "Intro: How We Help Startups",
    type: "sent",
    time: "2 hours ago",
    points: 1,
  },
];
