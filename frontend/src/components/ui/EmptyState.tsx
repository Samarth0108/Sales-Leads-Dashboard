import { Users } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState = ({
  title = 'No leads found',
  description = 'Try adjusting your filters or add a new lead.',
  action,
}: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
    <div className="w-16 h-16 rounded-2xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center mb-4">
      <Users size={28} className="text-surface-400 dark:text-surface-500" />
    </div>
    <h3 className="text-base font-semibold text-surface-800 dark:text-surface-200 mb-1">
      {title}
    </h3>
    <p className="text-sm text-surface-500 dark:text-surface-400 max-w-sm mb-6">
      {description}
    </p>
    {action}
  </div>
);
