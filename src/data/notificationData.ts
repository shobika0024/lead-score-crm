export interface Notification {
  id: string;
  type: "lead_added" | "email_opened" | "high_score" | "reminder";
  message: string;
  time: string;
  isRead: boolean;
  leadId?: string;
}

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    type: "high_score",
    message: "Sarah Chen achieved a High Score of 85!",
    time: "2 minutes ago",
    isRead: false,
    leadId: "1",
  },
  {
    id: "n2",
    type: "email_opened",
    message: "Marcus Johnson opened 'Proposal: Enterprise Plan'",
    time: "15 minutes ago",
    isRead: false,
    leadId: "2",
  },
  {
    id: "n3",
    type: "lead_added",
    message: "New lead 'David Park' assigned to you from Cold Email",
    time: "1 hour ago",
    isRead: true,
    leadId: "4",
  },
  {
    id: "n4",
    type: "reminder",
    message: "Follow-up due for Lisa Fernandez",
    time: "3 hours ago",
    isRead: true,
    leadId: "5",
  },
];
