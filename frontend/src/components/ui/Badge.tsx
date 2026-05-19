import { LeadStatus, LeadSource } from '../../types';
import { STATUS_COLORS, SOURCE_COLORS } from '../../utils';

interface StatusBadgeProps {
  status: LeadStatus;
}

interface SourceBadgeProps {
  source: LeadSource;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => (
  <span className={`badge ${STATUS_COLORS[status]}`}>{status}</span>
);

export const SourceBadge = ({ source }: SourceBadgeProps) => (
  <span className={`badge ${SOURCE_COLORS[source]}`}>{source}</span>
);
