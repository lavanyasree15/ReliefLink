import React from 'react';
import VolunteerShell from './VolunteerShell';
import PageHeader from '../../components/common/PageHeader';
import NotificationPanel from '../../components/common/NotificationPanel';
import { useApp } from '../../context/AppContext';

export function VolunteerNotificationsPage() {
  const { auth, notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const myNotifications = notifications.filter(
    (n) =>
      n.targetRole === 'Volunteer' &&
      (n.targetUserId === 'ALL' || n.targetUserId === auth.userId)
  );

  return (
    <VolunteerShell>
      <PageHeader
        title="Notifications"
        subtitle="Task assignments, pickup reminders, and coordinator updates."
      />
      <NotificationPanel
        notifications={myNotifications}
        onMarkRead={markNotificationRead}
        onMarkAllRead={() => markAllNotificationsRead('Volunteer', auth.userId)}
      />
    </VolunteerShell>
  );
}

export default VolunteerNotificationsPage;
