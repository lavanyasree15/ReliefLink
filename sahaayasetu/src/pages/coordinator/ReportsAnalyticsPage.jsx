import React, { useMemo, useState } from 'react';
import { TextField, MenuItem, Button } from '@mui/material';
import { Download, CheckCircle2, Clock, ShieldCheck, PackageCheck } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import ResourceDistributionChart from '../../components/charts/ResourceDistributionChart';
import DeliveryStatusPieChart from '../../components/charts/DeliveryStatusPieChart';
import { RESOURCE_CATEGORIES, SERVICE_AREAS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { exportToCsv } from '../../utils/csvExport';
import { formatNumber } from '../../utils/formatters';

export function ReportsAnalyticsPage() {
  const { needs, offers, allocations, dispatches, partners, showToast } = useApp();

  const [dateFrom, setDateFrom] = useState('2026-12-01');
  const [dateTo, setDateTo] = useState('2026-12-31');
  const [areaFilter, setAreaFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredNeeds = useMemo(() => {
    return needs.filter((n) => {
      if (n.status === 'Confirmed Duplicate') return false;
      if (areaFilter !== 'All' && n.serviceArea !== areaFilter) return false;
      if (categoryFilter !== 'All' && n.category !== categoryFilter) return false;
      if (statusFilter !== 'All' && n.status !== statusFilter) return false;
      const subDate = n.submittedAt.slice(0, 10);
      if (dateFrom && subDate < dateFrom) return false;
      if (dateTo && subDate > dateTo) return false;
      return true;
    });
  }, [needs, areaFilter, categoryFilter, statusFilter, dateFrom, dateTo]);

  const verifiedNeedsCount = filteredNeeds.filter(
    (n) => n.verificationStage === 'Verified' || n.status === 'Fulfilled'
  ).length;
  const partialNeedsCount = filteredNeeds.filter(
    (n) => n.status === 'Partial Fulfilment'
  ).length;
  const pendingNeedsCount = filteredNeeds.filter(
    (n) => n.status === 'Open' || n.status === 'Pending Duplicate Review'
  ).length;
  const totalDeliveredUnits = filteredNeeds.reduce((s, n) => s + n.deliveredQuantity, 0);

  // Resource Category Distribution
  const categoryData = useMemo(() => {
    const cats = categoryFilter === 'All' ? RESOURCE_CATEGORIES : [categoryFilter];
    return cats.map((cat) => {
      const catOffers = offers.filter(
        (o) =>
          o.category === cat &&
          (areaFilter === 'All' || o.serviceArea === areaFilter) &&
          o.status !== 'Expired'
      );
      return {
        category: cat.split(' ')[0] + (cat.includes('&') ? '' : ' ' + (cat.split(' ')[1] || '')),
        available: catOffers.reduce((s, o) => s + o.availableBalance, 0),
        allocated: catOffers.reduce((s, o) => s + o.allocatedQuantity, 0),
      };
    });
  }, [offers, categoryFilter, areaFilter]);

  // Partner Contribution Summary
  const partnerContributionData = useMemo(() => {
    return partners
      .filter((p) => p.verificationStatus === 'Verified')
      .map((p) => {
        const pOffers = offers.filter(
          (o) =>
            o.partnerId === p.id &&
            (categoryFilter === 'All' || o.category === categoryFilter)
        );
        const pAllocs = allocations.filter(
          (a) =>
            a.partnerId === p.id &&
            (categoryFilter === 'All' || a.category === categoryFilter)
        );
        return {
          partner: p.organizationName.split(' ').slice(0, 2).join(' '),
          offered: pOffers.reduce((s, o) => s + o.totalQuantity, 0),
          allocated: pAllocs.reduce((s, a) => s + a.allocatedQuantity, 0),
        };
      });
  }, [partners, offers, allocations, categoryFilter]);

  // Delivery Status Distribution
  const deliveryPieData = useMemo(() => {
    const map = {};
    dispatches
      .filter((d) => categoryFilter === 'All' || d.category === categoryFilter)
      .forEach((d) => {
        map[d.status] = (map[d.status] || 0) + 1;
      });
    return Object.entries(map).map(([status, count]) => ({ status, count }));
  }, [dispatches, categoryFilter]);

  const handleExportCsv = () => {
    const ok = exportToCsv(
      `sahaayasetu-coordination-report-${dateFrom}-to-${dateTo}.csv`,
      [
        { key: 'id', label: 'Need ID' },
        { key: 'category', label: 'Resource Category' },
        { key: 'approximateArea', label: 'Community Area' },
        { key: 'requiredQuantity', label: 'Required Quantity' },
        { key: 'allocatedQuantity', label: 'Allocated Quantity' },
        { key: 'deliveredQuantity', label: 'Delivered Quantity' },
        { key: 'unit', label: 'Unit' },
        { key: 'verificationStage', label: 'Event Stage (Submitted/Approved/Verified)' },
        { key: 'status', label: 'Fulfilment Status' },
        { key: 'submittedAt', label: 'Submitted At' },
      ],
      filteredNeeds
    );
    if (ok) {
      showToast('Coordination analytics exported to CSV.');
    } else {
      showToast('No records available to export for the current filters.', 'warning');
    }
  };

  return (
    <CoordinatorShell>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Audit-ready breakdown distinguishing Submitted, Coordinator-Approved, and Verified Fulfilment events."
        actions={
          <Button
            variant="contained"
            startIcon={<Download size={16} />}
            onClick={handleExportCsv}
          >
            Export Filtered CSV
          </Button>
        }
      />

      {/* Filter Bar */}
      <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <TextField
          label="From Date"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
        />
        <TextField
          label="To Date"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
        />
        <TextField
          select
          label="Service Area"
          value={areaFilter}
          onChange={(e) => setAreaFilter(e.target.value)}
        >
          <MenuItem value="All">All Areas</MenuItem>
          {SERVICE_AREAS.map((a) => (
            <MenuItem key={a} value={a}>
              {a}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Resource Category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <MenuItem value="All">All Categories</MenuItem>
          {RESOURCE_CATEGORIES.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <MenuItem value="All">All Statuses</MenuItem>
          {['Open', 'Partial Fulfilment', 'Allocated', 'Fulfilled', 'Pending Duplicate Review'].map(
            (s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            )
          )}
        </TextField>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Verified Needs Fulfilled"
          value={formatNumber(verifiedNeedsCount)}
          helper="Delivery & OTP verified"
          icon={ShieldCheck}
          tone="green"
        />
        <StatCard
          label="Partially Fulfilled Needs"
          value={formatNumber(partialNeedsCount)}
          helper="Approved with partial allocation"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Pending Needs"
          value={formatNumber(pendingNeedsCount)}
          helper="Submitted awaiting allocation"
          icon={CheckCircle2}
          tone="blue"
        />
        <StatCard
          label="Verified Delivered Units"
          value={formatNumber(totalDeliveredUnits)}
          helper="Confirmed handed over to communities"
          icon={PackageCheck}
          tone="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <ResourceDistributionChart
          data={categoryData}
          title="Resource Category Distribution"
          subtitle="Offered available balance vs. allocated resources across categories"
        />
        <DeliveryStatusPieChart data={deliveryPieData} />
      </div>

      <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-5 mb-6">
        <div className="mb-4">
          <h3 className="text-[15px] font-semibold text-[#24312B] m-0">
            Partner Contribution Summary
          </h3>
          <p className="text-[12px] text-[#52635B] mt-0.5 m-0">
            Total units offered vs. allocated across verified partner organizations
          </p>
        </div>
        <div className="w-full h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={partnerContributionData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EFEA" vertical={false} />
              <XAxis dataKey="partner" tick={{ fontSize: 12, fill: '#52635B' }} axisLine={{ stroke: '#DCE5DE' }} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#52635B' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #DCE5DE',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="offered" name="Total Offered" fill="#3979B8" radius={[4, 4, 0, 0]} maxBarSize={32} />
              <Bar dataKey="allocated" name="Allocated" fill="#258453" radius={[4, 4, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Event Stage Breakdown Table: Submitted vs Approved vs Verified */}
      <div className="bg-white border border-[#DCE5DE] rounded-[10px] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#DCE5DE]">
          <h3 className="text-[15px] font-semibold text-[#24312B] m-0">
            Filtered Event Audit Summary ({filteredNeeds.length} records)
          </h3>
          <p className="text-[12px] text-[#52635B] mt-0.5 m-0">
            Explicitly distinguishes Submitted, Coordinator-Approved, and Verified Fulfilment stages
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F7] border-b border-[#DCE5DE] text-[12px] font-semibold text-[#52635B]">
                <th className="py-2.5 px-4">Need ID</th>
                <th className="py-2.5 px-4">Category & Area</th>
                <th className="py-2.5 px-4 text-right">Required</th>
                <th className="py-2.5 px-4 text-right">Allocated</th>
                <th className="py-2.5 px-4 text-right">Delivered</th>
                <th className="py-2.5 px-4">Event Stage</th>
                <th className="py-2.5 px-4">Fulfilment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE5DE] text-[13px]">
              {filteredNeeds.map((n) => (
                <tr key={n.id} className="hover:bg-[#F7F9F7]">
                  <td className="py-2.5 px-4 font-medium text-[#245B45] tabular-nums">{n.id}</td>
                  <td className="py-2.5 px-4">
                    <div className="font-medium text-[#24312B]">{n.category}</div>
                    <div className="text-[12px] text-[#64748B]">{n.approximateArea}</div>
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums">
                    {formatNumber(n.requiredQuantity)} {n.unit}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums">
                    {formatNumber(n.allocatedQuantity)} {n.unit}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums">
                    {formatNumber(n.deliveredQuantity)} {n.unit}
                  </td>
                  <td className="py-2.5 px-4">
                    <StatusBadge status={n.verificationStage} compact />
                  </td>
                  <td className="py-2.5 px-4">
                    <StatusBadge status={n.status} compact />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </CoordinatorShell>
  );
}

export default ReportsAnalyticsPage;
