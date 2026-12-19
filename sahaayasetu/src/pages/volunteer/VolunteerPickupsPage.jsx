import React from 'react';
import { Button } from '@mui/material';
import { Truck } from 'lucide-react';
import VolunteerShell from './VolunteerShell';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function VolunteerPickupsPage() {
  const { currentUser, dispatches, updateDispatchProgress } = useApp();
  const pickupQueue = dispatches.filter(
    (d) =>
      d.volunteerId === currentUser?.id &&
      (d.status === 'Assigned' || d.status === 'Overdue')
  );

  return (
    <VolunteerShell>
      <PageHeader
        title="Pickup Updates"
        subtitle="Accept pending assignments and record pickup confirmation at partner depots."
      />

      {pickupQueue.length === 0 ? (
        <EmptyState
          icon={Truck}
          title="All assigned pickups are completed"
          description="There are no pending resource pickups in your queue right now."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pickupQueue.map((task) => (
            <div
              key={task.id}
              className="bg-white border border-[#DCE5DE] rounded-[10px] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[13px] font-semibold text-[#245B45] tabular-nums">
                    {task.id} · Need {task.needId}
                  </span>
                  <StatusBadge status={task.status} compact />
                </div>
                <h3 className="text-[16px] font-semibold text-[#24312B] m-0">
                  {task.category} ({formatNumber(task.quantity)} {task.unit})
                </h3>
                <div className="mt-2.5 text-[13px] text-[#52635B] space-y-1">
                  <div>
                    Pickup From: <span className="font-medium text-[#24312B]">{task.partnerName}</span>
                  </div>
                  <div>
                    Destination Area:{' '}
                    <span className="font-medium text-[#24312B]">{task.communityArea}</span>
                  </div>
                  <div className="tabular-nums">Planned Date: {task.plannedDate}</div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DCE5DE] flex items-center justify-end gap-2.5">
                {!task.acceptedByVolunteer && (
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => updateDispatchProgress(task.id, 'ACCEPT')}
                  >
                    Accept Assignment
                  </Button>
                )}
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => updateDispatchProgress(task.id, 'PICKUP')}
                >
                  Confirm Pickup
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </VolunteerShell>
  );
}

export default VolunteerPickupsPage;
