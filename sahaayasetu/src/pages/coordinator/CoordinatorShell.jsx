import React from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  ShieldCheck,
  Package,
  GitBranch,
  UserPlus,
  CopyCheck,
  Truck,
  BarChart3,
  Bell,
  UserCheck,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useApp } from '../../context/AppContext';

export function CoordinatorShell({ children }) {
  const { partners, duplicateReviews, notifications } = useApp();

  const pendingPartners = partners.filter(
    (p) => p.verificationStatus === 'Pending' || p.verificationStatus === 'Under Review'
  ).length;
  const pendingDuplicates = duplicateReviews.filter(
    (d) => d.reviewStatus === 'Pending Review' || d.reviewStatus === 'Needs Further Review'
  ).length;
  const unreadNotifications = notifications.filter(
    (n) => !n.read && n.targetRole === 'Coordinator'
  ).length;

  const navItems = [
    { to: '/coordinator/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/coordinator/needs', label: 'Manage Community Needs', icon: ClipboardList },
    {
      to: '/coordinator/partner-verification',
      label: 'Partner Verification',
      icon: ShieldCheck,
      badge: pendingPartners,
    },
    { to: '/coordinator/offers', label: 'Resource Offers', icon: Package },
    { to: '/coordinator/allocations', label: 'Resource Allocation', icon: GitBranch },
    { to: '/coordinator/task-assignment', label: 'Volunteer Task Assignment', icon: UserPlus },
    {
      to: '/coordinator/duplicates',
      label: 'Duplicate Requests',
      icon: CopyCheck,
      badge: pendingDuplicates,
    },
    { to: '/coordinator/deliveries', label: 'Delivery Tracking', icon: Truck },
    { to: '/coordinator/reports', label: 'Reports & Analytics', icon: BarChart3 },
    {
      to: '/coordinator/notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadNotifications,
    },
    { to: '/coordinator/profile', label: 'Profile', icon: UserCheck },
  ];

  return (
    <DashboardLayout roleLabel="Field Coordinator" navItems={navItems}>
      {children}
    </DashboardLayout>
  );
}

export default CoordinatorShell;