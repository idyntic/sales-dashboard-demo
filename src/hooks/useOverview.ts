import { useQuery } from '@tanstack/react-query';
import { fetchKPIs, fetchRevenueTrend, fetchActivity } from '@/api/overview';

export function useKPIs() {
  return useQuery({
    queryKey: ['kpis'],
    queryFn: fetchKPIs,
  });
}

export function useRevenueTrend() {
  return useQuery({
    queryKey: ['revenue'],
    queryFn: fetchRevenueTrend,
  });
}

export function useActivity() {
  return useQuery({
    queryKey: ['activity'],
    queryFn: fetchActivity,
  });
}
