import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { useTableControls } from '../../hooks/useTableControls';
import { RESOURCE_CATEGORIES } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

const STAGES = ['Assigned', 'Picked Up', 'Delivered', 'Acknowledged'];

function DeliveryProgressTrack({ status }) {
  const isOverdue = status === 'Overdue';
  const activeIdx = isOverdue ? 0 : STAGES.indexOf(status);

  return (
    <div className="flex items-center gap-1.5" aria-label={`Delivery stage: ${status}`}>
      {STAGES.map((stage, idx) => {
        const done = idx <= activeIdx;
        return (
          <React.Fragment key={stage}>
            <span
              className={`px-1.5 py-0.5 rounded-[4px] text-[10.5px] font-medium whitespace-nowrap ${
                isOverdue && idx === 0
                  ? 'bg-[#FDECEC] text-[#B83232] border border-[#F5BCBC]'
                  : done
                    ? 'bg-[#EBF5EF] text-[#258453] border border-[#B9DEC8]'
                    : 'bg-[#F1F5F9] text-[#64748B] border border-[#CBD5E1]'
              }`}
            >
              {stage}
            </span>
            {idx < STAGES.length - 1 && (
              <span className="text-[#94A3B8] text-[11px]" aria-hidden="true">
                →
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function DeliveryTrackingPage() {
  const { dispatches, verifyDeliveryByCoordinator } = useApp();
  const [selectedDispatch, setSelectedDispatch] = useState(null);

  const controls = useTableControls(dispatches, {
    defaultSortKey: 'plannedDate',
    defaultSortDir: 'desc',
    pageSize: 8,
    searchKeys: ['id', 'volunteerName', 'needId', 'category', 'communityArea', 'status'],
  });

  const columns = [
    {
      key: 'id',
      label: 'Dispatch ID',
      sortable: true,
      render: (row) => <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>,
    },
    { key: 'volunteerName', label: 'Volunteer Name', sortable: true },
    {
      key: 'needId',
      label: 'Need ID',
      sortable: true,
      render: (row) => (
        <div>
          <div className="font-medium tabular-nums">{row.needId}</div>
          <div className="text-[11.5px] text-[#64748B]">{row.communityArea}</div>
        </div>
      ),
    },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'quantity',
      label: 'Quantity',
      align: 'right',
      numeric: true,
      sortable: true,
      render: (row) => `${formatNumber(row.quantity)} ${row.unit}`,
    },
    {
      key: 'pickupTime',
      label: 'Pickup / Delivery Time',
      numeric: true,
      render: (row) => (
        <div className="text-[12px] tabular-nums">
          <div>Pickup: {row.pickupTime || 'Pending'}</div>
          <div className="text-[#64748B]">Delivery: {row.deliveryTime || 'Pending'}</div>
        </div>
      ),
    },
    {
      key: 'progress',
      label: 'Fulfilment Pipeline',
      render: (row) => <DeliveryProgressTrack status={row.status} />,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} compact />,
    },
    {
      key: 'action',
      label: 'Confirmation',
      render: (row) => (
        <Button size="small" variant="outlined" onClick={() => setSelectedDispatch(row)}>
          {row.coordinatorVerified ? 'Verified' : 'Review'}
        </Button>
      ),
    },
  ];

  return (
    <CoordinatorShell>
      <PageHeader
        title="Delivery Tracking & Verification"
        subtitle="Monitor dispatch progress from pickup to recipient one-time code acknowledgement."
      />

      <DataTable
        columns={columns}
        rows={dispatches}
        controls={controls}
        searchPlaceholder="Search by Dispatch ID, volunteer, Need ID, or area..."
        filterConfigs={[
          { key: 'category', label: 'Category', options: RESOURCE_CATEGORIES },
          {
            key: 'status',
            label: 'Status',
            options: ['Assigned', 'Picked Up', 'Delivered', 'Acknowledged', 'Overdue'],
          },
        ]}
      />

      <Dialog
        open={Boolean(selectedDispatch)}
        onClose={() => setSelectedDispatch(null)}
        maxWidth="sm"
        fullWidth
      >
        {selectedDispatch && (
          <>
            <DialogTitle sx={{ fontWeight: 600, fontSize: '1.05rem', pb: 1 }}>
              Delivery Confirmation Record — {selectedDispatch.id}
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: '#DCE5DE' }}>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <DeliveryProgressTrack status={selectedDispatch.status} />
                  <StatusBadge status={selectedDispatch.status} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-lg bg-[#F7F9F7] border border-[#DCE5DE] text-[13px]">
                  <div>
                    <div className="text-[#64748B]">Volunteer</div>
                    <div className="font-medium text-[#24312B]">{selectedDispatch.volunteerName}</div>
                  </div>
                  <div>
                    <div className="text-[#64748B]">Partner Source</div>
                    <div className="font-medium text-[#24312B]">{selectedDispatch.partnerName}</div>
                  </div>
                  <div>
                    <div className="text-[#64748B]">Community Need</div>
                    <div className="font-medium text-[#24312B] tabular-nums">
                      {selectedDispatch.needId} · {selectedDispatch.communityArea}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#64748B]">Allocated Quantity</div>
                    <div className="font-medium text-[#24312B] tabular-nums">
                      {formatNumber(selectedDispatch.quantity)} {selectedDispatch.unit} ({selectedDispatch.category})
                    </div>
                  </div>
                  <div>
                    <div className="text-[#64748B]">Pickup Timestamp</div>
                    <div className="font-medium text-[#24312B] tabular-nums">
                      {selectedDispatch.pickupTime || 'Not yet picked up'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#64748B]">Delivery Timestamp</div>
                    <div className="font-medium text-[#24312B] tabular-nums">
                      {selectedDispatch.deliveryTime || 'Not yet delivered'}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-[#DCE5DE] bg-white flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[13px] font-semibold text-[#24312B]">
                      Recipient One-Time Code Acknowledgement
                    </div>
                    <div className="text-[12.5px] text-[#52635B] mt-0.5 tabular-nums">
                      {selectedDispatch.acknowledgedCode
                        ? `Verified with code ${selectedDispatch.acknowledgedCode}`
                        : 'Pending volunteer delivery handover and OTP entry'}
                    </div>
                  </div>
                  {selectedDispatch.acknowledgedCode && (
                    <CheckCircle2 size={20} className="text-[#258453] shrink-0" />
                  )}
                </div>
              </div>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
              <Button variant="outlined" onClick={() => setSelectedDispatch(null)}>
                Close
              </Button>
              {selectedDispatch.status === 'Acknowledged' && !selectedDispatch.coordinatorVerified && (
                <Button
                  variant="contained"
                  startIcon={<ShieldCheck size={16} />}
                  onClick={() => {
                    verifyDeliveryByCoordinator(selectedDispatch.id);
                    setSelectedDispatch(null);
                  }}
                >
                  Verify Delivery Fulfilment
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </CoordinatorShell>
  );
}

export default DeliveryTrackingPage;
