import React, { useState } from 'react';
import { Button } from '@mui/material';
import { Eye, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import DocumentPreviewDialog from '../../components/modals/DocumentPreviewDialog';
import { useTableControls } from '../../hooks/useTableControls';
import { SERVICE_AREAS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export function PartnerVerificationPage() {
  const { partners, updatePartnerVerification } = useApp();
  const [previewPartner, setPreviewPartner] = useState(null);
  const [actionDialog, setActionDialog] = useState({
    open: false,
    partner: null,
    targetStatus: null,
  });

  const controls = useTableControls(partners, {
    defaultSortKey: 'submissionDate',
    defaultSortDir: 'desc',
    pageSize: 8,
    searchKeys: ['id', 'organizationName', 'organizationType', 'contactPerson', 'serviceArea', 'verificationStatus'],
  });

  const openConfirm = (partner, targetStatus) => {
    setActionDialog({ open: true, partner, targetStatus });
  };

  const columns = [
    {
      key: 'id',
      label: 'Partner ID',
      sortable: true,
      render: (row) => <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>,
    },
    {
      key: 'organizationName',
      label: 'Organization Name',
      sortable: true,
      render: (row) => (
        <div>
          <div className="font-medium text-[#24312B]">{row.organizationName}</div>
          <div className="text-[12px] text-[#64748B]">{row.organizationType}</div>
        </div>
      ),
    },
    { key: 'contactPerson', label: 'Contact Person', sortable: true },
    { key: 'serviceArea', label: 'Service Area', sortable: true },
    {
      key: 'documents',
      label: 'Submitted Documents',
      render: (row) => (
        <Button
          size="small"
          variant="text"
          startIcon={<Eye size={14} />}
          onClick={() => setPreviewPartner(row)}
          sx={{ px: 1 }}
        >
          View ({row.documents?.length || 0})
        </Button>
      ),
    },
    { key: 'submissionDate', label: 'Submission Date', numeric: true, sortable: true },
    {
      key: 'verificationStatus',
      label: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.verificationStatus} compact />,
    },
    {
      key: 'actions',
      label: 'Verification Actions',
      render: (row) => (
        <div className="flex flex-wrap items-center gap-1.5">
          {row.verificationStatus !== 'Verified' && (
            <Button
              size="small"
              variant="contained"
              color="primary"
              startIcon={<CheckCircle2 size={13} />}
              onClick={() => openConfirm(row, 'Verified')}
              sx={{ py: 0.4, px: 1.2, fontSize: '0.75rem' }}
            >
              Approve
            </Button>
          )}
          {row.verificationStatus !== 'Rejected' && (
            <Button
              size="small"
              variant="outlined"
              color="error"
              startIcon={<XCircle size={13} />}
              onClick={() => openConfirm(row, 'Rejected')}
              sx={{ py: 0.4, px: 1.2, fontSize: '0.75rem' }}
            >
              Reject
            </Button>
          )}
          {row.verificationStatus !== 'Verified' && (
            <Button
              size="small"
              variant="outlined"
              color="warning"
              startIcon={<RotateCcw size={13} />}
              onClick={() => openConfirm(row, 'Resubmission Requested')}
              sx={{ py: 0.4, px: 1.2, fontSize: '0.75rem' }}
            >
              Resubmit
            </Button>
          )}
        </div>
      ),
    },
  ];

  const isApprove = actionDialog.targetStatus === 'Verified';
  const isReject = actionDialog.targetStatus === 'Rejected';

  return (
    <CoordinatorShell>
      <PageHeader
        title="Partner Organization Verification"
        subtitle="Review submitted organization registration documents. Only verified partners can publish resource offers."
      />

      <DataTable
        columns={columns}
        rows={partners}
        controls={controls}
        searchPlaceholder="Search by Partner ID, organization, contact, or area..."
        filterConfigs={[
          {
            key: 'verificationStatus',
            label: 'Status',
            options: ['Pending', 'Under Review', 'Verified', 'Rejected', 'Resubmission Requested'],
          },
          { key: 'serviceArea', label: 'Service Area', options: SERVICE_AREAS },
        ]}
      />

      <DocumentPreviewDialog
        open={Boolean(previewPartner)}
        partner={previewPartner}
        onClose={() => setPreviewPartner(null)}
      />

      <ConfirmDialog
        open={actionDialog.open}
        title={
          isApprove
            ? `Approve ${actionDialog.partner?.organizationName}?`
            : isReject
              ? `Reject ${actionDialog.partner?.organizationName}?`
              : `Request Document Resubmission?`
        }
        description={
          isApprove
            ? 'Approving this partner enables them to publish resource offers into active community coordination pools.'
            : isReject
              ? 'Rejecting this organization blocks resource offer publishing. Please provide a clear reason for the audit record.'
              : 'Specify which document or registration seal needs to be resubmitted by the organization.'
        }
        confirmLabel={
          isApprove ? 'Approve Organization' : isReject ? 'Confirm Rejection' : 'Request Resubmission'
        }
        confirmColor={isApprove ? 'primary' : isReject ? 'error' : 'warning'}
        requireNote={!isApprove}
        noteLabel={isReject ? 'Rejection Reason' : 'Resubmission Instructions'}
        onClose={() => setActionDialog({ open: false, partner: null, targetStatus: null })}
        onConfirm={(note) => {
          updatePartnerVerification(actionDialog.partner.id, actionDialog.targetStatus, note);
          setActionDialog({ open: false, partner: null, targetStatus: null });
        }}
      />
    </CoordinatorShell>
  );
}

export default PartnerVerificationPage;
