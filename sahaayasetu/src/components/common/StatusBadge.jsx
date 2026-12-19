import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Truck,
  Ban,
  ShieldCheck,
} from 'lucide-react';

const STATUS_MAP = {
  // Green (#258453): Verified, Approved, Completed, Fulfilled, Acknowledged, Active
  Verified: { color: '#258453', bg: '#EBF5EF', border: '#B9DEC8', Icon: ShieldCheck },
  Approved: { color: '#258453', bg: '#EBF5EF', border: '#B9DEC8', Icon: CheckCircle2 },
  Completed: { color: '#258453', bg: '#EBF5EF', border: '#B9DEC8', Icon: CheckCircle2 },
  Fulfilled: { color: '#258453', bg: '#EBF5EF', border: '#B9DEC8', Icon: CheckCircle2 },
  Acknowledged: { color: '#258453', bg: '#EBF5EF', border: '#B9DEC8', Icon: CheckCircle2 },
  'Not a Duplicate': { color: '#258453', bg: '#EBF5EF', border: '#B9DEC8', Icon: CheckCircle2 },

  // Amber (#D99A27): Pending, Under Review, Partial Fulfilment, Attention, Resubmission Requested
  Pending: { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: Clock },
  'Under Review': { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: Clock },
  'Pending Review': { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: Clock },
  'Pending Duplicate Review': { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: AlertTriangle },
  'Partial Fulfilment': { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: Clock },
  'Needs Further Review': { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: AlertTriangle },
  'Resubmission Requested': { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: AlertTriangle },
  'Expiring Soon': { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: AlertTriangle },
  Medium: { color: '#A36F11', bg: '#FDF6E7', border: '#F2DBA5', Icon: Clock },

  // Red (#D94848): Rejected, Failed, Overdue, Critical, High
  Rejected: { color: '#B83232', bg: '#FDECEC', border: '#F5BCBC', Icon: XCircle },
  Failed: { color: '#B83232', bg: '#FDECEC', border: '#F5BCBC', Icon: XCircle },
  Overdue: { color: '#B83232', bg: '#FDECEC', border: '#F5BCBC', Icon: AlertTriangle },
  Critical: { color: '#B83232', bg: '#FDECEC', border: '#F5BCBC', Icon: AlertTriangle },
  High: { color: '#B83232', bg: '#FDECEC', border: '#F5BCBC', Icon: AlertTriangle },

  // Blue (#3979B8): In Progress, Assigned, Active Allocation, Available, Open, Picked Up, Delivered
  'In Progress': { color: '#2B6299', bg: '#EDF4FB', border: '#BBD6F0', Icon: Truck },
  Assigned: { color: '#2B6299', bg: '#EDF4FB', border: '#BBD6F0', Icon: Truck },
  Allocated: { color: '#2B6299', bg: '#EDF4FB', border: '#BBD6F0', Icon: CheckCircle2 },
  'Picked Up': { color: '#2B6299', bg: '#EDF4FB', border: '#BBD6F0', Icon: Truck },
  Delivered: { color: '#2B6299', bg: '#EDF4FB', border: '#BBD6F0', Icon: CheckCircle2 },
  Available: { color: '#2B6299', bg: '#EDF4FB', border: '#BBD6F0', Icon: CheckCircle2 },
  Open: { color: '#2B6299', bg: '#EDF4FB', border: '#BBD6F0', Icon: Clock },
  Submitted: { color: '#2B6299', bg: '#EDF4FB', border: '#BBD6F0', Icon: Clock },

  // Grey (#64748B): Inactive, Cancelled, Expired, Confirmed Duplicate, Low
  Inactive: { color: '#475569', bg: '#F1F5F9', border: '#CBD5E1', Icon: Ban },
  Cancelled: { color: '#475569', bg: '#F1F5F9', border: '#CBD5E1', Icon: Ban },
  Expired: { color: '#475569', bg: '#F1F5F9', border: '#CBD5E1', Icon: Ban },
  'Confirmed Duplicate': { color: '#475569', bg: '#F1F5F9', border: '#CBD5E1', Icon: Ban },
  Low: { color: '#475569', bg: '#F1F5F9', border: '#CBD5E1', Icon: Clock },
};

export function StatusBadge({ status, compact = false }) {
  const cfg = STATUS_MAP[status] || {
    color: '#475569',
    bg: '#F1F5F9',
    border: '#CBD5E1',
    Icon: Clock,
  };
  const { color, bg, border, Icon } = cfg;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] border font-medium whitespace-nowrap shrink-0 ${
        compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2 py-0.5 text-xs'
      }`}
      style={{
        color,
        backgroundColor: bg,
        borderColor: border,
      }}
    >
      <Icon size={compact ? 11 : 12} strokeWidth={2.2} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export default StatusBadge;
