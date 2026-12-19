import React from 'react';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  GitBranch,
  Bell,
  Building2,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useApp } from '../../context/AppContext';

export function PartnerShell({ children }) {
  const { notifications, auth } = useApp();
  const unread = notifications.filter(
    (n) => !n.read && n.targetRole === 'Partner' && (n.targetUserId === 'ALL' || n.targetUserId === auth.userId)
  ).length;

  const navItems = [
    { to: '/partner/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/partner/offers', label: 'My Resource Offers', icon: Package },
    { to: '/partner/offers/new', label: 'Add Resource Offer', icon: PlusCircle },
    { to: '/partner/allocations', label: 'Allocation History', icon: GitBranch },
    { to: '/partner/notifications', label: 'Notifications', icon: Bell, badge: unread },
    { to: '/partner/profile', label: 'Organization Profile', icon: Building2 },
  ];

  return (
    <DashboardLayout roleLabel="Partner Organization" navItems={navItems}>
      {children}
    </DashboardLayout>
  );
}

export default PartnerShell;
