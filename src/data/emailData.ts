export interface InteractionUpdate {
  id: string;
  leadName: string;
  subject: string;
  type: "sent" | "opened" | "clicked" | "replied" | "social_dm" | "social_mention" | "social_comment" | "lead_ad";
  time: string;
  points: number;
  platform?: "email" | "instagram" | "facebook" | "linkedin" | "twitter";
}

export const MOCK_ACTIVITY: InteractionUpdate[] = [
  {
    id: "e1",
    leadName: "Sarah Chen",
    subject: "LinkedIn Lead Gen: B2B Summer Internship Inquiry",
    type: "lead_ad",
    platform: "linkedin",
    time: "2 mins ago",
    points: 100,
  },
  {
    id: "e2",
    leadName: "Gordon Ramsey",
    subject: "Automated: 'Summer Grilling Plan' Delivered (via Gmail API)",
    type: "sent",
    platform: "email",
    time: "15 mins ago",
    points: 5,
  },
  {
    id: "e3",
    leadName: "Gordon Ramsey",
    subject: "Opened: 'Summer Grilling Plan' (tracked via Pixel)",
    type: "opened",
    platform: "email",
    time: "32 mins ago",
    points: 10,
  },
  {
    id: "e4",
    leadName: "Chef Mario",
    subject: "New DM from 'Professional Chefs' Group: 'Let's collaborate!'",
    type: "social_dm",
    platform: "linkedin",
    time: "1 hour ago",
    points: 40,
  },
  {
    id: "e5",
    leadName: "Marcus Johnson",
    subject: "Mentioned your hashtag #SummerGrilla in a tweet: 'Best recipes!'",
    type: "social_mention",
    platform: "twitter",
    time: "2 hours ago",
    points: 30,
  },
  {
    id: "e6",
    leadName: "Jamie Oliver",
    subject: "Replied via Messenger: 'Is there a vegan version of the course?'",
    type: "social_dm",
    platform: "facebook",
    time: "3 hours ago",
    points: 30,
  },
];

export const MOCK_EMAIL_ACTIVITY = MOCK_ACTIVITY; // Backward compatibility
