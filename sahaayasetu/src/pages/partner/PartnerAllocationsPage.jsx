import React from 'react';
import PartnerShell from './PartnerShell';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { useTableControls } from '../../hooks/useTableControls';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function PartnerAllocationsPage() {
  const { currentUser, allocations } = useApp();
  const myAllocations = allocations.filter((a) => a.partnerId === currentUser?.id);

  const controls = useTableControls(myAllocations, {
    defaultSortKey: 'allocatedAt',
    defaultSortDir: 'desc',
    pageSize: 8,
    searchKeys: ['id', 'needId', 'offerId', 'category', 'status'],
  });

  const columns = [
    {
      key: 'id',
      label: 'Allocation ID',
      sortable: true,
      render: (row) => <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>,
    },
    {
      key: 'needId',
      label: 'Community Need ID',
      sortable: true,
      render: (row) => <span className="tabular-nums font-medium">{row.needId}</span>,
    },
    {
      key: 'offerId',
      label: 'Source Offer ID',
      sortable: true,
      render: (row) => <span className="tabular-nums">{row.offerId}</span>,
    },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'allocatedQuantity',
      label: 'Allocated Quantity',
      align: 'right',
      numeric: true,
      sortable: true,
      render: (row) => `${formatNumber(row.allocatedQuantity)} ${row.unit}`,
    },
    {
      key: 'allocatedAt',
      label: 'Allocated Timestamp',
      numeric: true,
      sortable: true,
    },
    {
      key: 'status',
      label: 'Delivery Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} compact />,
    },
  ];

  return (
    <PartnerShell>
      <PageHeader
        title="Allocation History"
        subtitle="Track how your organization's resource offers have been allocated to verified community needs."
      />
      <DataTable
        columns={columns}
        rows={myAllocations}
        controls={controls}
        searchPlaceholder="Search by Allocation ID, Need ID, or Offer ID..."
        filterConfigs={[
          {
            key: 'status',
            label: 'Status',
            options: ['Assigned', 'Picked Up', 'Delivered', 'Acknowledged', 'Overdue'],
          },
        ]}
        emptyTitle="No allocations recorded yet"
        emptyDescription="When a Field Coordinator allocates your resource offers to a community need, records will appear here."
      />
    </PartnerShell>
  );
}

export default PartnerAllocationsPage;
