import React, { useState } from 'react';
import { Button } from '@mui/material';
import VolunteerShell from './VolunteerShell';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import OtpAcknowledgementDialog from './OtpAcknowledgementDialog';
import { useTableControls } from '../../hooks/useTableControls';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function VolunteerTasksPage() {
  const { currentUser, dispatches, updateDispatchProgress } = useApp();
  const [ackDispatch, setAckDispatch] = useState(null);

  const myTasks = dispatches.filter((d) => d.volunteerId === currentUser?.id);

  const controls = useTableControls(myTasks, {
    defaultSortKey: 'plannedDate',
    defaultSortDir: 'desc',
    pageSize: 8,
    searchKeys: ['id', 'communityArea', 'category', 'partnerName', 'status'],
  });

  const columns = [
    {
      key: 'id',
      label: 'Dispatch ID',
      sortable: true,
      render: (row) => <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>,
    },
    { key: 'partnerName', label: 'Pickup Partner', sortable: true },
    { key: 'communityArea', label: 'Community Area', sortable: true },
    { key: 'category', label: 'Resource Category', sortable: true },
    {
      key: 'quantity',
      label: 'Assigned Quantity',
      align: 'right',
      numeric: true,
      sortable: true,
      render: (row) => `${formatNumber(row.quantity)} ${row.unit}`,
    },
    { key: 'plannedDate', label: 'Planned Date', numeric: true, sortable: true },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} compact />,
    },
    {
      key: 'action',
      label: 'Action',
      render: (row) => {
        if (!row.acceptedByVolunteer && (row.status === 'Assigned' || row.status === 'Overdue')) {
          return (
            <Button
              size="small"
              variant="contained"
              onClick={() => updateDispatchProgress(row.id, 'ACCEPT')}
            >
              Accept
            </Button>
          );
        }
        if (row.acceptedByVolunteer && (row.status === 'Assigned' || row.status === 'Overdue')) {
          return (
            <Button
              size="small"
              variant="contained"
              onClick={() => updateDispatchProgress(row.id, 'PICKUP')}
            >
              Confirm Pickup
            </Button>
          );
        }
        if (row.status === 'Picked Up') {
          return (
            <Button
              size="small"
              variant="outlined"
              onClick={() => updateDispatchProgress(row.id, 'DELIVER')}
            >
              Mark Delivered
            </Button>
          );
        }
        if (row.status === 'Delivered') {
          return (
            <Button size="small" variant="contained" onClick={() => setAckDispatch(row)}>
              Enter OTP
            </Button>
          );
        }
        return <span className="text-[12px] text-[#258453] font-medium">Completed</span>;
      },
    },
  ];

  return (
    <VolunteerShell>
      <PageHeader
        title="My Assigned Tasks"
        subtitle="Only dispatches explicitly assigned to your volunteer profile appear in this queue."
      />
      <DataTable
        columns={columns}
        rows={myTasks}
        controls={controls}
        searchPlaceholder="Search by Dispatch ID, area, partner, or category..."
        filterConfigs={[
          {
            key: 'status',
            label: 'Status',
            options: ['Assigned', 'Overdue', 'Picked Up', 'Delivered', 'Acknowledged'],
          },
        ]}
        emptyTitle="No assigned tasks found"
        emptyDescription="You currently have no matching dispatch tasks."
      />
      <OtpAcknowledgementDialog
        dispatch={ackDispatch}
        open={Boolean(ackDispatch)}
        onClose={() => setAckDispatch(null)}
      />
    </VolunteerShell>
  );
}

export default VolunteerTasksPage;
