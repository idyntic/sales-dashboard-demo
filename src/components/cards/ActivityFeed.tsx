import type { Activity } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Trophy, XCircle, Plus, ArrowRight } from 'lucide-react';

interface ActivityFeedProps {
  activities: Activity[];
}

const activityConfig = {
  'deal-won': {
    icon: Trophy,
    color: 'text-green-600',
    bg: 'bg-green-50',
    label: 'Won',
  },
  'deal-lost': {
    icon: XCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    label: 'Lost',
  },
  'deal-created': {
    icon: Plus,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    label: 'Created',
  },
  'deal-moved': {
    icon: ArrowRight,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    label: 'Moved',
  },
};

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => {
          const config = activityConfig[activity.type];
          const Icon = config.icon;

          return (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={cn('rounded-lg p-2 mt-0.5', config.bg)}>
                <Icon className={cn('w-4 h-4', config.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">{activity.repName}</span>{' '}
                  {activity.type === 'deal-won' && 'closed'}
                  {activity.type === 'deal-lost' && 'lost'}
                  {activity.type === 'deal-moved' && 'moved'}{' '}
                  <span className="font-medium">{activity.dealName}</span>
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">{activity.company}</span>
                  <span className="text-xs text-gray-300">·</span>
                  <span className="text-xs font-medium text-gray-700">
                    {formatCurrency(activity.value)}
                  </span>
                  <span className="text-xs text-gray-300">·</span>
                  <span className="text-xs text-gray-400">{formatDate(activity.timestamp)}</span>
                </div>
              </div>
              <span
                className={cn(
                  'text-xs font-medium px-2 py-1 rounded-full',
                  config.bg,
                  config.color,
                )}
              >
                {config.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
