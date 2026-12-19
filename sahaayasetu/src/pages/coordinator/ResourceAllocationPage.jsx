import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  TextField,
  MenuItem,
  Button,
  Alert,
  LinearProgress,
} from '@mui/material';
import { GitBranch, CheckCircle2, Info } from 'lucide-react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function ResourceAllocationPage() {
  const {
    needs,
    offers,
    allocations,
    volunteers,
    allocateResourcesToNeed,
  } = useApp();
  const [searchParams] = useSearchParams();
  const queryNeedId = searchParams.get('needId');

  const allocatableNeeds = useMemo(
    () =>
      needs.filter(
        (n) =>
          n.status !== 'Confirmed Duplicate' &&
          n.status !== 'Cancelled'
      ),
    [needs]
  );

  const [selectedNeedId, setSelectedNeedId] = useState(() => {
    if (queryNeedId && allocatableNeeds.some((n) => n.id === queryNeedId)) {
      return queryNeedId;
    }
    const defaultNeed = allocatableNeeds.find((n) => n.id === 'NEED-2026-101') || allocatableNeeds[0];
    return defaultNeed?.id || '';
  });

  useEffect(() => {
    if (queryNeedId && allocatableNeeds.some((n) => n.id === queryNeedId)) {
      setSelectedNeedId(queryNeedId);
    }
  }, [queryNeedId, allocatableNeeds]);

  const selectedNeed = useMemo(
    () => needs.find((n) => n.id === selectedNeedId) || null,
    [needs, selectedNeedId]
  );

  const [quantitiesByOffer, setQuantitiesByOffer] = useState({});
  const [selectedVolunteerId, setSelectedVolunteerId] = useState(
    volunteers.find((v) => v.status === 'Verified')?.id || volunteers[0]?.id || ''
  );
  const [plannedDate, setPlannedDate] = useState('2026-12-19');
  const [error, setError] = useState('');

  // Reset allocation inputs when switching community need
  useEffect(() => {
    setQuantitiesByOffer({});
    setError('');
  }, [selectedNeedId]);

  const matchingOffers = useMemo(() => {
    if (!selectedNeed) return [];
    return offers.filter(
      (o) =>
        o.status === 'Available' &&
        o.availableBalance > 0 &&
        o.category === selectedNeed.category
    );
  }, [offers, selectedNeed]);

  const existingNeedAllocations = useMemo(() => {
    if (!selectedNeed) return [];
    return allocations.filter((a) => a.needId === selectedNeed.id);
  }, [allocations, selectedNeed]);

  const remainingNeedQty = selectedNeed
    ? Math.max(0, selectedNeed.requiredQuantity - selectedNeed.allocatedQuantity)
    : 0;

  const batchTotal = Object.values(quantitiesByOffer).reduce(
    (sum, v) => sum + (Number(v) > 0 ? Number(v) : 0),
    0
  );

  const handleQtyChange = (offer, rawValue) => {
    setError('');
    if (rawValue === '') {
      setQuantitiesByOffer((prev) => ({ ...prev, [offer.id]: '' }));
      return;
    }
    const num = Math.max(0, Math.floor(Number(rawValue) || 0));
    const capped = Math.min(num, offer.availableBalance);
    setQuantitiesByOffer((prev) => ({ ...prev, [offer.id]: String(capped) }));
  };

  const handleAutoDistribute = () => {
    if (!selectedNeed || remainingNeedQty <= 0) return;
    let needed = remainingNeedQty;
    const nextMap = {};
    for (const offer of matchingOffers) {
      if (needed <= 0) break;
      const take = Math.min(needed, offer.availableBalance);
      if (take > 0) {
        nextMap[offer.id] = String(take);
        needed -= take;
      }
    }
    setQuantitiesByOffer(nextMap);
    setError('');
  };

  const handleSubmitAllocation = (e) => {
    e.preventDefault();
    setError('');
    if (!selectedNeed) return;
    if (selectedNeed.status === 'Pending Duplicate Review') {
      setError('This request is pending duplicate review. Please resolve it in Duplicate Requests before allocating.');
      return;
    }
    const rows = Object.entries(quantitiesByOffer)
      .map(([offerId, q]) => ({ offerId, quantity: Number(q) || 0 }))
      .filter((r) => r.quantity > 0);

    const res = allocateResourcesToNeed(
      selectedNeed.id,
      rows,
      selectedVolunteerId,
      plannedDate
    );
    if (!res.success) {
      setError(res.error);
      return;
    }
    setQuantitiesByOffer({});
  };

  const allocatedPct = selectedNeed
    ? Math.min(100, Math.round((selectedNeed.allocatedQuantity / selectedNeed.requiredQuantity) * 100))
    : 0;
  const deliveredPct = selectedNeed
    ? Math.min(100, Math.round((selectedNeed.deliveredQuantity / selectedNeed.requiredQuantity) * 100))
    : 0;

  return (
    <CoordinatorShell>
      <PageHeader
        title="Multiple NGO Resource Allocation"
        subtitle="Combine verified resource offers from multiple partner organizations against a single community need."
      />

      {/* Community Need Selector & Summary */}
      <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-5 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          <div className="lg:col-span-6">
            <TextField
              select
              fullWidth
              label="Select Community Need"
              value={selectedNeedId}
              onChange={(e) => setSelectedNeedId(e.target.value)}
            >
              {allocatableNeeds.map((n) => (
                <MenuItem key={n.id} value={n.id}>
                  {n.id} — {n.category} ({n.approximateArea}) · {n.requiredQuantity - n.allocatedQuantity} {n.unit} unallocated
                </MenuItem>
              ))}
            </TextField>
          </div>
          <div className="lg:col-span-6 flex flex-wrap items-center justify-between gap-3">
            {selectedNeed && (
              <>
                <div className="flex items-center gap-2">
                  <StatusBadge status={selectedNeed.urgency} />
                  <StatusBadge status={selectedNeed.status} />
                </div>
                <div className="text-[12.5px] text-[#52635B] tabular-nums">
                  {selectedNeed.householdSizeBand} · Valid until {selectedNeed.validUntil}
                </div>
              </>
            )}
          </div>
        </div>

        {selectedNeed && (
          <>
            {/* Quantitative Breakdown: Clearly distinguish Allocated vs Delivered */}
            <div className="mt-5 pt-5 border-t border-[#DCE5DE] grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE5DE]">
                <div className="text-[12px] text-[#52635B]">Original Required Quantity</div>
                <div className="mt-1 text-[20px] font-semibold text-[#24312B] tabular-nums">
                  {formatNumber(selectedNeed.requiredQuantity)} {selectedNeed.unit}
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#EDF4FB] border border-[#BBD6F0]">
                <div className="text-[12px] text-[#2B6299]">Total Allocated</div>
                <div className="mt-1 text-[20px] font-semibold text-[#2B6299] tabular-nums">
                  {formatNumber(selectedNeed.allocatedQuantity)} {selectedNeed.unit}
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#FDF6E7] border border-[#F2DBA5]">
                <div className="text-[12px] text-[#A36F11]">Remaining Unallocated</div>
                <div className="mt-1 text-[20px] font-semibold text-[#A36F11] tabular-nums">
                  {formatNumber(remainingNeedQty)} {selectedNeed.unit}
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#EBF5EF] border border-[#B9DEC8]">
                <div className="text-[12px] text-[#258453]">Verified Delivered Quantity</div>
                <div className="mt-1 text-[20px] font-semibold text-[#258453] tabular-nums">
                  {formatNumber(selectedNeed.deliveredQuantity)} {selectedNeed.unit}
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-[12px] text-[#52635B] tabular-nums">
                <span>Allocation Progress: {allocatedPct}%</span>
                <span>Delivered & Acknowledged: {deliveredPct}%</span>
              </div>
              <LinearProgress
                variant="determinate"
                value={allocatedPct}
                sx={{
                  height: 7,
                  borderRadius: 4,
                  backgroundColor: '#E8F1EB',
                  '& .MuiLinearProgress-bar': { backgroundColor: '#245B45' },
                }}
              />
            </div>
          </>
        )}
      </div>

      {selectedNeed?.status === 'Pending Duplicate Review' && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          This community request is currently flagged as <strong>Pending Duplicate Review</strong>.
          Confirm whether it is distinct in the Duplicate Requests module before allocating resources.
        </Alert>
      )}

      {/* Multi-NGO Contribution Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#DCE5DE] rounded-[10px] p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#DCE5DE]">
            <div>
              <h2 className="text-[16px] font-semibold text-[#24312B] m-0">
                Available Partner Resource Offers ({selectedNeed?.category})
              </h2>
              <p className="text-[12.5px] text-[#52635B] mt-0.5 m-0">
                Allocate partial or full quantities from multiple verified organizations into this single need.
              </p>
            </div>
            {remainingNeedQty > 0 && matchingOffers.length > 0 && (
              <Button size="small" variant="outlined" onClick={handleAutoDistribute}>
                Auto-Fill Remaining ({remainingNeedQty})
              </Button>
            )}
          </div>

          {error && (
            <Alert severity="error" sx={{ mt: 3 }}>
              {error}
            </Alert>
          )}

          {remainingNeedQty === 0 ? (
            <div className="py-10 text-center">
              <CheckCircle2 size={28} className="text-[#258453] mx-auto mb-2" />
              <div className="text-[15px] font-semibold text-[#24312B]">
                Community Need Fully Allocated
              </div>
              <p className="text-[13px] text-[#52635B] mt-1">
                All {selectedNeed?.requiredQuantity} {selectedNeed?.unit} have been assigned across partner offers.
              </p>
            </div>
          ) : matchingOffers.length === 0 ? (
            <div className="py-6">
              <EmptyState
                icon={GitBranch}
                title={`No matching ${selectedNeed?.category} offers available`}
                description="Verified partner offers matching this category and having positive available balance will appear here."
              />
            </div>
          ) : (
            <form onSubmit={handleSubmitAllocation} className="mt-4 space-y-4">
              <div className="space-y-3">
                {matchingOffers.map((offer) => {
                  const val = quantitiesByOffer[offer.id] ?? '';
                  return (
                    <div
                      key={offer.id}
                      className="p-4 rounded-lg border border-[#DCE5DE] bg-[#F7F9F7] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#52635B]">
                          <span className="font-semibold text-[#245B45] tabular-nums">
                            {offer.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{offer.serviceArea}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">Expires {offer.expiryDate}</span>
                        </div>
                        <div className="text-[14.5px] font-semibold text-[#24312B] mt-0.5">
                          {offer.partnerName}
                        </div>
                        <div className="text-[12.5px] text-[#52635B]">
                          {offer.resourceName} — Available:{' '}
                          <span className="font-semibold text-[#24312B] tabular-nums">
                            {formatNumber(offer.availableBalance)} {offer.unit}
                          </span>
                        </div>
                      </div>

                      <div className="w-full sm:w-[165px] shrink-0">
                        <TextField
                          fullWidth
                          type="number"
                          label={`Allocate (${offer.unit})`}
                          value={val}
                          onChange={(e) => handleQtyChange(offer, e.target.value)}
                          inputProps={{
                            min: 0,
                            max: offer.availableBalance,
                            className: 'tabular-nums',
                          }}
                          helperText={`Max ${offer.availableBalance}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-lg border border-[#DCE5DE] bg-white grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <TextField
                  select
                  fullWidth
                  label="Assign Field Volunteer for Dispatch"
                  value={selectedVolunteerId}
                  onChange={(e) => setSelectedVolunteerId(e.target.value)}
                  required
                >
                  {volunteers
                    .filter((v) => v.status === 'Verified')
                    .map((v) => (
                      <MenuItem key={v.id} value={v.id}>
                        {v.fullName} ({v.serviceArea})
                      </MenuItem>
                    ))}
                </TextField>
                <TextField
                  fullWidth
                  label="Planned Pickup Date"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  value={plannedDate}
                  onChange={(e) => setPlannedDate(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-[#DCE5DE]">
                <div className="text-[13.5px] text-[#24312B] tabular-nums">
                  Batch Total:{' '}
                  <span
                    className={`font-semibold ${
                      batchTotal > remainingNeedQty ? 'text-[#D94848]' : 'text-[#245B45]'
                    }`}
                  >
                    {formatNumber(batchTotal)} {selectedNeed?.unit}
                  </span>{' '}
                  / {formatNumber(remainingNeedQty)} {selectedNeed?.unit} remaining
                </div>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={
                    batchTotal <= 0 ||
                    batchTotal > remainingNeedQty ||
                    selectedNeed?.status === 'Pending Duplicate Review'
                  }
                >
                  Confirm Multi-Partner Allocation
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* NGO-wise Contributions & Delivery Status */}
        <div className="lg:col-span-5 bg-white border border-[#DCE5DE] rounded-[10px] p-5">
          <div className="pb-4 border-b border-[#DCE5DE]">
            <h2 className="text-[16px] font-semibold text-[#24312B] m-0">
              NGO-Wise Contributions ({existingNeedAllocations.length})
            </h2>
            <p className="text-[12.5px] text-[#52635B] mt-0.5 m-0">
              All partner allocations linked to {selectedNeed?.id}
            </p>
          </div>

          {existingNeedAllocations.length === 0 ? (
            <div className="py-10 text-center text-[13px] text-[#64748B]">
              <Info size={20} className="mx-auto mb-2 text-[#64748B]" />
              No partner allocations have been committed to this community need yet.
            </div>
          ) : (
            <div className="mt-4 divide-y divide-[#DCE5DE]">
              {existingNeedAllocations.map((alloc) => (
                <div key={alloc.id} className="py-3.5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[12px] text-[#52635B] tabular-nums">
                      {alloc.id} · Source {alloc.offerId}
                    </div>
                    <div className="text-[14px] font-semibold text-[#24312B] mt-0.5">
                      {alloc.partnerName}
                    </div>
                    <div className="text-[12.5px] text-[#52635B] tabular-nums mt-0.5">
                      Allocated: <strong className="text-[#24312B]">{alloc.allocatedQuantity} {alloc.unit}</strong> · {alloc.allocatedAt}
                    </div>
                  </div>
                  <StatusBadge status={alloc.status} compact />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </CoordinatorShell>
  );
}

export default ResourceAllocationPage;
