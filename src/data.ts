export type View = "today" | "before" | "connected" | "active" | "busy";
export type ChannelId = "whatsapp" | "instagram" | "livechat" | "messenger";

export interface Channel {
  id: ChannelId;
  name: string;
  does: string;
  needs: string;
  offer?: string;
}

// Setup times and requirements for WhatsApp and Instagram come from Spur's own channel pages.
export const channels: Channel[] = [
  { id: "whatsapp", name: "WhatsApp", offer: "₹100 free credits",
    does: "Replies, broadcasts and order updates",
    needs: "Takes about 5 minutes. Log in with Facebook, then use your current number or get a new one free." },
  { id: "instagram", name: "Instagram",
    does: "DMs, story replies and comments",
    needs: "Takes about 2 minutes. You need a Business or Creator account." },
  { id: "livechat", name: "Live chat",
    does: "A chat widget for your website",
    needs: "You add the Spur widget to your website." },
  { id: "messenger", name: "Messenger",
    does: "Chats from your Facebook Page",
    needs: "Log in with the Facebook account that manages your Page." },
];

export const channelById = (id: ChannelId) => channels.find((c) => c.id === id)!;

// Made-up numbers, to show Home once several channels are in use.
export const week: { id: ChannelId; chats: number; byAgent: number; waiting: number; problem?: string }[] = [
  { id: "whatsapp", chats: 128, byAgent: 117, waiting: 2 },
  { id: "livechat", chats: 37, byAgent: 31, waiting: 1 },
  { id: "instagram", chats: 46, byAgent: 40, waiting: 0, problem: "Your Instagram login expired, so new DMs aren't coming in." },
];
export const waiting: { id: ChannelId; text: string; since: string }[] = [
  { id: "whatsapp", text: "Can I visit the flat this evening?", since: "Waiting 12 min" },
  { id: "livechat", text: "Can two of us share the deposit?", since: "Waiting 25 min" },
  { id: "whatsapp", text: "The booking page won't load", since: "Waiting 40 min" },
];

export interface Reply { text: string; link?: { label: string; href: string } }

// Spur suggested these four questions for this site. The answers here are written by hand from easeyourlease.in.
export const samples: { question: string; reply: Reply }[] = [
  { question: "Do you have any furnished flats for rent in Noida?",
    reply: { text: "Yes. Our Noida page lists the homes open right now, with the rent and move-in cost for each one.",
      link: { label: "View Noida homes", href: "https://easeyourlease.in/furnished-flats-for-rent-in-noida" } } },
  { question: "Is there really zero brokerage on your flats?",
    reply: { text: "Yes, every home has zero brokerage. Maintenance and bills are paid separately from rent." } },
  { question: "What documents do I need to rent a flat through you?",
    reply: { text: "A photo ID. It can be a passport, driving licence, voter ID or Aadhaar. You upload it after booking and our team verifies it.",
      link: { label: "Read the FAQ", href: "https://easeyourlease.in/faq" } } },
  { question: "How much do I need to pay before moving in?",
    reply: { text: "20% of one month's rent to book. Before you move in, you pay the rest of the first month plus a refundable deposit of one month's rent." } },
];

export const fallback: Reply = {
  text: "This prototype only has answers for the four suggested questions. In Spur, your trained agent would answer this.",
};
