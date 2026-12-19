import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { useTableControls } from '../../hooks/useTableControls';
import { RESOURCE_CATEGORIES, SERVICE_AREAS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { formatNumber, isExpiringSoon } from '../../utils/formatters';

export function CoordinatorOffersPage() {
  const { offers } = useApp();

  const controls = useTableControls(offers, {
    defaultSortKey: 'availableBalance',
    defaultSortDir: 'desc',
    pageSize: 8,
    searchKeys: ['id', 'partnerName', 'category', 'resourceName', 'serviceArea', 'status'],
  });

  const columns = [
    {
      key: 'id',
      label: 'Offer ID',
      sortable: true,
      render: (row) => <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>,
    },
    { key: 'partnerName', label: 'Partner Organization', sortable: true },
    {
      key: 'resourceName',
      label: 'Resource',
      sortable: true,
      render: (row) => (
        <div>
          <div className="font-medium text-[#24312B]">{row.resourceName}</div>
          <div className="text-[12px] text-[#64748B]">{row.category}</div>
        </div>
      ),
    },
    { key: 'serviceArea', label: 'Service Area', sortable: true },
    {
      key: 'totalQuantity',
      label: 'Total',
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
      render: (row) => (
        <span className="font-semibold text-[#24312B]">
          {formatNumber(row.availableBalance)} {row.unit}
        </span>
      ),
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
        row.availableBalance > 0 && row.status === 'Available' ? (
          <Button component={Link} to="/coordinator/allocations" size="small" variant="outlined">
            Allocate
          </Button>
        ) : (
          <span className="text-[12px] text-[#64748B]">—</span>
        ),
    },
  ];

  return (
    <CoordinatorShell>
      <PageHeader
        title="Verified Resource Offers"
        subtitle="Inspect available supply balances contributed by verified partner organizations."
        actions={
          <Button component={Link} to="/coordinator/allocations" variant="contained">
            Open Allocation Workspace
          </Button>
        }
      />
      <DataTable
        columns={columns}
        rows={offers}
        controls={controls}
        searchPlaceholder="Search by Offer ID, partner organization, or resource..."
        filterConfigs={[
          { key: 'category', label: 'Category', options: RESOURCE_CATEGORIES },
          { key: 'serviceArea', label: 'Service Area', options: SERVICE_AREAS },
          {
            key: 'status',
            label: 'Status',
            options: ['Available', 'Allocated', 'Completed', 'Expired', 'Cancelled'],
          },
        ]}
      />
    </CoordinatorShell>
  );
}

export default CoordinatorOffersPage;
