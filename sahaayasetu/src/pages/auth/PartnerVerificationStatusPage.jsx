import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Alert } from '@mui/material';
import { CheckCircle2, Clock, FileCheck, XCircle, ArrowRight } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import StatusBadge from '../../components/common/StatusBadge';
import { useApp } from '../../context/AppContext';

export function PartnerVerificationStatusPage() {
  const { auth, currentUser } = useApp();

  const partner = auth.role === 'Partner' ? currentUser : null;
  const status = partner?.verificationStatus || 'Pending';

  const stages = [
    {
      key: 'Submitted',
      label: 'Application Submitted',
      desc: 'Organization profile and registration certificate received.',
      completed: true,
    },
    {
      key: 'Under Review',
      label: 'Under Review',
      desc: 'Field Coordinator reviewing submitted legal and compliance documents.',
      completed: status === 'Under Review' || status === 'Verified' || status === 'Rejected',
      active: status === 'Pending' || status === 'Under Review',
    },
    {
      key: 'Verified',
      label: 'Verified',
      desc: 'Organization approved to publish resource offers and receive allocations.',
      completed: status === 'Verified',
    },
    {
      key: 'Rejected',
      label: 'Rejected',
      desc: 'Application declined or requires document resubmission.',
      completed: status === 'Rejected',
      isError: status === 'Rejected',
    },
  ];

  return (
    <PublicLayout>
      <div className="max-w-[740px] mx-auto px-4 py-12">
        <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-[#DCE5DE]">
            <div>
              <h1 className="text-[21px] font-semibold text-[#24312B] m-0">
                Partner Verification Status
              </h1>
              <p className="text-[13.5px] text-[#52635B] mt-1 m-0">
                {partner
                  ? `${partner.organizationName} · Partner ID: ${partner.id}`
                  : 'Track your organization registration and document approval progress'}
              </p>
            </div>
            <StatusBadge status={status} />
          </div>

          {status !== 'Verified' && (
            <Alert severity={status === 'Rejected' ? 'error' : 'warning'} sx={{ mt: 3 }}>
              {status === 'Rejected'
                ? 'This registration was rejected. Only verified partners can publish resource offers.'
                : 'Your organization is currently awaiting verification approval. Only verified partners can publish resource offers.'}
            </Alert>
          )}

          {status === 'Verified' && (
            <Alert severity="success" sx={{ mt: 3 }}>
              Your organization is verified and authorized to publish resource offers in SahaayaSetu.
            </Alert>
          )}

          <div className="mt-6 space-y-3">
            {stages.map((stage) => {
              const Icon = stage.isError
                ? XCircle
                : stage.completed
                  ? CheckCircle2
                  : stage.active
                    ? Clock
                    : FileCheck;

              return (
                <div
                  key={stage.key}
                  className={`p-4 rounded-lg border flex items-start gap-3.5 ${
                    stage.isError
                      ? 'border-[#F5BCBC] bg-[#FDECEC]/60'
                      : stage.completed
                        ? 'border-[#B9DEC8] bg-[#EBF5EF]/50'
                        : 'border-[#DCE5DE] bg-[#F7F9F7]'
                  }`}
                >
                  <Icon
                    size={19}
                    className={
                      stage.isError
                        ? 'text-[#D94848] shrink-0 mt-0.5'
                        : stage.completed
                          ? 'text-[#258453] shrink-0 mt-0.5'
                          : 'text-[#64748B] shrink-0 mt-0.5'
                    }
                  />
                  <div>
                    <div className="text-[14px] font-semibold text-[#24312B]">
                      {stage.label}
                    </div>
                    <div className="text-[13px] text-[#52635B] mt-0.5">{stage.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {partner && (
            <div className="mt-6 p-4 rounded-lg border border-[#DCE5DE] bg-[#F7F9F7] text-[13px] space-y-1.5">
              <div className="font-semibold text-[#24312B]">Review Summary</div>
              <div className="text-[#52635B]">
                Submitted Date: <span className="text-[#24312B] tabular-nums">{partner.submissionDate}</span>
              </div>
              <div className="text-[#52635B]">
                Coordinator Note: <span className="text-[#24312B]">{partner.reviewNote}</span>
              </div>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-[#DCE5DE] flex flex-wrap items-center justify-between gap-3">
            <Button component={Link} to="/" variant="outlined">
              Return Home
            </Button>
            {partner ? (
              <Button
                component={Link}
                to="/partner/dashboard"
                variant="contained"
                endIcon={<ArrowRight size={16} />}
              >
                Open Partner Dashboard
              </Button>
            ) : (
              <Button component={Link} to="/auth/partner/login" variant="contained">
                Partner Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

export default PartnerVerificationStatusPage;
