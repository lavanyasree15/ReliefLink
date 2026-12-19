import React from 'react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';

export function CoordinatorProfilePage() {
  const { currentUser } = useApp();
  if (!currentUser) return null;

  return (
    <CoordinatorShell>
      <PageHeader
        title="Coordinator Profile"
        subtitle="Activated Field Coordinator credentials and operational jurisdiction."
      />

      <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 max-w-2xl space-y-5">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DCE5DE]">
          <div>
            <h2 className="text-[18px] font-semibold text-[#24312B] m-0">
              {currentUser.fullName}
            </h2>
            <p className="text-[13px] text-[#52635B] mt-0.5 m-0 tabular-nums">
              Coordinator ID: {currentUser.id}
            </p>
          </div>
          <StatusBadge status="Verified" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
          <div>
            <div className="text-[#64748B] text-[12px]">Official Email</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.email}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Phone Number</div>
            <div className="font-medium text-[#24312B] mt-0.5 tabular-nums">{currentUser.phone}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Organization Affiliation</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.affiliation}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Primary Service Area</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.serviceArea}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Account Activated On</div>
            <div className="font-medium text-[#24312B] mt-0.5 tabular-nums">{currentUser.activatedAt}</div>
          </div>
        </div>
      </div>
    </CoordinatorShell>
  );
}

export default CoordinatorProfilePage;
