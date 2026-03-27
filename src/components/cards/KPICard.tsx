import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
}

export function KPICard({ title, value, change, icon: Icon }: KPICardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="rounded-lg bg-primary-50 p-2">
          <Icon className="w-5 h-5 text-primary-600" />
        </div>
      </div>
      <p className="mt-3 text-2xl font-bold text-gray-900">{value}</p>
      <div className="mt-2 flex items-center gap-1">
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-green-500" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-500" />
        )}
        <span className={cn('text-sm font-medium', isPositive ? 'text-green-600' : 'text-red-600')}>
          {isPositive ? '+' : ''}
          {change.toFixed(1)}%
        </span>
        <span className="text-sm text-gray-400 ml-1">vs last month</span>
      </div>
    </div>
  );
}
