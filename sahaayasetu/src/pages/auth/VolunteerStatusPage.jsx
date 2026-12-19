import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Alert } from '@mui/material';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import StatusBadge from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';

export function VolunteerStatusPage() {
  const { auth, currentUser } = useApp();
  const volunteer = auth.role === 'Volunteer' ? currentUser : null;

  return (
    <PublicLayout>
      <div className="max-w-[600px] mx-auto px-4 py-12">
        <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DCE5DE]">
            <div>
              <h1 className="text-[20px] font-semibold text-[#24312B] m-0">
                Volunteer Registration Status
              </h1>
              <p className="text-[13px] text-[#52635B] mt-1 m-0">
                {volunteer
                  ? `${volunteer.fullName} · Volunteer ID: ${volunteer.id}`
                  : 'Application verification overview'}
              </p>
            </div>
            <StatusBadge status={volunteer?.status || 'Verified'} />
          </div>

          <Alert severity="success" icon={<CheckCircle2 size={20} />} sx={{ mt: 3 }}>
            Your volunteer profile is active. You can now receive and acknowledge pickup and
            delivery assignments in {volunteer?.serviceArea || 'your area'}.
          </Alert>

          {volunteer && (
            <div className="mt-5 p-4 rounded-lg border border-[#DCE5DE] bg-[#F7F9F7] grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
              <div>
                <div className="text-[#64748B]">Service Area</div>
                <div className="font-medium text-[#24312B]">{volunteer.serviceArea}</div>
              </div>
              <div>
                <div className="text-[#64748B]">Registered Date</div>
                <div className="font-medium text-[#24312B] tabular-nums">{volunteer.joinedDate}</div>
              </div>
              <div>
                <div className="text-[#64748B]">Official Email</div>
                <div className="font-medium text-[#24312B]">{volunteer.email}</div>
              </div>
              <div>
                <div className="text-[#64748B]">Phone Number</div>
                <div className="font-medium text-[#24312B] tabular-nums">{volunteer.phone}</div>
              </div>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-[#DCE5DE] flex items-center justify-between gap-3">
            <Button component={Link} to="/" variant="outlined">
              Return Home
            </Button>
            <Button
              component={Link}
              to="/volunteer/dashboard"
              variant="contained"
              endIcon={<ArrowRight size={16} />}
            >
              Open Volunteer Dashboard
            </Button>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

export default VolunteerStatusPage;
