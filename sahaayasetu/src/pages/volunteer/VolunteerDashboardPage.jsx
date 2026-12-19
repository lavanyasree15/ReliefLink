import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { ClipboardList, Clock, Truck, CheckCircle2 } from 'lucide-react';
import VolunteerShell from './VolunteerShell';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import OtpAcknowledgementDialog from './OtpAcknowledgementDialog';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function VolunteerDashboardPage() {
  const { currentUser, dispatches, updateDispatchProgress } = useApp();
  const [ackDispatch, setAckDispatch] = useState(null);

  // Volunteers strictly see only tasks assigned to them
  const myTasks = dispatches.filter((d) => d.volunteerId === currentUser?.id);

  const pendingPickups = myTasks.filter(
    (d) => d.status === 'Assigned' || d.status === 'Overdue'
  ).length;
  const inProgressCount = myTasks.filter(
    (d) => d.status === 'Picked Up' || d.status === 'Delivered'
  ).length;
  const completedCount = myTasks.filter((d) => d.status === 'Acknowledged').length;

  const renderTaskAction = (row) => {
    if (!row.acceptedByVolunteer && (row.status === 'Assigned' || row.status === 'Overdue')) {
      return (
        <Button
          size="small"
          variant="contained"
          onClick={() => updateDispatchProgress(row.id, 'ACCEPT')}
        >
          Accept Task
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
        <Button
          size="small"
          variant="contained"
          onClick={() => setAckDispatch(row)}
        >
          Enter OTP Code
        </Button>
      );
    }
    return <span className="text-[12px] text-[#258453] font-medium">Acknowledged</span>;
  };

  const columns = [
    {
      key: 'id',
      label: 'Dispatch ID',
      render: (row) => <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>,
    },
    { key: 'communityArea', label: 'Community Area' },
    { key: 'category', label: 'Resource Category' },
    {
      key: 'quantity',
      label: 'Assigned Quantity',
      align: 'right',
      numeric: true,
      render: (row) => `${formatNumber(row.quantity)} ${row.unit}`,
    },
    { key: 'plannedDate', label: 'Planned Date', numeric: true },
    {
      key: 'status',
      label: 'Current Status',
      render: (row) => <StatusBadge status={row.status} compact />,
    },
    {
      key: 'action',
      label: 'Action',
      render: renderTaskAction,
    },
  ];

  return (
    <VolunteerShell>
      <PageHeader
        title={`Welcome, ${currentUser?.fullName || 'Volunteer'}`}
        subtitle={`Assigned pickup and delivery dispatches for ${currentUser?.serviceArea || 'your designated zone'}.`}
        actions={
          <Button component={Link} to="/volunteer/tasks" variant="outlined">
            View All Assigned Tasks
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Assigned Tasks"
          value={formatNumber(myTasks.length)}
          helper="Total dispatches assigned to you"
          icon={ClipboardList}
        />
        <StatCard
          label="Pending Pickups"
          value={formatNumber(pendingPickups)}
          helper="Awaiting partner depot pickup"
          icon={Clock}
          tone={pendingPickups > 0 ? 'amber' : 'default'}
        />
        <StatCard
          label="In Progress Deliveries"
          value={formatNumber(inProgressCount)}
          helper="Picked up or awaiting OTP"
          icon={Truck}
          tone="blue"
        />
        <StatCard
          label="Completed Deliveries"
          value={formatNumber(completedCount)}
          helper="Verified with recipient code"
          icon={CheckCircle2}
          tone="green"
        />
      </div>

      <div className="space-y-3">
        <h2 className="text-[16px] font-semibold text-[#24312B] m-0">
          My Assigned Dispatches
        </h2>
        <DataTable
          columns={columns}
          rows={myTasks}
          emptyTitle="No dispatches assigned to you yet"
          emptyDescription="When a Field Coordinator assigns a community resource delivery to you, it will appear here."
        />
      </div>

      <OtpAcknowledgementDialog
        dispatch={ackDispatch}
        open={Boolean(ackDispatch)}
        onClose={() => setAckDispatch(null)}
      />
    </VolunteerShell>
  );
}

export default VolunteerDashboardPage;
