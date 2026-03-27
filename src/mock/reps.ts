import type { SalesRep } from '@/types';
import { deals } from './deals';

const repsData: Omit<SalesRep, 'dealsClosed' | 'totalRevenue' | 'winRate' | 'activeDeals'>[] = [
  { id: 'rep-1', name: 'Sarah Chen', email: 'sarah.chen@company.com', avatar: '' },
  { id: 'rep-2', name: 'Marcus Johnson', email: 'marcus.j@company.com', avatar: '' },
  { id: 'rep-3', name: 'Emily Rodriguez', email: 'emily.r@company.com', avatar: '' },
  { id: 'rep-4', name: 'David Kim', email: 'david.kim@company.com', avatar: '' },
  { id: 'rep-5', name: 'Jessica Taylor', email: 'jessica.t@company.com', avatar: '' },
  { id: 'rep-6', name: 'Alex Thompson', email: 'alex.t@company.com', avatar: '' },
  { id: 'rep-7', name: 'Priya Patel', email: 'priya.p@company.com', avatar: '' },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

export function generateReps(): SalesRep[] {
  return repsData.map((rep) => {
    const repDeals = deals.filter((d) => d.repId === rep.id);
    const closedWon = repDeals.filter((d) => d.stage === 'closed-won');
    const closedLost = repDeals.filter((d) => d.stage === 'closed-lost');
    const active = repDeals.filter((d) => d.stage !== 'closed-won' && d.stage !== 'closed-lost');
    const totalClosed = closedWon.length + closedLost.length;

    return {
      ...rep,
      avatar: getInitials(rep.name),
      dealsClosed: closedWon.length,
      totalRevenue: closedWon.reduce((sum, d) => sum + d.value, 0),
      winRate: totalClosed > 0 ? (closedWon.length / totalClosed) * 100 : 0,
      activeDeals: active.length,
    };
  });
}

export const reps = generateReps();
