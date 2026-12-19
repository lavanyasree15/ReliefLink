import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Alert,
} from '@mui/material';
import { Plus, AlertTriangle, Shield } from 'lucide-react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';
import { useTableControls } from '../../hooks/useTableControls';
import {
  HOUSEHOLD_SIZE_BANDS,
  RESOURCE_CATEGORIES,
  SERVICE_AREAS,
  URGENCY_LEVELS,
} from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { findSimilarNeeds } from '../../utils/duplicateDetector';
import { formatNumber } from '../../utils/formatters';

export function CommunityNeedsPage() {
  const { needs, createCommunityNeed } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    category: 'Drinking Water',
    requiredQuantity: '',
    unit: 'packets',
    urgency: 'High',
    serviceArea: 'North Basin',
    approximateArea: 'North Basin · Ward 12 Cluster',
    householdSizeBand: '41–80 Households',
    validUntil: '2026-12-29',
    description: '',
  });
  const [formError, setFormError] = useState('');
  const [duplicateAcknowledged, setDuplicateAcknowledged] = useState(false);

  const similarMatches = useMemo(() => {
    if (!modalOpen) return [];
    return findSimilarNeeds(
      {
        category: form.category,
        approximateArea: form.approximateArea,
        serviceArea: form.serviceArea,
        requiredQuantity: Number(form.requiredQuantity) || 0,
        householdSizeBand: form.householdSizeBand,
      },
      needs
    );
  }, [modalOpen, form, needs]);

  const controls = useTableControls(needs, {
    defaultSortKey: 'submittedAt',
    defaultSortDir: 'desc',
    pageSize: 8,
    searchKeys: ['id', 'category', 'approximateArea', 'serviceArea', 'urgency', 'status'],
  });

  const handleCreate = (e) => {
    e.preventDefault();
    setFormError('');
    const qty = Number(form.requiredQuantity);
    if (!qty || qty <= 0 || !form.approximateArea.trim() || !form.unit.trim()) {
      setFormError('Please provide valid quantity, unit, and privacy-aware area label.');
      return;
    }
    createCommunityNeed(form, { allowPotentialDuplicate: duplicateAcknowledged });
    setModalOpen(false);
    setDuplicateAcknowledged(false);
    setForm((prev) => ({ ...prev, requiredQuantity: '', description: '' }));
  };

  const columns = [
    {
      key: 'id',
      label: 'Need ID',
      sortable: true,
      render: (row) => (
        <div>
          <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>
          {row.duplicateOfId && (
            <div className="text-[11px] text-[#64748B] tabular-nums">
              Ref: {row.duplicateOfId}
            </div>
          )}
        </div>
      ),
    },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'approximateArea',
      label: 'Area (Privacy-Safe)',
      sortable: true,
      render: (row) => (
        <div>
          <div className="text-[#24312B]">{row.approximateArea}</div>
          <div className="text-[11.5px] text-[#64748B]">{row.householdSizeBand}</div>
        </div>
      ),
    },
    {
      key: 'requiredQuantity',
      label: 'Required',
      align: 'right',
      numeric: true,
      sortable: true,
      render: (row) => `${formatNumber(row.requiredQuantity)} ${row.unit}`,
    },
    {
      key: 'allocatedQuantity',
      label: 'Allocated',
      align: 'right',
      numeric: true,
      sortable: true,
      render: (row) => `${formatNumber(row.allocatedQuantity)} ${row.unit}`,
    },
    {
      key: 'deliveredQuantity',
      label: 'Delivered',
      align: 'right',
      numeric: true,
      sortable: true,
      render: (row) => `${formatNumber(row.deliveredQuantity)} ${row.unit}`,
    },
    {
      key: 'remaining',
      label: 'Remaining',
      align: 'right',
      numeric: true,
      render: (row) => {
        const rem = Math.max(0, row.requiredQuantity - row.allocatedQuantity);
        return (
          <span className={rem > 0 ? 'font-semibold text-[#A36F11]' : 'text-[#258453]'}>
            {formatNumber(rem)} {row.unit}
          </span>
        );
      },
    },
    {
      key: 'urgency',
      label: 'Urgency',
      sortable: true,
      render: (row) => <StatusBadge status={row.urgency} compact />,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} compact />,
    },
    {
      key: 'action',
      label: 'Action',
      render: (row) => {
        if (row.status === 'Confirmed Duplicate') {
          return (
            <span className="text-[12px] text-[#64748B]">Linked Duplicate</span>
          );
        }
        if (row.status === 'Pending Duplicate Review') {
          return (
            <Button component={Link} to="/coordinator/duplicates" size="small" variant="outlined" color="warning">
              Review
            </Button>
          );
        }
        if (row.requiredQuantity - row.allocatedQuantity > 0) {
          return (
            <Button
              component={Link}
              to={`/coordinator/allocations?needId=${row.id}`}
              size="small"
              variant="contained"
            >
              Allocate
            </Button>
          );
        }
        return <span className="text-[12px] text-[#258453] font-medium">Allocated</span>;
      },
    },
  ];

  return (
    <CoordinatorShell>
      <PageHeader
        title="Manage Community Needs"
        subtitle="Log verified community requests using privacy-aware cluster areas without exposing individual personal data."
        actions={
          <Button
            variant="contained"
            startIcon={<Plus size={16} />}
            onClick={() => setModalOpen(true)}
          >
            Create Community Need
          </Button>
        }
      />

      <DataTable
        columns={columns}
        rows={needs}
        controls={controls}
        searchPlaceholder="Search by Need ID, category, or approximate area..."
        filterConfigs={[
          { key: 'category', label: 'Category', options: RESOURCE_CATEGORIES },
          { key: 'urgency', label: 'Urgency', options: URGENCY_LEVELS },
          {
            key: 'status',
            label: 'Status',
            options: [
              'Open',
              'Partial Fulfilment',
              'Allocated',
              'Fulfilled',
              'Pending Duplicate Review',
              'Confirmed Duplicate',
            ],
          },
        ]}
      />

      {/* Create Community Need Modal */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600, fontSize: '1.05rem', pb: 1 }}>
          Create Community Need Record
        </DialogTitle>
        <form onSubmit={handleCreate}>
          <DialogContent dividers sx={{ borderColor: '#DCE5DE' }}>
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#E8F1EB]/60 border border-[#B9DEC8] text-[12.5px] text-[#245B45]">
                <Shield size={16} className="shrink-0 mt-0.5" />
                <span>
                  Privacy standard: Enter only approximate ward/cluster areas and household bands.
                  Never record personal names, house numbers, or phone contacts here.
                </span>
              </div>

              {formError && <Alert severity="error">{formError}</Alert>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <TextField
                  select
                  fullWidth
                  label="Need Category"
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  required
                >
                  {RESOURCE_CATEGORIES.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  select
                  fullWidth
                  label="Urgency Level"
                  value={form.urgency}
                  onChange={(e) => setForm((p) => ({ ...p, urgency: e.target.value }))}
                  required
                >
                  {URGENCY_LEVELS.map((u) => (
                    <MenuItem key={u} value={u}>
                      {u}
                    </MenuItem>
                  ))}
                </TextField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <TextField
                  fullWidth
                  label="Required Quantity"
                  type="number"
                  inputProps={{ min: 1 }}
                  value={form.requiredQuantity}
                  onChange={(e) => setForm((p) => ({ ...p, requiredQuantity: e.target.value }))}
                  required
                />
                <TextField
                  fullWidth
                  label="Unit"
                  value={form.unit}
                  onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))}
                  required
                />
                <TextField
                  fullWidth
                  label="Valid Until"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  value={form.validUntil}
                  onChange={(e) => setForm((p) => ({ ...p, validUntil: e.target.value }))}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <TextField
                  select
                  fullWidth
                  label="Service Zone"
                  value={form.serviceArea}
                  onChange={(e) => setForm((p) => ({ ...p, serviceArea: e.target.value }))}
                  required
                >
                  {SERVICE_AREAS.map((a) => (
                    <MenuItem key={a} value={a}>
                      {a}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  fullWidth
                  label="Approximate Area (Cluster)"
                  placeholder="e.g., North Basin · Ward 12 Cluster"
                  value={form.approximateArea}
                  onChange={(e) => setForm((p) => ({ ...p, approximateArea: e.target.value }))}
                  required
                />
              </div>

              <TextField
                select
                fullWidth
                label="Household / Group Size Band"
                value={form.householdSizeBand}
                onChange={(e) => setForm((p) => ({ ...p, householdSizeBand: e.target.value }))}
                required
              >
                {HOUSEHOLD_SIZE_BANDS.map((band) => (
                  <MenuItem key={band} value={band}>
                    {band}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                multiline
                rows={2}
                label="Operational Description"
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              />

              {/* Live Duplicate Detection Warning */}
              {similarMatches.length > 0 && (
                <div className="p-4 rounded-lg border border-[#F2DBA5] bg-[#FDF6E7] space-y-2.5">
                  <div className="flex items-start gap-2 text-[#A36F11] font-semibold text-[13.5px]">
                    <AlertTriangle size={17} className="shrink-0 mt-0.5" />
                    <span>
                      Similar community requests found. Please review before creating a new record.
                    </span>
                  </div>
                  <div className="space-y-2">
                    {similarMatches.map(({ need: match, matchedCriteria }) => (
                      <div
                        key={match.id}
                        className="p-2.5 rounded bg-white border border-[#DCE5DE] text-[12.5px]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#245B45] tabular-nums">
                            {match.id} · {match.category}
                          </span>
                          <StatusBadge status={match.status} compact />
                        </div>
                        <div className="text-[#52635B] mt-0.5">
                          {match.approximateArea} · {match.requiredQuantity} {match.unit} ·{' '}
                          {match.householdSizeBand}
                        </div>
                        <div className="text-[11.5px] text-[#64748B] mt-0.5">
                          Matched: {matchedCriteria.join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 text-[12.5px] text-[#24312B] cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={duplicateAcknowledged}
                      onChange={(e) => setDuplicateAcknowledged(e.target.checked)}
                    />
                    <span>
                      Confirm this is a distinct genuine community need (otherwise it will be queued
                      in Duplicate Requests for review)
                    </span>
                  </label>
                </div>
              )}
            </div>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
            <Button type="button" variant="outlined" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="contained">
              {similarMatches.length > 0 && !duplicateAcknowledged
                ? 'Submit & Flag for Review'
                : 'Create Need Record'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </CoordinatorShell>
  );
}

export default CommunityNeedsPage;
