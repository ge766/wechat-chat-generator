export type TabMode = 'single' | 'group' | 'advanced' | 'revenue';
export type NetworkType = '5G' | '4G' | '3G' | 'WiFi';
export type ThemeMode = 'light' | 'dark';
export type PhoneOS = 'ios' | 'android';

export interface ChatMember {
  id: string;
  code: string; // e.g., 'A', 'B', 'C', 'D'
  name: string;
  avatar: string;
  isSelf: boolean;
}

export type MessageType =
  | 'text'
  | 'time'
  | 'image'
  | 'voice'
  | 'redpacket'
  | 'transfer';

export interface ChatMessage {
  id: string;
  type: MessageType;
  senderId?: string;
  content: string;
  duration?: number;
  unread?: boolean;
  amount?: string;
  claimed?: boolean;
  imageUrl?: string;
}

export interface PhoneAppearance {
  time: string;
  signal: number;
  network: NetworkType;
  battery: number;
  charging: boolean;
  theme: ThemeMode;
  os: PhoneOS;
  earpiece: boolean;
  unreadCount: number;
  voiceInputMode: boolean;
  backgroundImage: string;
}

export interface RevenuePoint {
  date: string;
  value: number;
}

export interface RevenueData {
  appName: string;
  yesterdayRevenue: string;
  monthRevenue: string;
  dayGrowth: string;
  weekGrowth: string;
  sevenDays: RevenuePoint[];
}
