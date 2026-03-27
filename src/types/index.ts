export type DealStage =
  | 'prospecting'
  | 'qualification'
  | 'proposal'
  | 'negotiation'
  | 'closed-won'
  | 'closed-lost';

export interface Deal {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: DealStage;
  repId: string;
  repName: string;
  createdAt: string;
  closeDate: string;
  probability: number;
}

export interface SalesRep {
  id: string;
  name: string;
  email: string;
  avatar: string;
  dealsClosed: number;
  totalRevenue: number;
  winRate: number;
  activeDeals: number;
}

export interface KPIs {
  totalRevenue: number;
  dealsClosed: number;
  winRate: number;
  avgDealSize: number;
  revenueChange: number;
  dealsChange: number;
  winRateChange: number;
  avgDealChange: number;
}

export interface RevenuePoint {
  month: string;
  revenue: number;
}

export interface Activity {
  id: string;
  type: 'deal-won' | 'deal-lost' | 'deal-created' | 'deal-moved';
  dealName: string;
  repName: string;
  company: string;
  value: number;
  timestamp: string;
  fromStage?: DealStage;
  toStage?: DealStage;
}
