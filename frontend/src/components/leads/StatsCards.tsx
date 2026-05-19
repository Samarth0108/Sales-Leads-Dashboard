import { Users, TrendingUp, UserCheck, UserX } from 'lucide-react';
import { LeadStats } from '../../types';

interface StatsCardsProps {
  stats: LeadStats | null;
}

export const StatsCards = ({ stats }: StatsCardsProps) => {
  const cards = [
    {
      label: 'Total Leads',
      value: stats?.total ?? 0,
      icon: Users,
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
      border: 'border-l-blue-500',
    },
    {
      label: 'Qualified',
      value: stats?.byStatus?.Qualified ?? 0,
      icon: UserCheck,
      color: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
      border: 'border-l-green-500',
    },
    {
      label: 'In Progress',
      value: (stats?.byStatus?.New ?? 0) + (stats?.byStatus?.Contacted ?? 0),
      icon: TrendingUp,
      color: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
      border: 'border-l-yellow-500',
    },
    {
      label: 'Lost',
      value: stats?.byStatus?.Lost ?? 0,
      icon: UserX,
      color: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
      border: 'border-l-red-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`card p-4 border-l-4 ${card.border} animate-fade-in`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                  {card.label}
                </p>
                <p className="text-2xl font-bold text-surface-900 dark:text-surface-100 mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`p-2 rounded-lg ${card.color}`}>
                <Icon size={18} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
