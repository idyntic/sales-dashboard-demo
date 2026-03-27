import type { SalesRep } from '@/types';

export async function fetchReps(): Promise<SalesRep[]> {
  const res = await fetch('/api/reps');
  if (!res.ok) throw new Error('Failed to fetch reps');
  return res.json();
}

export async function fetchRep(id: string): Promise<SalesRep> {
  const res = await fetch(`/api/reps/${id}`);
  if (!res.ok) throw new Error('Failed to fetch rep');
  return res.json();
}
