import { useQuery } from '@tanstack/react-query';
import { fetchReps } from '@/api/team';

export function useReps() {
  return useQuery({
    queryKey: ['reps'],
    queryFn: fetchReps,
  });
}
