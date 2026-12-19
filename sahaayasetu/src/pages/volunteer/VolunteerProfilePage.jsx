import React from 'react';
import VolunteerShell from './VolunteerShell';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';

export function VolunteerProfilePage() {
  const { currentUser, dispatches } = useApp();
  if (!currentUser) return null;

  const acknowledgedCount = dispatches.filter(
    (d) => d.volunteerId === currentUser.id && d.status === 'Acknowledged'
  ).length;

  return (
    <VolunteerShell>
      <PageHeader
        title="Volunteer Profile"
        subtitle="Your registered field volunteer credentials and designated service area."
      />

      <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 max-w-2xl space-y-5">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DCE5DE]">
          <div>
            <h2 className="text-[18px] font-semibold text-[#24312B] m-0">
              {currentUser.fullName}
            </h2>
            <p className="text-[13px] text-[#52635B] mt-0.5 m-0 tabular-nums">
              Volunteer ID: {currentUser.id}
            </p>
          </div>
          <StatusBadge status={currentUser.status} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
          <div>
            <div className="text-[#64748B] text-[12px]">Email</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.email}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Phone Number</div>
            <div className="font-medium text-[#24312B] mt-0.5 tabular-nums">{currentUser.phone}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Service Area</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.serviceArea}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Acknowledged Deliveries</div>
            <div className="font-medium text-[#24312B] mt-0.5 tabular-nums">
              {acknowledgedCount} completed
            </div>
          </div>
        </div>
      </div>
    </VolunteerShell>
  );
}

export default VolunteerProfilePage;
