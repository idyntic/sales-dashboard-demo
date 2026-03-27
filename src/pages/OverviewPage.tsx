import { DollarSign, Target, TrendingUp, BarChart3 } from 'lucide-react';
import { KPICard } from '@/components/cards/KPICard';
import { RevenueChart } from '@/components/charts/RevenueChart';
import { ActivityFeed } from '@/components/cards/ActivityFeed';
import { useKPIs, useRevenueTrend, useActivity } from '@/hooks/useOverview';
import { formatCurrency } from '@/lib/utils';

export function OverviewPage() {
  const { data: kpis, isLoading: kpisLoading } = useKPIs();
  const { data: revenue, isLoading: revenueLoading } = useRevenueTrend();
  const { data: activities, isLoading: activitiesLoading } = useActivity();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
        <p className="text-gray-500 mt-1">Your sales performance at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpisLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
              <div className="h-4 w-24 bg-gray-200 rounded" />
              <div className="h-8 w-32 bg-gray-200 rounded mt-3" />
              <div className="h-4 w-20 bg-gray-200 rounded mt-2" />
            </div>
          ))
        ) : kpis ? (
          <>
            <KPICard
              title="Total Revenue"
              value={formatCurrency(kpis.totalRevenue)}
              change={kpis.revenueChange}
              icon={DollarSign}
            />
            <KPICard
              title="Deals Closed"
              value={kpis.dealsClosed.toString()}
              change={kpis.dealsChange}
              icon={Target}
            />
            <KPICard
              title="Win Rate"
              value={`${kpis.winRate.toFixed(1)}%`}
              change={kpis.winRateChange}
              icon={TrendingUp}
            />
            <KPICard
              title="Avg Deal Size"
              value={formatCurrency(kpis.avgDealSize)}
              change={kpis.avgDealChange}
              icon={BarChart3}
            />
          </>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {revenueLoading ? (
            <div className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse h-96" />
          ) : revenue ? (
            <RevenueChart data={revenue} />
          ) : null}
        </div>
        <div>
          {activitiesLoading ? (
            <div className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse h-96" />
          ) : activities ? (
            <ActivityFeed activities={activities} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
