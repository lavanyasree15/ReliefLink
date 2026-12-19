import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import { FileText, ShieldCheck, Calendar, Hash } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export function DocumentPreviewDialog({ open, partner, onClose }) {
  if (!partner) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 1, fontSize: '1.05rem', fontWeight: 600 }}>
        Verification Document Review — {partner.organizationName}
      </DialogTitle>
      <DialogContent dividers sx={{ borderColor: '#DCE5DE' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#DCE5DE]">
          <div className="text-[13px] text-[#52635B] tabular-nums">
            Partner ID: <span className="font-semibold text-[#24312B]">{partner.id}</span> ·{' '}
            {partner.organizationType}
          </div>
          <StatusBadge status={partner.verificationStatus} />
        </div>

        <div className="space-y-4">
          {(partner.documents || []).map((doc, idx) => (
            <div
              key={idx}
              className="border border-[#DCE5DE] rounded-lg overflow-hidden bg-[#F7F9F7]"
            >
              <div className="px-4 py-3 bg-white border-b border-[#DCE5DE] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText size={18} className="text-[#245B45] shrink-0" />
                  <span className="text-[13.5px] font-medium text-[#24312B] truncate">
                    {doc.name}
                  </span>
                </div>
                <span className="text-[12px] text-[#64748B] tabular-nums shrink-0">
                  {doc.size}
                </span>
              </div>

              {/* Structured Document Preview Placeholder */}
              <div className="p-5">
                <div className="bg-white border border-[#DCE5DE] rounded-md p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#DCE5DE] pb-3">
                    <div>
                      <div className="text-[11px] font-semibold text-[#245B45] tracking-wide">
                        OFFICIAL REGISTRATION RECORD PREVIEW
                      </div>
                      <div className="text-[15px] font-semibold text-[#24312B] mt-0.5">
                        {partner.organizationName}
                      </div>
                    </div>
                    <ShieldCheck size={22} className="text-[#245B45]" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                    <div className="flex items-center gap-2 text-[#52635B]">
                      <Hash size={14} className="text-[#64748B]" />
                      <span>Reg. No:</span>
                      <span className="font-medium text-[#24312B] tabular-nums">
                        {doc.regNumber || 'NGO-REG-2026'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#52635B]">
                      <Calendar size={14} className="text-[#64748B]" />
                      <span>Uploaded:</span>
                      <span className="font-medium text-[#24312B] tabular-nums">
                        {doc.uploadedAt}
                      </span>
                    </div>
                    <div className="text-[#52635B]">
                      Authorized Signatory:{' '}
                      <span className="font-medium text-[#24312B]">{partner.contactPerson}</span>
                    </div>
                    <div className="text-[#52635B]">
                      Designated Area:{' '}
                      <span className="font-medium text-[#24312B]">{partner.serviceArea}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#DCE5DE] text-[12px] text-[#52635B] leading-relaxed">
                    Coordinator Note: {partner.reviewNote || 'Pending initial verification check.'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Close Preview
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DocumentPreviewDialog;
