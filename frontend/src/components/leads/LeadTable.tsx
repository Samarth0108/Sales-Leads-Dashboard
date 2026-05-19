import { useState } from 'react';
import { MoreHorizontal, Edit2, Trash2, Eye } from 'lucide-react';
import { Lead } from '../../types';
import { StatusBadge, SourceBadge } from '../ui/Badge';
import { formatDate, getInitials } from '../../utils';
import { useAuthStore } from '../../store/authStore';

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
  onView: (lead: Lead) => void;
  isLoading: boolean;
}

const SkeletonRow = () => (
  <tr className="animate-pulse">
    {Array.from({ length: 6 }).map((_, i) => (
      <td key={i} className="px-4 py-3">
        <div className="h-4 bg-surface-200 dark:bg-surface-700 rounded w-full" />
      </td>
    ))}
  </tr>
);

export const LeadTable = ({ leads, onEdit, onDelete, onView, isLoading }: LeadTableProps) => {
  const { user } = useAuthStore();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-surface-200 dark:border-surface-800">
            <th className="px-4 py-3 text-left font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider text-xs">
              Lead
            </th>
            <th className="px-4 py-3 text-left font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider text-xs hidden sm:table-cell">
              Email
            </th>
            <th className="px-4 py-3 text-left font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider text-xs">
              Status
            </th>
            <th className="px-4 py-3 text-left font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider text-xs hidden md:table-cell">
              Source
            </th>
            <th className="px-4 py-3 text-left font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider text-xs hidden lg:table-cell">
              Created
            </th>
            <th className="px-4 py-3 text-right font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider text-xs">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
          ) : (
            leads.map((lead) => (
              <tr
                key={lead._id}
                className="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors group"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-700 dark:text-brand-300 font-medium text-xs flex-shrink-0">
                      {getInitials(lead.name)}
                    </div>
                    <span className="font-medium text-surface-800 dark:text-surface-200 truncate max-w-[120px]">
                      {lead.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-surface-600 dark:text-surface-400 hidden sm:table-cell">
                  <span className="font-mono text-xs">{lead.email}</span>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <SourceBadge source={lead.source} />
                </td>
                <td className="px-4 py-3 text-surface-500 dark:text-surface-400 text-xs hidden lg:table-cell">
                  {formatDate(lead.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end">
                    <div className="relative">
                      <button
                        onClick={() => setOpenMenuId(openMenuId === lead._id ? null : lead._id)}
                        className="p-1.5 rounded-lg hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-400 hover:text-surface-700 dark:hover:text-surface-300 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal size={16} />
                      </button>

                      {openMenuId === lead._id && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setOpenMenuId(null)}
                          />
                          <div className="absolute right-0 top-full mt-1 w-40 card shadow-lg z-20 py-1 animate-fade-in">
                            <button
                              onClick={() => { onView(lead); setOpenMenuId(null); }}
                              className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                            >
                              <Eye size={14} /> View Details
                            </button>
                            <button
                              onClick={() => { onEdit(lead); setOpenMenuId(null); }}
                              className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                            >
                              <Edit2 size={14} /> Edit
                            </button>
                            {(user?.role === 'admin' || (user?.role === 'sales' && typeof lead.createdBy === 'object' && lead.createdBy?._id === user.id)) && (
                              <button
                                onClick={() => { onDelete(lead); setOpenMenuId(null); }}
                                className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                              >
                                <Trash2 size={14} /> Delete
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
