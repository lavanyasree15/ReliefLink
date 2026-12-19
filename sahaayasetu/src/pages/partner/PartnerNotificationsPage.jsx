import React from 'react';
import PartnerShell from './PartnerShell';
import PageHeader from '../../components/common/PageHeader';
import NotificationPanel from '../../components/common/NotificationPanel';
import { useApp } from '../../context/AppContext';

export function PartnerNotificationsPage() {
  const { auth, notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const myNotifications = notifications.filter(
    (n) =>
      n.targetRole === 'Partner' &&
      (n.targetUserId === 'ALL' || n.targetUserId === auth.userId)
  );

  return (
    <PartnerShell>
      <PageHeader
        title="Notifications"
        subtitle="Verification updates, allocation assignments, and delivery acknowledgements."
      />
      <NotificationPanel
        notifications={myNotifications}
        onMarkRead={markNotificationRead}
        onMarkAllRead={() => markAllNotificationsRead('Partner', auth.userId)}
      />
    </PartnerShell>
  );
}

export default PartnerNotificationsPage;
