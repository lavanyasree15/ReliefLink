import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { Plus } from 'lucide-react';
import PartnerShell from './PartnerShell';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { useTableControls } from '../../hooks/useTableControls';
import { RESOURCE_CATEGORIES } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { formatNumber, isExpiringSoon } from '../../utils/formatters';

export function PartnerOffersPage() {
  const { currentUser, offers, updateOfferStatus } = useApp();
  const myOffers = offers.filter((o) => o.partnerId === currentUser?.id);
  const isVerified = currentUser?.verificationStatus === 'Verified';
  const [confirmOffer, setConfirmOffer] = useState(null);

  const controls = useTableControls(myOffers, {
    defaultSortKey: 'expiryDate',
    defaultSortDir: 'asc',
    pageSize: 8,
    searchKeys: ['id', 'category', 'resourceName', 'serviceArea', 'status'],
  });

  const columns = [
    {
      key: 'id',
      label: 'Offer ID',
      sortable: true,
      render: (row) => <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>,
    },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'resourceName', label: 'Resource Name', sortable: true },
    {
      key: 'totalQuantity',
      label: 'Quantity',
      align: 'right',
      numeric: true,
      sortable: true,
      render: (row) => `${formatNumber(row.totalQuantity)} ${row.unit}`,
    },
    {
      key: 'availableBalance',
      label: 'Available Balance',
      align: 'right',
      numeric: true,
      sortable: true,
      render: (row) => `${formatNumber(row.availableBalance)} ${row.unit}`,
    },
    {
      key: 'expiryDate',
      label: 'Expiry Date',
      numeric: true,
      sortable: true,
      render: (row) => (
        <span className="tabular-nums">
          {row.expiryDate}
          {row.status === 'Available' && isExpiringSoon(row.expiryDate) && (
            <span className="ml-1.5 text-[11px] font-medium text-[#A36F11]">· Expiring</span>
          )}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} compact />,
    },
    {
      key: 'action',
      label: 'Action',
      render: (row) =>
        row.status === 'Available' && row.allocatedQuantity === 0 ? (
          <Button
            size="small"
            color="error"
            variant="text"
            onClick={() => setConfirmOffer(row)}
          >
            Withdraw
          </Button>
        ) : (
          <span className="text-[12px] text-[#64748B]">—</span>
        ),
    },
  ];

  return (
    <PartnerShell>
      <PageHeader
        title="My Resource Offers"
        subtitle="Track active, allocated, completed, and expired resource batches contributed by your organization."
        actions={
          isVerified && (
            <Button
              component={Link}
              to="/partner/offers/new"
              variant="contained"
              startIcon={<Plus size={16} />}
            >
              Add Resource Offer
            </Button>
          )
        }
      />

      <DataTable
        columns={columns}
        rows={myOffers}
        controls={controls}
        searchPlaceholder="Search by Offer ID, resource name, or area..."
        filterConfigs={[
          { key: 'category', label: 'Category', options: RESOURCE_CATEGORIES },
          {
            key: 'status',
            label: 'Status',
            options: ['Pending', 'Available', 'Allocated', 'Completed', 'Expired', 'Cancelled'],
          },
        ]}
        emptyTitle="No resource offers found"
        emptyDescription="Publish an available resource offer once your organization is verified."
      />

      <ConfirmDialog
        open={Boolean(confirmOffer)}
        title="Withdraw Resource Offer?"
        description={`Are you sure you want to mark ${confirmOffer?.id} (${confirmOffer?.resourceName}) as Cancelled? It will no longer be available for allocation.`}
        confirmLabel="Withdraw Offer"
        confirmColor="error"
        onClose={() => setConfirmOffer(null)}
        onConfirm={() => {
          updateOfferStatus(confirmOffer.id, 'Cancelled');
          setConfirmOffer(null);
        }}
      />
    </PartnerShell>
  );
}

export default PartnerOffersPage;
