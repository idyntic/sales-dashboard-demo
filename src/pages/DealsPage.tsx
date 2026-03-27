import { DealsTable } from '@/components/tables/DealsTable';
import { useDeals } from '@/hooks/useDeals';

export function DealsPage() {
  const { data: deals, isLoading } = useDeals();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Deals Pipeline</h1>
        <p className="text-gray-500 mt-1">Manage and track all deals in your pipeline</p>
      </div>

      {isLoading ? (
        <div className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
          <div className="space-y-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-4 w-48 bg-gray-200 rounded" />
                <div className="h-4 w-32 bg-gray-200 rounded" />
                <div className="h-4 w-24 bg-gray-200 rounded" />
                <div className="h-6 w-24 bg-gray-200 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      ) : deals ? (
        <DealsTable data={deals} />
      ) : null}
    </div>
  );
}
