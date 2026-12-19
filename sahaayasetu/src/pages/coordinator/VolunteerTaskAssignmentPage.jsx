import React, { useMemo, useRef, useState } from 'react';
import {
  Button,
  TextField,
  MenuItem,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
} from '@mui/material';
import {
  Users,
  ClipboardList,
  Truck,
  CheckCircle2,
  UserPlus,
  RefreshCw,
  Search,
  MapPin,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import DataTable from '../../components/common/DataTable';
import EmptyState from '../../components/common/EmptyState';
import { useTableControls } from '../../hooks/useTableControls';
import { TASK_STATUSES, TASK_TYPES } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function VolunteerTaskAssignmentPage() {
  const {
    volunteers = [],
    needs = [],
    allocations = [],
    volunteerTasks = [],
    assignVolunteerTask,
    reassignVolunteerTask,
    updateVolunteerTaskStatus,
  } = useApp();

  const formSectionRef = useRef(null);

  // Volunteer directory filters
  const [volFilter, setVolFilter] = useState('All');
  const [volSearch, setVolSearch] = useState('');

  // Task assignment form state
  const [form, setForm] = useState({
    volunteerId: '',
    taskType: 'Pickup',
    needId: '',
    allocationId: '',
    pickupLocation: '',
    deliveryLocation: '',
    deadline: '2026-12-20',
    description: '',
  });
  const [formError, setFormError] = useState('');

  // Reassign dialog state
  const [reassignDialog, setReassignDialog] = useState({
    open: false,
    task: null,
    volunteerId: '',
    note: '',
    error: '',
  });

  // Safe arrays
  const safeVolunteers = Array.isArray(volunteers) ? volunteers : [];
  const safeNeeds = Array.isArray(needs) ? needs : [];
  const safeAllocations = Array.isArray(allocations) ? allocations : [];
  const safeVolunteerTasks = Array.isArray(volunteerTasks) ? volunteerTasks : [];

  // Only non-duplicate, non-cancelled community needs can receive field tasks
  const activeNeeds = useMemo(
    () =>
      safeNeeds.filter(
        (n) => n.status !== 'Confirmed Duplicate' && n.status !== 'Cancelled'
      ),
    [safeNeeds]
  );

  // Compute live active task count per volunteer
  const activeTasksByVolunteer = useMemo(() => {
    const counts = {};
    safeVolunteerTasks.forEach((t) => {
      if (t.status !== 'Completed') {
        counts[t.volunteerId] = (counts[t.volunteerId] || 0) + 1;
      }
    });
    return counts;
  }, [safeVolunteerTasks]);

  const filteredVolunteers = useMemo(() => {
    const q = volSearch.trim().toLowerCase();
    return safeVolunteers.filter((v) => {
      if (volFilter === 'Available' && (v.status !== 'Verified' || v.availability !== 'Available')) {
        return false;
      }
      if (volFilter === 'Verified' && v.status !== 'Verified') return false;
      if (volFilter === 'Pending' && v.status !== 'Pending') return false;
      if (!q) return true;
      return (
        (v.fullName || '').toLowerCase().includes(q) ||
        (v.id || '').toLowerCase().includes(q) ||
        (v.serviceArea || '').toLowerCase().includes(q) ||
        (v.transportMode || '').toLowerCase().includes(q)
      );
    });
  }, [safeVolunteers, volFilter, volSearch]);

  const matchingAllocations = useMemo(() => {
    if (!form.needId) return safeAllocations;
    return safeAllocations.filter((a) => a.needId === form.needId);
  }, [safeAllocations, form.needId]);

  const availableVolunteersCount = safeVolunteers.filter(
    (v) => v.status === 'Verified' && v.availability === 'Available'
  ).length;
  const assignedAcceptedCount = safeVolunteerTasks.filter(
    (t) => t.status === 'Assigned' || t.status === 'Accepted'
  ).length;
  const inProgressCount = safeVolunteerTasks.filter((t) => t.status === 'In Progress').length;
  const completedCount = safeVolunteerTasks.filter((t) => t.status === 'Completed').length;

  const handleSelectVolunteer = (vol) => {
    setForm((prev) => ({ ...prev, volunteerId: vol.id }));
    setFormError('');
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleNeedChange = (nextNeedId) => {
    const selectedNeed = safeNeeds.find((n) => n.id === nextNeedId);
    setForm((prev) => ({
      ...prev,
      needId: nextNeedId,
      allocationId: '',
      deliveryLocation: selectedNeed ? selectedNeed.approximateArea : prev.deliveryLocation,
    }));
    setFormError('');
  };

  const handleAllocationChange = (nextAllocationId) => {
    const selectedAlloc = safeAllocations.find((a) => a.id === nextAllocationId);
    setForm((prev) => ({
      ...prev,
      allocationId: nextAllocationId,
      needId: selectedAlloc ? selectedAlloc.needId : prev.needId,
      pickupLocation: selectedAlloc
        ? `${selectedAlloc.partnerName} Depot`
        : prev.pickupLocation,
      deliveryLocation: selectedAlloc
        ? safeNeeds.find((n) => n.id === selectedAlloc.needId)?.approximateArea || prev.deliveryLocation
        : prev.deliveryLocation,
    }));
    setFormError('');
  };

  const handleResetForm = () => {
    setForm({
      volunteerId: '',
      taskType: 'Pickup',
      needId: '',
      allocationId: '',
      pickupLocation: '',
      deliveryLocation: '',
      deadline: '2026-12-20',
      description: '',
    });
    setFormError('');
  };

  const handleSubmitTask = (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.volunteerId) {
      setFormError('Please select a volunteer from the list or dropdown.');
      return;
    }
    if (!form.needId) {
      setFormError('Please select the related community need.');
      return;
    }
    if (!form.pickupLocation.trim() || !form.deliveryLocation.trim()) {
      setFormError('Both pickup location and delivery location are required.');
      return;
    }
    if (!form.deadline) {
      setFormError('Please specify a task deadline.');
      return;
    }
    if (!form.description.trim()) {
      setFormError('Please provide a clear task description.');
      return;
    }

    if (typeof assignVolunteerTask !== 'function') {
      setFormError('assignVolunteerTask function is not yet connected in AppContext.jsx.');
      return;
    }

    const res = assignVolunteerTask(form);
    if (res && !res.success) {
      setFormError(res.error);
      return;
    }
    handleResetForm();
  };

  const openReassignDialog = (task) => {
    setReassignDialog({
      open: true,
      task,
      volunteerId: '',
      note: '',
      error: '',
    });
  };

  const handleConfirmReassign = (e) => {
    e.preventDefault();
    if (!reassignDialog.volunteerId) {
      setReassignDialog((p) => ({ ...p, error: 'Please select a new volunteer.' }));
      return;
    }
    if (typeof reassignVolunteerTask !== 'function') {
      setReassignDialog((p) => ({
        ...p,
        error: 'reassignVolunteerTask function is not yet connected in AppContext.jsx.',
      }));
      return;
    }
    const res = reassignVolunteerTask(
      reassignDialog.task.id,
      reassignDialog.volunteerId,
      reassignDialog.note
    );
    if (res && !res.success) {
      setReassignDialog((p) => ({ ...p, error: res.error }));
      return;
    }
    setReassignDialog({ open: false, task: null, volunteerId: '', note: '', error: '' });
  };

  const tableControls = useTableControls(safeVolunteerTasks, {
    defaultSortKey: 'deadline',
    defaultSortDir: 'asc',
    pageSize: 8,
    searchKeys: [
      'id',
      'taskType',
      'volunteerName',
      'needId',
      'allocationId',
      'pickupLocation',
      'deliveryLocation',
      'description',
      'status',
    ],
  });

  const volunteerFilterNames = useMemo(
    () => Array.from(new Set(safeVolunteerTasks.map((t) => t.volunteerName))),
    [safeVolunteerTasks]
  );

  const columns = [
    {
      key: 'id',
      label: 'Task ID',
      sortable: true,
      render: (row) => (
        <div>
          <span className="font-medium text-[#245B45] tabular-nums">{row.id}</span>
          <div className="text-[11.5px] text-[#64748B] tabular-nums">{row.assignedAt}</div>
        </div>
      ),
    },
    {
      key: 'taskType',
      label: 'Task Type',
      sortable: true,
      render: (row) => <span className="font-medium text-[#24312B]">{row.taskType}</span>,
    },
    {
      key: 'volunteerName',
      label: 'Assigned Volunteer',
      sortable: true,
      render: (row) => (
        <div>
          <div className="font-medium text-[#24312B]">{row.volunteerName}</div>
          <div className="text-[11.5px] text-[#64748B] tabular-nums">{row.volunteerId}</div>
          {row.reassignedFrom && (
            <div className="text-[11px] text-[#A36F11] mt-0.5">
              Reassigned from {row.reassignedFrom}
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'needId',
      label: 'Need & Allocation',
      render: (row) => (
        <div className="text-[12.5px] tabular-nums">
          <div className="font-medium text-[#24312B]">{row.needId}</div>
          <div className="text-[#64748B]">
            {row.allocationId ? row.allocationId : 'No allocation linked'}
          </div>
        </div>
      ),
    },
    {
      key: 'locations',
      label: 'Pickup → Delivery',
      render: (row) => (
        <div className="text-[12.5px] max-w-[260px]">
          <div className="text-[#24312B] truncate" title={row.pickupLocation}>
            <span className="text-[#64748B]">From: </span>
            {row.pickupLocation}
          </div>
          <div className="text-[#24312B] truncate" title={row.deliveryLocation}>
            <span className="text-[#64748B]">To: </span>
            {row.deliveryLocation}
          </div>
          <div className="text-[11.5px] text-[#64748B] truncate mt-0.5" title={row.description}>
            {row.description}
          </div>
        </div>
      ),
    },
    {
      key: 'deadline',
      label: 'Deadline',
      numeric: true,
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center gap-1 text-[12.5px] text-[#24312B] tabular-nums whitespace-nowrap">
          <Calendar size={13} className="text-[#64748B]" />
          {row.deadline}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => (
        <div className="flex flex-col gap-1.5 items-start">
          <StatusBadge status={row.status} compact />
          <TextField
            select
            size="small"
            value={row.status}
            onChange={(e) =>
              typeof updateVolunteerTaskStatus === 'function' &&
              updateVolunteerTaskStatus(row.id, e.target.value)
            }
            aria-label={`Update status for ${row.id}`}
            sx={{
              minWidth: 124,
              '& .MuiSelect-select': {
                py: '3px',
                px: '8px',
                fontSize: '0.72rem',
              },
            }}
          >
            {TASK_STATUSES.map((st) => (
              <MenuItem key={st} value={st} sx={{ fontSize: '0.8rem' }}>
                {st}
              </MenuItem>
            ))}
          </TextField>
        </div>
      ),
    },
    {
      key: 'action',
      label: 'Action',
      render: (row) =>
        row.status !== 'Completed' ? (
          <Button
            size="small"
            variant="outlined"
            startIcon={<RefreshCw size={13} />}
            onClick={() => openReassignDialog(row)}
          >
            Reassign
          </Button>
        ) : (
          <span className="text-[12px] text-[#258453] font-medium">Completed</span>
        ),
    },
  ];

  const selectedVolunteerRecord = safeVolunteers.find((v) => v.id === form.volunteerId);

  return (
    <CoordinatorShell>
      <PageHeader
        title="Volunteer Task Assignment"
        subtitle="Assign pickup, transportation, and delivery tasks to verified volunteers and manage reassignments."
        actions={
          <Button
            variant="contained"
            startIcon={<UserPlus size={16} />}
            onClick={() => {
              if (formSectionRef.current) {
                formSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Assign New Task
          </Button>
        }
      />

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Available Volunteers"
          value={formatNumber(availableVolunteersCount)}
          helper={`${safeVolunteers.length} total registered`}
          icon={Users}
          tone="green"
        />
        <StatCard
          label="Assigned / Accepted"
          value={formatNumber(assignedAcceptedCount)}
          helper="Pending field execution"
          icon={ClipboardList}
          tone="blue"
        />
        <StatCard
          label="In Progress Tasks"
          value={formatNumber(inProgressCount)}
          helper="Currently underway"
          icon={Truck}
          tone="amber"
        />
        <StatCard
          label="Completed Tasks"
          value={formatNumber(completedCount)}
          helper="Finished assignments"
          icon={CheckCircle2}
          tone="green"
        />
      </div>

      {/* Volunteer List + Task Assignment Form */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 mb-6 items-start">
        {/* Volunteer Directory */}
        <div className="xl:col-span-5 bg-white border border-[#DCE5DE] rounded-[10px] overflow-hidden">
          <div className="p-4 border-b border-[#DCE5DE] space-y-3">
            <div>
              <h2 className="text-[16px] font-semibold text-[#24312B] m-0">
                Available & Registered Volunteers
              </h2>
              <p className="text-[12.5px] text-[#52635B] mt-0.5 m-0">
                Select a volunteer to pre-fill the assignment form
              </p>
            </div>

            <TextField
              fullWidth
              placeholder="Search by name, ID, area, or transport..."
              value={volSearch}
              onChange={(e) => setVolSearch(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={15} className="text-[#64748B]" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F7F9F7] border border-[#DCE5DE] rounded-lg w-fit">
              {['All', 'Available', 'Verified', 'Pending'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setVolFilter(mode)}
                  className={`px-2.5 py-1 text-[12px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    volFilter === mode
                      ? 'bg-white text-[#24312B] border border-[#DCE5DE]'
                      : 'text-[#52635B] hover:text-[#24312B]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#DCE5DE] max-h-[540px] overflow-y-auto">
            {filteredVolunteers.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  icon={Users}
                  title="No matching volunteers"
                  description="Adjust your volunteer search or availability filter."
                />
              </div>
            ) : (
              filteredVolunteers.map((vol) => {
                const activeCount = activeTasksByVolunteer[vol.id] || 0;
                const isSelected = form.volunteerId === vol.id;
                const canAssign = vol.status === 'Verified';
                return (
                  <div
                    key={vol.id}
                    className={`p-4 flex items-start justify-between gap-3 transition-colors ${
                      isSelected ? 'bg-[#E8F1EB]/60' : 'hover:bg-[#F7F9F7]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[14px] font-semibold text-[#24312B]">
                          {vol.fullName}
                        </span>
                        <StatusBadge status={vol.status} compact />
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px] text-[#52635B] tabular-nums">
                        <span>{vol.id}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} />
                          {vol.serviceArea}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{vol.transportMode || 'Field Support'}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px] text-[#64748B] tabular-nums">
                        <span
                          className={
                            vol.availability === 'Available'
                              ? 'text-[#258453] font-medium'
                              : 'text-[#A36F11] font-medium'
                          }
                        >
                          {vol.availability || (canAssign ? 'Available' : 'Pending Verification')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeCount} active task(s)</span>
                        <span aria-hidden="true">·</span>
                        <span>{vol.completedDeliveriesCount} deliveries</span>
                      </div>
                    </div>

                    <Button
                      size="small"
                      variant={isSelected ? 'contained' : 'outlined'}
                      disabled={!canAssign}
                      onClick={() => handleSelectVolunteer(vol)}
                      sx={{ flexShrink: 0, whiteSpace: 'nowrap' }}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </Button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Task Assignment Form */}
        <div
          ref={formSectionRef}
          className="xl:col-span-7 bg-white border border-[#DCE5DE] rounded-[10px] p-5 sm:p-6"
        >
          <div className="pb-4 mb-5 border-b border-[#DCE5DE]">
            <h2 className="text-[16px] font-semibold text-[#24312B] m-0">
              Assign Volunteer Task
            </h2>
            <p className="text-[12.5px] text-[#52635B] mt-0.5 m-0">
              Link a pickup, transportation, or delivery task to a community need and resource allocation
            </p>
          </div>

          {formError && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {formError}
            </Alert>
          )}

          {selectedVolunteerRecord && (
            <div className="mb-4 px-3.5 py-2.5 rounded-lg border border-[#B9DEC8] bg-[#EBF5EF]/60 flex items-center justify-between gap-2 text-[13px]">
              <span className="text-[#24312B]">
                Assigning to: <strong>{selectedVolunteerRecord.fullName}</strong> (
                {selectedVolunteerRecord.serviceArea} ·{' '}
                {selectedVolunteerRecord.transportMode || 'Field Support'})
              </span>
              <span className="text-[12px] text-[#258453] font-medium tabular-nums">
                {activeTasksByVolunteer[selectedVolunteerRecord.id] || 0} active
              </span>
            </div>
          )}

          <form onSubmit={handleSubmitTask} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                select
                fullWidth
                label="Volunteer"
                value={form.volunteerId}
                onChange={(e) => {
                  setForm((p) => ({ ...p, volunteerId: e.target.value }));
                  if (formError) setFormError('');
                }}
                required
              >
                {safeVolunteers
                  .filter((v) => v.status === 'Verified')
                  .map((v) => (
                    <MenuItem key={v.id} value={v.id}>
                      {v.fullName} — {v.serviceArea} ({activeTasksByVolunteer[v.id] || 0} active)
                    </MenuItem>
                  ))}
              </TextField>

              <TextField
                select
                fullWidth
                label="Task Type"
                value={form.taskType}
                onChange={(e) => setForm((p) => ({ ...p, taskType: e.target.value }))}
                required
              >
                {TASK_TYPES.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                select
                fullWidth
                label="Related Community Need"
                value={form.needId}
                onChange={(e) => handleNeedChange(e.target.value)}
                required
              >
                {activeNeeds.map((n) => (
                  <MenuItem key={n.id} value={n.id}>
                    {n.id} — {n.category} ({n.approximateArea})
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                fullWidth
                label="Related Resource Allocation"
                value={form.allocationId}
                onChange={(e) => handleAllocationChange(e.target.value)}
                helperText="Optional: auto-fills depot pickup location"
              >
                <MenuItem value="">None / General Field Task</MenuItem>
                {matchingAllocations.map((alloc) => (
                  <MenuItem key={alloc.id} value={alloc.id}>
                    {alloc.id} — {alloc.partnerName} ({alloc.allocatedQuantity} {alloc.unit})
                  </MenuItem>
                ))}
              </TextField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                fullWidth
                label="Pickup Location"
                placeholder="e.g., Seva Relief Depot · Central Hub"
                value={form.pickupLocation}
                onChange={(e) => setForm((p) => ({ ...p, pickupLocation: e.target.value }))}
                required
              />

              <TextField
                fullWidth
                label="Delivery Location"
                placeholder="e.g., North Basin · Ward 12 Cluster"
                value={form.deliveryLocation}
                onChange={(e) => setForm((p) => ({ ...p, deliveryLocation: e.target.value }))}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                fullWidth
                label="Task Deadline"
                type="date"
                slotProps={{ inputLabel: { shrink: true } }}
                value={form.deadline}
                onChange={(e) => setForm((p) => ({ ...p, deadline: e.target.value }))}
                required
              />
              <div className="hidden sm:flex items-center px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE5DE] text-[12.5px] text-[#52635B] gap-2">
                <ArrowRight size={15} className="text-[#245B45] shrink-0" />
                <span>Initial status will be set to <strong>Assigned</strong> and the volunteer will be notified.</span>
              </div>
            </div>

            <TextField
              fullWidth
              multiline
              rows={3}
              label="Task Description & Instructions"
              placeholder="Include quantity verification steps, contact point instructions, or handling notes..."
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              required
            />

            <div className="pt-2 flex flex-wrap items-center justify-end gap-2.5 border-t border-[#DCE5DE]">
              <Button type="button" variant="outlined" onClick={handleResetForm}>
                Reset Form
              </Button>
              <Button type="submit" variant="contained" startIcon={<UserPlus size={16} />}>
                Assign Task to Volunteer
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Task Tracking Table */}
      <div className="space-y-3">
        <div>
          <h2 className="text-[16px] font-semibold text-[#24312B] m-0">
            Assigned Tasks Tracking
          </h2>
          <p className="text-[12.5px] text-[#52635B] mt-0.5 m-0">
            Monitor task progress across Assigned, Accepted, In Progress, and Completed statuses or reassign tasks as needed
          </p>
        </div>

        <DataTable
          columns={columns}
          rows={safeVolunteerTasks}
          controls={tableControls}
          searchPlaceholder="Search by Task ID, volunteer, need, allocation, or location..."
          filterConfigs={[
            { key: 'status', label: 'Status', options: TASK_STATUSES },
            { key: 'taskType', label: 'Task Type', options: TASK_TYPES },
            { key: 'volunteerName', label: 'Volunteer', options: volunteerFilterNames },
          ]}
          emptyTitle="No assigned volunteer tasks found"
          emptyDescription="Use the assignment form above to dispatch a pickup, transportation, or delivery task."
        />
      </div>

      {/* Reassign Task Dialog */}
      <Dialog
        open={reassignDialog.open}
        onClose={() =>
          setReassignDialog({ open: false, task: null, volunteerId: '', note: '', error: '' })
        }
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 600, fontSize: '1.05rem', pb: 1 }}>
          Reassign Task — {reassignDialog.task?.id}
        </DialogTitle>
        <form onSubmit={handleConfirmReassign}>
          <DialogContent dividers sx={{ borderColor: '#DCE5DE' }}>
            {reassignDialog.task && (
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-[#F7F9F7] border border-[#DCE5DE] text-[13px] space-y-1">
                  <div className="font-semibold text-[#24312B]">
                    {reassignDialog.task.taskType} · {reassignDialog.task.needId}
                  </div>
                  <div className="text-[#52635B]">
                    Currently assigned to: <strong>{reassignDialog.task.volunteerName}</strong>
                  </div>
                  <div className="text-[12px] text-[#64748B]">
                    {reassignDialog.task.pickupLocation} → {reassignDialog.task.deliveryLocation}
                  </div>
                </div>

                {reassignDialog.error && (
                  <Alert severity="error">{reassignDialog.error}</Alert>
                )}

                <TextField
                  select
                  fullWidth
                  label="Reassign to Volunteer"
                  value={reassignDialog.volunteerId}
                  onChange={(e) =>
                    setReassignDialog((p) => ({
                      ...p,
                      volunteerId: e.target.value,
                      error: '',
                    }))
                  }
                  required
                >
                  {safeVolunteers
                    .filter(
                      (v) =>
                        v.status === 'Verified' &&
                        v.id !== reassignDialog.task.volunteerId
                    )
                    .map((v) => (
                      <MenuItem key={v.id} value={v.id}>
                        {v.fullName} — {v.serviceArea} ({activeTasksByVolunteer[v.id] || 0} active)
                      </MenuItem>
                    ))}
                </TextField>

                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Reassignment Note (Optional)"
                  placeholder="Reason for reassignment (recorded in audit timeline)..."
                  value={reassignDialog.note}
                  onChange={(e) =>
                    setReassignDialog((p) => ({ ...p, note: e.target.value }))
                  }
                />
              </div>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
            <Button
              type="button"
              variant="outlined"
              onClick={() =>
                setReassignDialog({ open: false, task: null, volunteerId: '', note: '', error: '' })
              }
            >
              Cancel
            </Button>
            <Button type="submit" variant="contained">
              Confirm Reassignment
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </CoordinatorShell>
  );
}

export default VolunteerTaskAssignmentPage;