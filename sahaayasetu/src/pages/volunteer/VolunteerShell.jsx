import React from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  Truck,
  CheckSquare,
  Bell,
  User,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useApp } from '../../context/AppContext';

export function VolunteerShell({ children }) {
  const { notifications, auth } = useApp();
  const unread = notifications.filter(
    (n) => !n.read && n.targetRole === 'Volunteer' && (n.targetUserId === 'ALL' || n.targetUserId === auth.userId)
  ).length;

  const navItems = [
    { to: '/volunteer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/volunteer/tasks', label: 'My Assigned Tasks', icon: ClipboardList },
    { to: '/volunteer/pickups', label: 'Pickup Updates', icon: Truck },
    { to: '/volunteer/confirmations', label: 'Delivery Confirmation', icon: CheckSquare },
    { to: '/volunteer/notifications', label: 'Notifications', icon: Bell, badge: unread },
    { to: '/volunteer/profile', label: 'Profile', icon: User },
  ];

  return (
    <DashboardLayout roleLabel="Field Volunteer" navItems={navItems}>
      {children}
    </DashboardLayout>
  );
}

export default VolunteerShell;
