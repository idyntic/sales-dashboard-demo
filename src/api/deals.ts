import type { Deal } from '@/types';

export async function fetchDeals(params?: { stage?: string; repId?: string }): Promise<Deal[]> {
  const searchParams = new URLSearchParams();
  if (params?.stage) searchParams.set('stage', params.stage);
  if (params?.repId) searchParams.set('repId', params.repId);

  const query = searchParams.toString();
  const res = await fetch(`/api/deals${query ? `?${query}` : ''}`);
  if (!res.ok) throw new Error('Failed to fetch deals');
  return res.json();
}

export async function fetchDeal(id: string): Promise<Deal> {
  const res = await fetch(`/api/deals/${id}`);
  if (!res.ok) throw new Error('Failed to fetch deal');
  return res.json();
}
