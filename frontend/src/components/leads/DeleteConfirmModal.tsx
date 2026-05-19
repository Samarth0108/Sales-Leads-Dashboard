import { Lead } from '../../types';
import { Modal } from '../ui/Modal';
import { AlertTriangle } from 'lucide-react';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface DeleteConfirmModalProps {
  lead: Lead | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isLoading: boolean;
}

export const DeleteConfirmModal = ({
  lead,
  onClose,
  onConfirm,
  isLoading,
}: DeleteConfirmModalProps) => (
  <Modal isOpen={!!lead} onClose={onClose} title="Delete Lead" maxWidth="max-w-sm">
    <div className="space-y-4">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
          <AlertTriangle size={20} className="text-red-600 dark:text-red-400" />
        </div>
        <div>
          <p className="text-sm text-surface-600 dark:text-surface-400">
            Are you sure you want to delete{' '}
            <span className="font-semibold text-surface-800 dark:text-surface-200">
              {lead?.name}
            </span>
            ? This action cannot be undone.
          </p>
        </div>
      </div>

      <div className="flex gap-3 pt-1">
        <button onClick={onClose} className="btn-secondary flex-1" disabled={isLoading}>
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="btn-danger flex-1 flex items-center justify-center gap-2"
          disabled={isLoading}
        >
          {isLoading && <LoadingSpinner size="sm" />}
          Delete
        </button>
      </div>
    </div>
  </Modal>
);
