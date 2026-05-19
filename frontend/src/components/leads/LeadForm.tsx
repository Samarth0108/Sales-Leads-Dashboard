import { useState } from 'react';
import { Lead, CreateLeadPayload, UpdateLeadPayload, LeadStatus, LeadSource } from '../../types';
import { STATUS_OPTIONS, SOURCE_OPTIONS } from '../../utils';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface LeadFormProps {
  lead?: Lead;
  onSubmit: (data: CreateLeadPayload | UpdateLeadPayload) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  source?: string;
}

export const LeadForm = ({ lead, onSubmit, onCancel, isSubmitting }: LeadFormProps) => {
  const [form, setForm] = useState({
    name: lead?.name ?? '',
    email: lead?.email ?? '',
    status: lead?.status ?? 'New' as LeadStatus,
    source: lead?.source ?? '' as LeadSource | '',
    notes: lead?.notes ?? '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim() || form.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!form.source) {
      newErrors.source = 'Please select a source';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      status: form.status,
      source: form.source as LeadSource,
      notes: form.notes.trim() || undefined,
    });
  };

  const handleChange = (
    field: keyof typeof form,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="John Doe"
            className={`input ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`}
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="john@example.com"
            className={`input ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1">{errors.email}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
            Status
          </label>
          <select
            value={form.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className="input appearance-none cursor-pointer"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Source */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
            Source <span className="text-red-500">*</span>
          </label>
          <select
            value={form.source}
            onChange={(e) => handleChange('source', e.target.value)}
            className={`input appearance-none cursor-pointer ${errors.source ? 'border-red-400 focus:ring-red-400' : ''}`}
          >
            <option value="">Select source</option>
            {SOURCE_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.source && (
            <p className="text-xs text-red-500 mt-1">{errors.source}</p>
          )}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">
          Notes <span className="text-surface-400 text-xs font-normal">(optional)</span>
        </label>
        <textarea
          value={form.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Any additional notes..."
          rows={3}
          maxLength={500}
          className="input resize-none"
        />
        <p className="text-xs text-surface-400 mt-1 text-right">{form.notes.length}/500</p>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary" disabled={isSubmitting}>
          Cancel
        </button>
        <button type="submit" className="btn-primary flex items-center gap-2" disabled={isSubmitting}>
          {isSubmitting && <LoadingSpinner size="sm" />}
          {lead ? 'Update Lead' : 'Create Lead'}
        </button>
      </div>
    </form>
  );
};
