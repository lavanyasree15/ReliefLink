import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import PartnerShell from './PartnerShell';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';

export function PartnerProfilePage() {
  const { currentUser } = useApp();
  if (!currentUser) return null;

  return (
    <PartnerShell>
      <PageHeader
        title="Organization Profile"
        subtitle="Verified partner details and submitted compliance documentation."
        actions={
          <Button component={Link} to="/auth/partner/verification-status" variant="outlined">
            Verification Timeline
          </Button>
        }
      />

      <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 max-w-3xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#DCE5DE]">
          <div>
            <h2 className="text-[18px] font-semibold text-[#24312B] m-0">
              {currentUser.organizationName}
            </h2>
            <p className="text-[13px] text-[#52635B] mt-0.5 m-0">
              {currentUser.organizationType} · Partner ID: {currentUser.id}
            </p>
          </div>
          <StatusBadge status={currentUser.verificationStatus} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
          <div>
            <div className="text-[#64748B] text-[12px]">Contact Person</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.contactPerson}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Official Email</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.email}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Phone Number</div>
            <div className="font-medium text-[#24312B] mt-0.5 tabular-nums">{currentUser.phone}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Primary Service Area</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.serviceArea}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Submitted Date</div>
            <div className="font-medium text-[#24312B] mt-0.5 tabular-nums">{currentUser.submissionDate}</div>
          </div>
          <div>
            <div className="text-[#64748B] text-[12px]">Coordinator Review Note</div>
            <div className="font-medium text-[#24312B] mt-0.5">{currentUser.reviewNote}</div>
          </div>
        </div>
      </div>
    </PartnerShell>
  );
}

export default PartnerProfilePage;
