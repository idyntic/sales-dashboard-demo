import { useQuery } from '@tanstack/react-query';
import { fetchDeals } from '@/api/deals';

export function useDeals(params?: { stage?: string; repId?: string }) {
  return useQuery({
    queryKey: ['deals', params],
    queryFn: () => fetchDeals(params),
  });
}
