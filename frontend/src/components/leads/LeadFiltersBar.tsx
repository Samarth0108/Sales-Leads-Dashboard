import { useState, useEffect } from 'react';
import { Search, Filter, X, Download, Plus } from 'lucide-react';
import { LeadFilters as FiltersType, LeadStatus, LeadSource } from '../../types';
import { STATUS_OPTIONS, SOURCE_OPTIONS } from '../../utils';
import { useDebounce } from '../../hooks/useDebounce';
import { useAuthStore } from '../../store/authStore';

interface LeadFiltersProps {
  filters: FiltersType;
  onFilterChange: (filters: Partial<FiltersType>) => void;
  onReset: () => void;
  onExport: () => void;
  onAddLead: () => void;
}

export const LeadFiltersBar = ({
  filters,
  onFilterChange,
  onReset,
  onExport,
  onAddLead,
}: LeadFiltersProps) => {
  const { user } = useAuthStore();
  const [searchInput, setSearchInput] = useState(filters.search ?? '');
  const debouncedSearch = useDebounce(searchInput, 450);

  useEffect(() => {
    if (debouncedSearch !== filters.search) {
      onFilterChange({ search: debouncedSearch });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const hasActiveFilters = filters.status || filters.source || filters.search || filters.sort !== 'latest';

  return (
    <div className="card p-4 mb-4 animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="input pl-9"
          />
          {searchInput && (
            <button
              onClick={() => {
                setSearchInput('');
                onFilterChange({ search: '' });
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Status filter */}
        <div className="relative">
          <Filter
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none"
          />
          <select
            value={filters.status ?? ''}
            onChange={(e) => onFilterChange({ status: e.target.value as LeadStatus | '' })}
            className="input pl-8 pr-8 min-w-[140px] appearance-none cursor-pointer"
          >
            <option value="">All Status</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Source filter */}
        <select
          value={filters.source ?? ''}
          onChange={(e) => onFilterChange({ source: e.target.value as LeadSource | '' })}
          className="input min-w-[140px] appearance-none cursor-pointer"
        >
          <option value="">All Sources</option>
          {SOURCE_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={filters.sort ?? 'latest'}
          onChange={(e) => onFilterChange({ sort: e.target.value as 'latest' | 'oldest' })}
          className="input min-w-[120px] appearance-none cursor-pointer"
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>

      {/* Action row */}
      <div className="flex items-center justify-between mt-3">
        <div>
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 text-sm text-surface-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              <X size={14} />
              Clear filters
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onExport}
            className="btn-secondary flex items-center gap-1.5 text-sm py-1.5"
          >
            <Download size={15} />
            Export CSV
          </button>
          {(user?.role === 'admin' || user?.role === 'sales') && (
            <button
              onClick={onAddLead}
              className="btn-primary flex items-center gap-1.5 text-sm py-1.5"
            >
              <Plus size={15} />
              Add Lead
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
