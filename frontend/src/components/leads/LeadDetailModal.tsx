import { Lead } from '../../types';
import { Modal } from '../ui/Modal';
import { StatusBadge, SourceBadge } from '../ui/Badge';
import { formatDate, getInitials } from '../../utils';
import { Mail, Calendar, User, FileText } from 'lucide-react';

interface LeadDetailModalProps {
  lead: Lead | null;
  onClose: () => void;
  onEdit: (lead: Lead) => void;
}

export const LeadDetailModal = ({ lead, onClose, onEdit }: LeadDetailModalProps) => {
  if (!lead) return null;

  const createdByName =
    typeof lead.createdBy === 'object' ? lead.createdBy.name : 'Unknown';

  return (
    <Modal isOpen={!!lead} onClose={onClose} title="Lead Details" maxWidth="max-w-md">
      <div className="space-y-5">
        {/* Avatar + name */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-700 dark:text-brand-300 font-bold text-xl flex-shrink-0">
            {getInitials(lead.name)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
              {lead.name}
            </h3>
            <p className="text-sm text-surface-500 dark:text-surface-400 font-mono">
              {lead.email}
            </p>
          </div>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <StatusBadge status={lead.status} />
          <SourceBadge source={lead.source} />
        </div>

        <hr className="border-surface-200 dark:border-surface-800" />

        {/* Details */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Mail size={15} className="text-surface-400 mt-0.5" />
            <div>
              <p className="text-xs text-surface-400 uppercase tracking-wider">Email</p>
              <p className="text-sm text-surface-700 dark:text-surface-300">{lead.email}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <User size={15} className="text-surface-400 mt-0.5" />
            <div>
              <p className="text-xs text-surface-400 uppercase tracking-wider">Added by</p>
              <p className="text-sm text-surface-700 dark:text-surface-300">{createdByName}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar size={15} className="text-surface-400 mt-0.5" />
            <div>
              <p className="text-xs text-surface-400 uppercase tracking-wider">Created</p>
              <p className="text-sm text-surface-700 dark:text-surface-300">
                {formatDate(lead.createdAt)}
              </p>
            </div>
          </div>

          {lead.notes && (
            <div className="flex items-start gap-3">
              <FileText size={15} className="text-surface-400 mt-0.5" />
              <div>
                <p className="text-xs text-surface-400 uppercase tracking-wider">Notes</p>
                <p className="text-sm text-surface-700 dark:text-surface-300 whitespace-pre-wrap">
                  {lead.notes}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="btn-secondary flex-1">
            Close
          </button>
          <button onClick={() => { onClose(); onEdit(lead); }} className="btn-primary flex-1">
            Edit Lead
          </button>
        </div>
      </div>
    </Modal>
  );
};
