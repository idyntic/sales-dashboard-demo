import type { KPIs, RevenuePoint, Activity } from '@/types';
import { deals } from './deals';

export function generateKPIs(): KPIs {
  const closedWon = deals.filter((d) => d.stage === 'closed-won');
  const closedLost = deals.filter((d) => d.stage === 'closed-lost');
  const totalClosed = closedWon.length + closedLost.length;

  const totalRevenue = closedWon.reduce((sum, d) => sum + d.value, 0);
  const winRate = totalClosed > 0 ? (closedWon.length / totalClosed) * 100 : 0;
  const avgDealSize = closedWon.length > 0 ? totalRevenue / closedWon.length : 0;

  return {
    totalRevenue,
    dealsClosed: closedWon.length,
    winRate,
    avgDealSize,
    revenueChange: 12.5,
    dealsChange: 8.3,
    winRateChange: -2.1,
    avgDealChange: 5.7,
  };
}

export function generateRevenueTrend(): RevenuePoint[] {
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const now = new Date();
  const currentMonth = now.getMonth();

  return months.map((month, i) => ({
    month,
    revenue: i <= currentMonth ? Math.round(150000 + Math.random() * 350000 + i * 25000) : 0,
  }));
}

export function generateActivities(): Activity[] {
  const closedWon = deals.filter((d) => d.stage === 'closed-won');
  const closedLost = deals.filter((d) => d.stage === 'closed-lost');
  const active = deals.filter((d) => d.stage !== 'closed-won' && d.stage !== 'closed-lost');

  const activities: Activity[] = [];

  closedWon.slice(0, 3).forEach((deal, i) => {
    activities.push({
      id: `act-won-${i}`,
      type: 'deal-won',
      dealName: deal.name,
      repName: deal.repName,
      company: deal.company,
      value: deal.value,
      timestamp: deal.createdAt,
    });
  });

  closedLost.slice(0, 2).forEach((deal, i) => {
    activities.push({
      id: `act-lost-${i}`,
      type: 'deal-lost',
      dealName: deal.name,
      repName: deal.repName,
      company: deal.company,
      value: deal.value,
      timestamp: deal.createdAt,
    });
  });

  active.slice(0, 3).forEach((deal, i) => {
    activities.push({
      id: `act-moved-${i}`,
      type: 'deal-moved',
      dealName: deal.name,
      repName: deal.repName,
      company: deal.company,
      value: deal.value,
      timestamp: deal.createdAt,
      fromStage: 'prospecting',
      toStage: deal.stage,
    });
  });

  return activities.sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );
}

export const kpis = generateKPIs();
export const revenueTrend = generateRevenueTrend();
export const activities = generateActivities();
