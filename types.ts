
export enum UserRole {
  PRODUCT_OWNER = 'PRODUCT_OWNER',
  INFLUENCER = 'INFLUENCER',
  CAMPAIGN_MANAGER = 'CAMPAIGN_MANAGER'
}

export type Region = 'Global' | 'India' | 'North America' | 'Europe' | 'SE Asia' | 'Middle East';

export interface Campaign {
  id: string;
  title: string;
  description: string;
  targetAudience: string;
  budget: string;
  duration: string;
  category: string;
  platform: string;
  region: Region;
  ownerId: string;
  createdAt: number;
  status: 'active' | 'completed' | 'pending';
  metrics?: {
    reach: number;
    engagement: number;
    impressions: number;
    clicks: number;
  };
}

export interface AIStrategy {
  summary: string;
  influencerProfiles: string[];
  contentIdeas: string[];
  regionalNuances?: string;
}

export interface AppState {
  user: {
    role: UserRole;
    name: string;
  } | null;
  campaigns: Campaign[];
}
