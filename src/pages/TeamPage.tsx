import { RepLeaderboard } from '@/components/tables/RepLeaderboard';
import { useReps } from '@/hooks/useTeam';

export function TeamPage() {
  const { data: reps, isLoading } = useReps();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Team Performance</h1>
        <p className="text-gray-500 mt-1">Track your sales team leaderboard</p>
      </div>

      {isLoading ? (
        <div className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
          <div className="space-y-4">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-7 h-7 rounded-full bg-gray-200" />
                <div className="w-9 h-9 rounded-full bg-gray-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-32 bg-gray-200 rounded" />
                  <div className="h-3 w-48 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : reps ? (
        <RepLeaderboard data={reps} />
      ) : null}
    </div>
  );
}
