import type { KPIs, RevenuePoint, Activity } from '@/types';

export async function fetchKPIs(): Promise<KPIs> {
  const res = await fetch('/api/kpis');
  if (!res.ok) throw new Error('Failed to fetch KPIs');
  return res.json();
}

export async function fetchRevenueTrend(): Promise<RevenuePoint[]> {
  const res = await fetch('/api/revenue');
  if (!res.ok) throw new Error('Failed to fetch revenue trend');
  return res.json();
}

export async function fetchActivity(): Promise<Activity[]> {
  const res = await fetch('/api/activity');
  if (!res.ok) throw new Error('Failed to fetch activity');
  return res.json();
}
