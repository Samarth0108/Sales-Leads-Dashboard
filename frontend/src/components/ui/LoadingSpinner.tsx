interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-10 w-10 border-[3px]',
};

export const LoadingSpinner = ({ size = 'md', className = '' }: LoadingSpinnerProps) => (
  <div
    className={`${sizeMap[size]} animate-spin rounded-full border-surface-200 border-t-brand-600 dark:border-surface-700 dark:border-t-brand-400 ${className}`}
  />
);

export const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-surface-50 dark:bg-surface-950">
    <div className="flex flex-col items-center gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-sm text-surface-500 dark:text-surface-400">Loading...</p>
    </div>
  </div>
);
