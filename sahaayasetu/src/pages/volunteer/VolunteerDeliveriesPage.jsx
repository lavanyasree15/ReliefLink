import React, { useState } from 'react';
import { Button } from '@mui/material';
import { CheckSquare } from 'lucide-react';
import VolunteerShell from './VolunteerShell';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import OtpAcknowledgementDialog from './OtpAcknowledgementDialog';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function VolunteerDeliveriesPage() {
  const { currentUser, dispatches, updateDispatchProgress } = useApp();
  const [ackDispatch, setAckDispatch] = useState(null);

  const deliveryQueue = dispatches.filter(
    (d) =>
      d.volunteerId === currentUser?.id &&
      (d.status === 'Picked Up' || d.status === 'Delivered' || d.status === 'Acknowledged')
  );

  return (
    <VolunteerShell>
      <PageHeader
        title="Delivery Confirmation"
        subtitle="Update transit progress and record recipient one-time acknowledgement codes."
      />

      {deliveryQueue.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No active or completed deliveries"
          description="Confirm a resource pickup first to advance it to the delivery confirmation stage."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deliveryQueue.map((task) => (
            <div
              key={task.id}
              className="bg-white border border-[#DCE5DE] rounded-[10px] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[13px] font-semibold text-[#245B45] tabular-nums">
                    {task.id}
                  </span>
                  <StatusBadge status={task.status} compact />
                </div>
                <h3 className="text-[16px] font-semibold text-[#24312B] m-0">
                  {task.communityArea}
                </h3>
                <p className="text-[13.5px] text-[#52635B] mt-1 m-0 tabular-nums">
                  {formatNumber(task.quantity)} {task.unit} · {task.category}
                </p>

                <div className="mt-3 pt-3 border-t border-[#DCE5DE] text-[12.5px] text-[#52635B] space-y-1 tabular-nums">
                  <div>Picked Up: {task.pickupTime || 'Pending'}</div>
                  <div>Delivered: {task.deliveryTime || 'In transit'}</div>
                  {task.acknowledgedCode && (
                    <div className="text-[#258453] font-medium">
                      One-Time Code Verified: {task.acknowledgedCode}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                {task.status === 'Picked Up' && (
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => updateDispatchProgress(task.id, 'DELIVER')}
                  >
                    Mark Delivered
                  </Button>
                )}
                {(task.status === 'Picked Up' || task.status === 'Delivered') && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => setAckDispatch(task)}
                  >
                    Record OTP Acknowledgement
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <OtpAcknowledgementDialog
        dispatch={ackDispatch}
        open={Boolean(ackDispatch)}
        onClose={() => setAckDispatch(null)}
      />
    </VolunteerShell>
  );
}

export default VolunteerDeliveriesPage;
