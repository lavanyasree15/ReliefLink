import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Alert } from '@mui/material';
import {
  ShieldCheck,
  Package,
  CheckCircle2,
  GitBranch,
  Clock,
  Plus,
} from 'lucide-react';
import PartnerShell from './PartnerShell';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import DataTable from '../../components/common/DataTable';
import { useApp } from '../../context/AppContext';
import { formatNumber, isExpiringSoon } from '../../utils/formatters';

export function PartnerDashboardPage() {
  const { currentUser, offers, allocations } = useApp();
  const myOffers = offers.filter((o) => o.partnerId === currentUser?.id);
  const myAllocations = allocations.filter((a) => a.partnerId === currentUser?.id);

  const isVerified = currentUser?.verificationStatus === 'Verified';
  const availableUnits = myOffers.reduce((s, o) => s + (o.availableBalance || 0), 0);
  const allocatedUnits = myOffers.reduce((s, o) => s + (o.allocatedQuantity || 0), 0);
  const expiringOffersCount = myOffers.filter(
    (o) => o.status === 'Available' && isExpiringSoon(o.expiryDate, 7)
  ).length;

  const columns = [
    {
      key: 'id',
      label: 'Offer ID',
      render: (row) => <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>,
    },
    { key: 'category', label: 'Resource Category' },
    {
      key: 'totalQuantity',
      label: 'Quantity',
      align: 'right',
      numeric: true,
      render: (row) => `${formatNumber(row.totalQuantity)} ${row.unit}`,
    },
    {
      key: 'availableBalance',
      label: 'Available Balance',
      align: 'right',
      numeric: true,
      render: (row) => `${formatNumber(row.availableBalance)} ${row.unit}`,
    },
    {
      key: 'expiryDate',
      label: 'Expiry Date',
      numeric: true,
      render: (row) => (
        <span className="tabular-nums">
          {row.expiryDate}
          {row.status === 'Available' && isExpiringSoon(row.expiryDate) && (
            <span className="ml-2 text-[11px] font-medium text-[#A36F11]">(Expiring Soon)</span>
          )}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} compact />,
    },
    {
      key: 'action',
      label: 'Action',
      render: () => (
        <Button component={Link} to="/partner/offers" size="small" variant="text">
          Manage
        </Button>
      ),
    },
  ];

  return (
    <PartnerShell>
      <PageHeader
        title={`Welcome, ${currentUser?.organizationName || 'Partner Organization'}`}
        subtitle="Manage your verified resource offers, track available balances, and review coordinator allocations."
        actions={
          isVerified ? (
            <Button
              component={Link}
              to="/partner/offers/new"
              variant="contained"
              startIcon={<Plus size={16} />}
            >
              Add Resource Offer
            </Button>
          ) : (
            <Button
              component={Link}
              to="/auth/partner/verification-status"
              variant="outlined"
            >
              View Verification Status
            </Button>
          )
        }
      />

      {!isVerified && (
        <Alert
          severity={currentUser?.verificationStatus === 'Rejected' ? 'error' : 'warning'}
          sx={{ mb: 3 }}
        >
          Verification Status: <strong>{currentUser?.verificationStatus}</strong>. Only verified
          partner organizations can publish new resource offers.{' '}
          <Link to="/auth/partner/verification-status" className="underline font-medium">
            Review verification status
          </Link>
        </Alert>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <StatCard
          label="Verification Status"
          value={currentUser?.verificationStatus || 'Pending'}
          helper={`Partner ID: ${currentUser?.id || '-'}`}
          icon={ShieldCheck}
          tone={isVerified ? 'green' : 'amber'}
        />
        <StatCard
          label="Total Resource Offers"
          value={formatNumber(myOffers.length)}
          helper="All submitted batches"
          icon={Package}
        />
        <StatCard
          label="Available Resources"
          value={formatNumber(availableUnits)}
          helper="Units ready for allocation"
          icon={CheckCircle2}
          tone="blue"
        />
        <StatCard
          label="Allocated Resources"
          value={formatNumber(allocatedUnits)}
          helper={`${myAllocations.length} allocation record(s)`}
          icon={GitBranch}
          tone="green"
        />
        <StatCard
          label="Expiring Offers"
          value={formatNumber(expiringOffersCount)}
          helper="Expiring within 7 days"
          icon={Clock}
          tone={expiringOffersCount > 0 ? 'amber' : 'default'}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-[#24312B] m-0">
            Recent Resource Offers
          </h2>
          <Link
            to="/partner/offers"
            className="text-[13px] font-medium text-[#245B45] no-underline hover:underline"
          >
            View All Offers
          </Link>
        </div>
        <DataTable
          columns={columns}
          rows={myOffers.slice(0, 6)}
          emptyTitle="No resource offers published yet"
          emptyDescription="Verified partner organizations can publish available resources for community allocation."
          toolbarActions={null}
        />
      </div>
    </PartnerShell>
  );
}

export default PartnerDashboardPage;
