import React, { useState } from 'react';
import { Button, Alert } from '@mui/material';
import { CopyCheck, Link2, CheckCircle2, AlertTriangle } from 'lucide-react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function DuplicateRequestsPage() {
  const { duplicateReviews, needs, resolveDuplicateReview } = useApp();
  const [filterStatus, setFilterStatus] = useState('All');
  const [confirmState, setConfirmState] = useState({
    open: false,
    review: null,
    resolution: null,
  });

  const filteredReviews = duplicateReviews.filter((r) =>
    filterStatus === 'All' ? true : r.reviewStatus === filterStatus
  );

  const getNeed = (id) => needs.find((n) => n.id === id);

  return (
    <CoordinatorShell>
      <PageHeader
        title="Duplicate Request Detection & Review"
        subtitle="Review flagged similar community needs. Confirmed duplicates remain retained for audit history and link to the original record."
      />

      <Alert severity="info" sx={{ mb: 3 }}>
        <strong>Safeguard Policy:</strong> Flagged requests are never deleted or merged
        automatically. Confirmed duplicates link to the original Need ID and are blocked from
        receiving independent allocations.
      </Alert>

      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#DCE5DE] rounded-lg w-fit mb-5">
        {['All', 'Pending Review', 'Needs Further Review', 'Confirmed Duplicate', 'Not a Duplicate'].map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterStatus(tab)}
              className={`px-3 py-1.5 text-[12.5px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filterStatus === tab
                  ? 'bg-[#245B45] text-white'
                  : 'text-[#52635B] hover:bg-[#F7F9F7] hover:text-[#24312B]'
              }`}
            >
              {tab}
            </button>
          )
        )}
      </div>

      {filteredReviews.length === 0 ? (
        <EmptyState
          icon={CopyCheck}
          title="No duplicate reviews in this view"
          description="Potentially similar community requests detected by intake rules will appear here."
        />
      ) : (
        <div className="space-y-5">
          {filteredReviews.map((review) => {
            const suspect = getNeed(review.suspectNeedId);
            const original = getNeed(review.originalNeedId);
            if (!suspect || !original) return null;
            const isResolved =
              review.reviewStatus === 'Confirmed Duplicate' ||
              review.reviewStatus === 'Not a Duplicate';

            return (
              <div
                key={review.id}
                className="bg-white border border-[#DCE5DE] rounded-[10px] overflow-hidden"
              >
                {/* Header */}
                <div className="px-5 py-3.5 border-b border-[#DCE5DE] bg-[#F7F9F7] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#24312B]">
                    <AlertTriangle size={16} className="text-[#D99A27]" />
                    <span>
                      Similar community requests found ({review.id}) — Please review before allocating
                    </span>
                  </div>
                  <StatusBadge status={review.reviewStatus} />
                </div>

                {/* Comparison Grid */}
                <div className="p-5">
                  <div className="mb-4 text-[13px] text-[#52635B]">
                    <span className="font-medium text-[#24312B]">Detection Signals: </span>
                    {review.matchedCriteria.join(' · ')}
                    <div className="mt-1 text-[12.5px] text-[#64748B]">{review.confidenceNote}</div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Original Record */}
                    <div className="p-4 rounded-lg border border-[#B9DEC8] bg-[#EBF5EF]/40 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold text-[#258453]">
                          EXISTING ORIGINAL REQUEST · {original.id}
                        </span>
                        <StatusBadge status={original.status} compact />
                      </div>
                      <div className="text-[15px] font-semibold text-[#24312B]">
                        {original.category} — {formatNumber(original.requiredQuantity)} {original.unit}
                      </div>
                      <div className="text-[13px] text-[#52635B] space-y-0.5">
                        <div>Area: {original.approximateArea}</div>
                        <div>Group Size: {original.householdSizeBand}</div>
                        <div className="tabular-nums">Submitted: {original.submittedAt}</div>
                        <div className="tabular-nums">
                          Allocated: {original.allocatedQuantity} / {original.requiredQuantity} {original.unit}
                        </div>
                      </div>
                      <p className="text-[12.5px] text-[#52635B] m-0 pt-1 border-t border-[#DCE5DE]">
                        {original.description}
                      </p>
                    </div>

                    {/* Suspect Record */}
                    <div className="p-4 rounded-lg border border-[#F2DBA5] bg-[#FDF6E7]/50 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold text-[#A36F11]">
                          FLAGGED SUBMISSION · {suspect.id}
                        </span>
                        <StatusBadge status={suspect.status} compact />
                      </div>
                      <div className="text-[15px] font-semibold text-[#24312B]">
                        {suspect.category} — {formatNumber(suspect.requiredQuantity)} {suspect.unit}
                      </div>
                      <div className="text-[13px] text-[#52635B] space-y-0.5">
                        <div>Area: {suspect.approximateArea}</div>
                        <div>Group Size: {suspect.householdSizeBand}</div>
                        <div className="tabular-nums">Submitted: {suspect.submittedAt}</div>
                        {suspect.duplicateOfId && (
                          <div className="inline-flex items-center gap-1 text-[#245B45] font-medium tabular-nums">
                            <Link2 size={13} /> Linked Reference: {suspect.duplicateOfId}
                          </div>
                        )}
                      </div>
                      <p className="text-[12.5px] text-[#52635B] m-0 pt-1 border-t border-[#DCE5DE]">
                        {suspect.description}
                      </p>
                    </div>
                  </div>

                  {/* Coordinator Actions */}
                  <div className="mt-5 pt-4 border-t border-[#DCE5DE] flex flex-wrap items-center justify-between gap-3">
                    <div className="text-[12.5px] text-[#52635B]">
                      {review.reviewedBy
                        ? `Reviewed by ${review.reviewedBy} on ${review.reviewedAt}`
                        : 'Awaiting Field Coordinator decision'}
                    </div>

                    {!isResolved && (
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Button
                          size="small"
                          variant="outlined"
                          color="warning"
                          onClick={() =>
                            resolveDuplicateReview(review.id, 'Needs Further Review')
                          }
                        >
                          Needs Further Review
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          color="primary"
                          startIcon={<CheckCircle2 size={14} />}
                          onClick={() =>
                            setConfirmState({
                              open: true,
                              review,
                              resolution: 'Not a Duplicate',
                            })
                          }
                        >
                          Not a Duplicate
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          color="error"
                          startIcon={<Link2 size={14} />}
                          onClick={() =>
                            setConfirmState({
                              open: true,
                              review,
                              resolution: 'Confirm Duplicate',
                            })
                          }
                        >
                          Confirm Duplicate
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={confirmState.open}
        title={
          confirmState.resolution === 'Confirm Duplicate'
            ? `Confirm ${confirmState.review?.suspectNeedId} as Duplicate?`
            : `Mark ${confirmState.review?.suspectNeedId} as Distinct Need?`
        }
        description={
          confirmState.resolution === 'Confirm Duplicate'
            ? `The record will be retained in audit history, linked to ${confirmState.review?.originalNeedId}, and blocked from independent resource allocations.`
            : 'This request will remain separate and transition to Open status so resources can be allocated independently.'
        }
        confirmLabel={
          confirmState.resolution === 'Confirm Duplicate'
            ? 'Confirm & Link Duplicate'
            : 'Mark as Distinct Need'
        }
        confirmColor={confirmState.resolution === 'Confirm Duplicate' ? 'error' : 'primary'}
        onClose={() => setConfirmState({ open: false, review: null, resolution: null })}
        onConfirm={() => {
          resolveDuplicateReview(confirmState.review.id, confirmState.resolution);
          setConfirmState({ open: false, review: null, resolution: null });
        }}
      />
    </CoordinatorShell>
  );
}

export default DuplicateRequestsPage;
