import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import {
  ClipboardList,
  Package,
  GitBranch,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import AuditTimeline from '../../components/common/AuditTimeline';
import NeedsTrendChart from '../../components/charts/NeedsTrendChart';
import ResourceDistributionChart from '../../components/charts/ResourceDistributionChart';
import { NEEDS_TREND_SERIES, RESOURCE_CATEGORIES } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { formatNumber } from '../../utils/formatters';

export function CoordinatorDashboardPage() {
  const { needs, offers, allocations, dispatches, partners, auditLogs, currentUser } = useApp();

  const openNeeds = needs.filter(
    (n) => n.status === 'Open' || n.status === 'Partial Fulfilment'
  );
  const availableOffersCount = offers.filter((o) => o.status === 'Available' && o.availableBalance > 0).length;
  const totalAllocatedUnits = allocations.reduce((s, a) => s + a.allocatedQuantity, 0);
  const overdueTasksCount = dispatches.filter((d) => d.status === 'Overdue').length;
  const verifiedFulfilledCount = needs.filter(
    (n) => n.status === 'Fulfilled' || n.verificationStage === 'Verified'
  ).length;

  const pendingPartners = partners.filter(
    (p) =>
      p.verificationStatus === 'Pending' ||
      p.verificationStatus === 'Under Review' ||
      p.verificationStatus === 'Resubmission Requested'
  );

  const pendingAllocationsNeeds = needs.filter(
    (n) =>
      n.status !== 'Confirmed Duplicate' &&
      n.status !== 'Cancelled' &&
      n.requiredQuantity - n.allocatedQuantity > 0
  );

  const categoryChartData = useMemo(() => {
    return RESOURCE_CATEGORIES.map((cat) => {
      const catOffers = offers.filter((o) => o.category === cat && o.status !== 'Expired' && o.status !== 'Cancelled');
      return {
        category: cat.split(' ')[0] + (cat.includes('&') ? '' : ' ' + (cat.split(' ')[1] || '')),
        available: catOffers.reduce((s, o) => s + o.availableBalance, 0),
        allocated: catOffers.reduce((s, o) => s + o.allocatedQuantity, 0),
      };
    });
  }, [offers]);

  return (
    <CoordinatorShell>
      <PageHeader
        title="Field Coordinator Overview"
        subtitle={`Operational command view for ${currentUser?.affiliation || 'SahaayaSetu Coordination Desk'} · Area: ${currentUser?.serviceArea || 'All Zones'}.`}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button component={Link} to="/coordinator/needs" variant="outlined">
              Manage Needs
            </Button>
            <Button component={Link} to="/coordinator/allocations" variant="contained">
              Allocate Resources
            </Button>
          </div>
        }
      />

      {/* 5 Dashboard Statistic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <StatCard
          label="Open Community Needs"
          value={formatNumber(openNeeds.length)}
          helper="Requiring active allocation"
          icon={ClipboardList}
          tone="blue"
        />
        <StatCard
          label="Available Resource Offers"
          value={formatNumber(availableOffersCount)}
          helper="Verified active partner batches"
          icon={Package}
        />
        <StatCard
          label="Allocated Resources"
          value={formatNumber(totalAllocatedUnits)}
          helper={`${allocations.length} allocation record(s)`}
          icon={GitBranch}
          tone="blue"
        />
        <StatCard
          label="Overdue Tasks"
          value={formatNumber(overdueTasksCount)}
          helper="Dispatches past planned pickup"
          icon={AlertTriangle}
          tone={overdueTasksCount > 0 ? 'red' : 'default'}
        />
        <StatCard
          label="Verified Fulfilment"
          value={formatNumber(verifiedFulfilledCount)}
          helper="Acknowledged & verified needs"
          icon={ShieldCheck}
          tone="green"
        />
      </div>

      {/* Recharts Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <NeedsTrendChart data={NEEDS_TREND_SERIES} />
        <ResourceDistributionChart data={categoryChartData} />
      </div>

      {/* Operational Queues */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
        {/* Recent Community Needs */}
        <div className="lg:col-span-7 bg-white border border-[#DCE5DE] rounded-[10px] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#DCE5DE] flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-[#24312B] m-0">
              Recent Community Needs
            </h2>
            <Link
              to="/coordinator/needs"
              className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#245B45] no-underline hover:underline"
            >
              <span>View All</span>
              <ArrowRight size={13} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F9F7] border-b border-[#DCE5DE] text-[12px] font-semibold text-[#52635B]">
                  <th className="py-2.5 px-4">Need ID</th>
                  <th className="py-2.5 px-4">Category & Area</th>
                  <th className="py-2.5 px-4 text-right">Req / Alloc</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5DE] text-[13px]">
                {needs.slice(0, 5).map((n) => (
                  <tr key={n.id} className="hover:bg-[#F7F9F7]">
                    <td className="py-2.5 px-4 font-medium text-[#245B45] tabular-nums whitespace-nowrap">
                      {n.id}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="font-medium text-[#24312B]">{n.category}</div>
                      <div className="text-[12px] text-[#64748B]">{n.approximateArea}</div>
                    </td>
                    <td className="py-2.5 px-4 text-right tabular-nums whitespace-nowrap">
                      {n.requiredQuantity} / {n.allocatedQuantity} {n.unit}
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

        {/* Pending Partner Verifications + Pending Allocations */}
        <div className="lg:col-span-5 space-y-5">
          {/* Pending Partner Verifications */}
          <div className="bg-white border border-[#DCE5DE] rounded-[10px] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#DCE5DE] flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-[#24312B] m-0">
                Pending Partner Verifications
              </h2>
              <Link
                to="/coordinator/partner-verification"
                className="text-[12.5px] font-medium text-[#245B45] no-underline hover:underline"
              >
                Review Queue
              </Link>
            </div>
            <div className="divide-y divide-[#DCE5DE]">
              {pendingPartners.length === 0 ? (
                <div className="p-4 text-[13px] text-[#64748B]">
                  All submitted organizations have been reviewed.
                </div>
              ) : (
                pendingPartners.slice(0, 3).map((p) => (
                  <div key={p.id} className="px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#24312B] truncate">
                        {p.organizationName}
                      </div>
                      <div className="text-[12px] text-[#64748B] tabular-nums">
                        {p.serviceArea} · Submitted {p.submissionDate}
                      </div>
                    </div>
                    <StatusBadge status={p.verificationStatus} compact />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Pending Resource Allocations */}
          <div className="bg-white border border-[#DCE5DE] rounded-[10px] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#DCE5DE] flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-[#24312B] m-0">
                Pending Resource Allocations
              </h2>
              <Link
                to="/coordinator/allocations"
                className="text-[12.5px] font-medium text-[#245B45] no-underline hover:underline"
              >
                Allocate
              </Link>
            </div>
            <div className="divide-y divide-[#DCE5DE]">
              {pendingAllocationsNeeds.slice(0, 3).map((n) => {
                const rem = n.requiredQuantity - n.allocatedQuantity;
                return (
                  <div key={n.id} className="px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#24312B] truncate">
                        {n.id} · {n.category}
                      </div>
                      <div className="text-[12px] text-[#64748B]">{n.approximateArea}</div>
                    </div>
                    <span className="text-[12.5px] font-semibold text-[#A36F11] tabular-nums whitespace-nowrap">
                      {rem} {n.unit} left
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Timeline */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-[#24312B] m-0">
            Recent Activity Timeline
          </h2>
          <Link
            to="/coordinator/notifications"
            className="text-[13px] font-medium text-[#245B45] no-underline hover:underline"
          >
            View Notifications & Audit History
          </Link>
        </div>
        <AuditTimeline logs={auditLogs} limit={5} />
      </div>
    </CoordinatorShell>
  );
}

export default CoordinatorDashboardPage;
